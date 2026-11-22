---
name: offline-sync-architecture
description: Reference/checklist/template: Mobile Offline-First Sync Architecture. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/mobile/references
---

# Mobile Offline-First Sync Architecture
**Layer:** Flutter / Mobile Architecture Blueprint  
**Standard:** Enterprise Grade | Unbreakable Offline Operation & Eventual Consistency

---

## 1. Architectural Principles

1. **Local Database is Single Source of Truth (SSOT):** The UI never waits for network round-trips to render data. The UI observes a reactive local stream (Drift / SQLite stream or Hive box).
2. **Outbox Mutation Queue:** Any state-mutating user action (create note, edit profile, place order draft) is committed atomically to a local `mutation_outbox` table before any HTTP request is dispatched.
3. **Optimistic Local Reflection:** The local database is immediately updated with the user's change with a status of `sync_status = 'pending_upload'`.
4. **Client-Generated UUIDs:** All entity IDs must be generated on the client via UUIDv4 to eliminate reliance on server auto-increment IDs during offline creation.
5. **Deterministic Conflict Resolution:** By default, server timestamp takes precedence (Last-Write-Wins), while conflict audit trails are recorded locally.

---

## 2. Sync State Machine

```
[ User Interaction ]
         │
         ▼
[ Write to Local DB (Drift) ] ──> UI updates instantly via Stream
         │
         ▼
[ Enqueue into `mutation_outbox` ]
         │
         ▼
[ SyncCoordinator Engine ]
   ├── Is Device Online?
   │     ├── NO  ──> Wait for Connectivity Change Event
   │     └── YES ──> Fetch Next Outbox Batch
   │
   └── Process Outbox Item
         ├── Send API Request with Idempotency-Key
         │     ├── 200/201 OK ──────> Mark local entity as 'synced', Remove Outbox Item
         │     ├── 409 Conflict ────> Trigger Conflict Resolution Strategy
         │     └── Network Error ───> Retry with Exponential Backoff & Jitter
```

---

## 3. Database Schema (Drift / SQLite)

```sql
CREATE TABLE items (
    id TEXT PRIMARY KEY NOT NULL, -- UUIDv4
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    version INTEGER NOT NULL DEFAULT 1,
    sync_status TEXT NOT NULL DEFAULT 'synced', -- 'synced', 'pending_creation', 'pending_update', 'pending_deletion'
    updated_at INTEGER NOT NULL,
    deleted_at INTEGER NULL
);

CREATE TABLE mutation_outbox (
    id TEXT PRIMARY KEY NOT NULL, -- UUIDv4
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    mutation_type TEXT NOT NULL, -- 'create', 'update', 'delete'
    payload TEXT NOT NULL, -- JSON
    attempt_count INTEGER NOT NULL DEFAULT 0,
    last_attempt_at INTEGER NULL,
    created_at INTEGER NOT NULL
);

CREATE INDEX idx_outbox_created ON mutation_outbox(created_at ASC);
```

---

## 4. Implementation Reference (Flutter & Dart Standards)

### A. Mutation Outbox Model & Repository

```dart
import 'dart:convert';
import 'package:uuid/uuid.dart';

enum MutationType { create, update, delete }

class MutationOutboxItem {
  final String id;
  final String entityType;
  final String entityId;
  final MutationType mutationType;
  final Map<String, dynamic> payload;
  final int attemptCount;
  final DateTime createdAt;

  const MutationOutboxItem({
    required this.id,
    required this.entityType,
    required this.entityId,
    required this.mutationType,
    required this.payload,
    required this.attemptCount,
    required this.createdAt,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'entity_type': entityType,
      'entity_id': entityId,
      'mutation_type': mutationType.name,
      'payload': jsonEncode(payload),
      'attempt_count': attemptCount,
      'created_at': createdAt.millisecondsSinceEpoch,
    };
  }
}
```

### B. Sync Coordinator Engine

```dart
import 'dart:async';
import 'dart:math';

abstract class NetworkConnectivityService {
  Stream<bool> get onConnectivityChanged;
  Future<bool> get isConnected;
}

abstract class OutboxRepository {
  Future<List<MutationOutboxItem>> getPendingBatch(int limit);
  Future<void> remove(String id);
  Future<void> incrementAttempt(String id);
}

abstract class RemoteMutationDispatcher {
  Future<bool> dispatch(MutationOutboxItem item);
}

class SyncCoordinator {
  final NetworkConnectivityService _connectivity;
  final OutboxRepository _outbox;
  final RemoteMutationDispatcher _dispatcher;

  bool _isSyncing = false;
  StreamSubscription<bool>? _connectivitySub;

  SyncCoordinator({
    required NetworkConnectivityService connectivity,
    required OutboxRepository outbox,
    required RemoteMutationDispatcher dispatcher,
  })  : _connectivity = connectivity,
        _outbox = outbox,
        _dispatcher = dispatcher;

  void initialize() {
    _connectivitySub = _connectivity.onConnectivityChanged.listen((connected) {
      if (connected) {
        triggerSync();
      }
    });
  }

  void dispose() {
    _connectivitySub?.cancel();
  }

  Future<void> triggerSync() async {
    if (_isSyncing) return;
    if (!await _connectivity.isConnected) return;

    _isSyncing = true;

    try {
      final batch = await _outbox.getPendingBatch(20);
      for (final item in batch) {
        final success = await _dispatcher.dispatch(item);
        if (success) {
          await _outbox.remove(item.id);
        } else {
          await _outbox.incrementAttempt(item.id);
          final backoffSeconds = min(pow(2, item.attemptCount + 1).toInt(), 300);
          await Future.delayed(Duration(seconds: backoffSeconds));
        }
      }
    } finally {
      _isSyncing = false;
    }
  }
}
```

### C. Bloc Integration (Observing Local Stream Only)

```dart
import 'package:flutter_bloc/flutter_bloc.dart';

abstract class NotesEvent {}
class WatchNotesEvent extends NotesEvent {}

abstract class NotesState {}
class NotesLoadingState extends NotesState {}
class NotesLoadedState extends NotesState {
  final List<dynamic> notes;
  NotesLoadedState(this.notes);
}

class NotesBloc extends Bloc<NotesEvent, NotesState> {
  final dynamic _localDatabase;

  NotesBloc(this._localDatabase) : super(NotesLoadingState()) {
    on<WatchNotesEvent>((event, emit) async {
      await emit.forEach(
        _localDatabase.watchAllNotes(),
        onData: (notes) => NotesLoadedState(notes),
      );
    });
  }
}
```

---

## 5. Conflict Resolution Matrix

| Scenario | Local State | Server State | Resolution Rule |
| :--- | :--- | :--- | :--- |
| **Simultaneous Update** | Updated at $T_1$ | Updated at $T_2$ ($T_2 > T_1$) | Server-Wins. Overwrite local record with server state. Notify UI. |
| **Deleted on Server, Updated on Client** | Modified locally | Tombstoned (`deleted_at`) | Server-Wins. Remove local record. Show snackbar notice. |
| **Created Offline, Duplicate on Server** | Client UUID $U_1$ | Existing unique key match | Server rejects with 409. Client updates local ID to server reference. |
