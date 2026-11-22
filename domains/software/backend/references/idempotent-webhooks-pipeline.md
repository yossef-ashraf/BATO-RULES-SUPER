---
name: idempotent-webhooks-pipeline
description: Reference/checklist/template: Idempotent Webhook Processing Pipeline. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/backend/references
---

# Idempotent Webhook Processing Pipeline
**Layer:** Backend Architecture & Security Blueprint  
**Standard:** Enterprise Grade | Zero Tolerance for Data Corruption & Replay Attacks

---

## 1. Core Principles

1. **At-Least-Once Delivery Reality:** Third-party webhook providers (Stripe, Moyasar, HyperPay, GitHub, etc.) guarantee at-least-once delivery. Duplicate transmissions will occur.
2. **Strict Idempotency:** Processing the exact same event payload multiple times must produce the identical system state and response without duplicate side-effects (no duplicate wallet charges, no duplicate invoices).
3. **Cryptographic Validation Before Storage:** Never parse or trust webhook payloads before verifying the HMAC cryptographic signature using a timing-safe comparison (`hash_equals`).
4. **Replay Window Verification:** Reject any incoming webhook whose header timestamp drifts beyond 300 seconds (5 minutes) from current server time.
5. **Decoupled Asynchronous Processing:** Acknowledge reception with HTTP 200/202 immediately after signature verification and idempotency lock acquisition. Heavy processing occurs in background queue workers.

---

## 2. Database Schema (PostgreSQL / MySQL)

### `webhook_events` Table
```sql
CREATE TABLE webhook_events (
    id BIGSERIAL PRIMARY KEY,
    provider VARCHAR(64) NOT NULL,
    event_id VARCHAR(191) NOT NULL,
    event_type VARCHAR(128) NOT NULL,
    idempotency_key VARCHAR(191) NOT NULL,
    payload JSONB NOT NULL,
    headers JSONB NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'pending',
    attempts SMALLINT NOT NULL DEFAULT 0,
    processed_at TIMESTAMP NULL,
    failed_at TIMESTAMP NULL,
    error_message TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_webhook_provider_event UNIQUE (provider, event_id),
    CONSTRAINT uq_webhook_idempotency UNIQUE (idempotency_key)
);

CREATE INDEX idx_webhook_status_created ON webhook_events(status, created_at);
```

### `idempotency_locks` Table
```sql
CREATE TABLE idempotency_locks (
    key VARCHAR(191) PRIMARY KEY,
    owner VARCHAR(128) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

## 3. Pipeline Architecture Flow

```
[ Incoming Webhook Request ]
            │
            ▼
[ Signature & Timestamp Verification Middleware ]
   ├── Invalid Signature? ──> 401 Unauthorized
   └── Drift > 300s?       ──> 400 Bad Request
            │
            ▼
[ FormRequest Validation ]
            │
            ▼
[ WebhookController ]
            │
            ▼
[ WebhookService::ingest() ]
   ├── Check if Event ID exists in Repository
   │     └── Exists? ──> Return 200 OK Immediately (Cached Acknowledgment)
   │
   └── Acquire Atomic Distributed Lock (Redis or DB)
         ├── Lock Exists? ──> Return 409 Conflict / 202 Accepted
         └── Acquired ────> WebhookRepository::createPendingEvent()
                                    │
                                    ▼
                         [ Dispatch Queue Job: ProcessWebhookJob ]
                                    │
                                    ▼
                         [ Return 200 OK to Provider ]
```

---

## 4. Implementation Reference (BATO Layered Standards)

### A. Signature Verification FormRequest

```php
namespace App\Http\Requests\Webhooks;

use Illuminate\Foundation\Http\FormRequest;
use Symfony\Component\HttpKernel\Exception\HttpException;

class StripeWebhookRequest extends FormRequest
{
    public function authorize(): bool
    {
        $signature = (string) $this->header('Stripe-Signature');
        $secret = (string) config('services.stripe.webhook_secret');
        $tolerance = 300;

        if (empty($signature) || empty($secret)) {
            return false;
        }

        $headerParts = [];
        foreach (explode(',', $signature) as $part) {
            $item = explode('=', trim($part), 2);
            if (count($item) === 2) {
                $headerParts[$item[0]] = $item[1];
            }
        }

        if (!isset($headerParts['t'], $headerParts['v1'])) {
            return false;
        }

        $timestamp = (int) $headerParts['t'];
        if (abs(time() - $timestamp) > $tolerance) {
            throw new HttpException(400, 'Webhook timestamp drift outside acceptable tolerance window.');
        }

        $signedPayload = $timestamp . '.' . $this->getContent();
        $expectedSignature = hash_hmac('sha256', $signedPayload, $secret);

        return hash_equals($expectedSignature, $headerParts['v1']);
    }

    public function rules(): array
    {
        return [
            'id' => ['required', 'string'],
            'type' => ['required', 'string'],
            'data' => ['required', 'array'],
        ];
    }
}
```

### B. Webhook Controller

```php
namespace App\Http\Controllers\Webhooks;

use App\Http\Controllers\Controller;
use App\Http\Requests\Webhooks\StripeWebhookRequest;
use App\Services\Webhooks\WebhookIngestionService;
use Illuminate\Http\JsonResponse;

class StripeWebhookController extends Controller
{
    public function __construct(
        private readonly WebhookIngestionService $ingestionService
    ) {}

    public function __invoke(StripeWebhookRequest $request): JsonResponse
    {
        $response = $this->ingestionService->ingest(
            provider: 'stripe',
            eventId: (string) $request->validated('id'),
            eventType: (string) $request->validated('type'),
            payload: $request->validated(),
            headers: $request->headers->all()
        );

        return response()->json($response->data, $response->statusCode);
    }
}
```

### C. Webhook Ingestion Service

```php
namespace App\Services\Webhooks;

use App\DTOs\Webhooks\WebhookIngestionResult;
use App\Jobs\Webhooks\ProcessWebhookJob;
use App\Repositories\Contracts\WebhookEventRepositoryInterface;
use Illuminate\Contracts\Cache\LockTimeoutException;
use Illuminate\Support\Facades\Cache;

class WebhookIngestionService
{
    public function __construct(
        private readonly WebhookEventRepositoryInterface $eventRepository
    ) {}

    public function ingest(
        string $provider,
        string $eventId,
        string $eventType,
        array $payload,
        array $headers
    ): WebhookIngestionResult {
        $existingEvent = $this->eventRepository->findByProviderAndEventId($provider, $eventId);
        if ($existingEvent !== null) {
            return new WebhookIngestionResult(
                statusCode: 200,
                data: ['message' => 'Event already received and recorded.']
            );
        }

        $lockKey = "webhook_lock:{$provider}:{$eventId}";
        $lock = Cache::lock($lockKey, 15);

        try {
            $lock->block(3);

            $idempotencyKey = "{$provider}_{$eventId}";
            $webhookEvent = $this->eventRepository->storeEvent(
                provider: $provider,
                eventId: $eventId,
                eventType: $eventType,
                idempotencyKey: $idempotencyKey,
                payload: $payload,
                headers: $headers
            );

            ProcessWebhookJob::dispatch($webhookEvent->id);

            return new WebhookIngestionResult(
                statusCode: 202,
                data: ['message' => 'Event accepted for background execution.']
            );
        } catch (LockTimeoutException) {
            return new WebhookIngestionResult(
                statusCode: 409,
                data: ['message' => 'Concurrent duplicate event currently processing.']
            );
        } finally {
            $lock->release();
        }
    }
}
```

### D. Webhook Event Repository

```php
namespace App\Repositories\Eloquent;

use App\Models\WebhookEvent;
use App\Repositories\Contracts\WebhookEventRepositoryInterface;
use Illuminate\Support\Facades\DB;

class WebhookEventRepository implements WebhookEventRepositoryInterface
{
    public function findByProviderAndEventId(string $provider, string $eventId): ?WebhookEvent
    {
        return WebhookEvent::query()
            ->where('provider', $provider)
            ->where('event_id', $eventId)
            ->first();
    }

    public function storeEvent(
        string $provider,
        string $eventId,
        string $eventType,
        string $idempotencyKey,
        array $payload,
        array $headers
    ): WebhookEvent {
        return DB::transaction(function () use ($provider, $eventId, $eventType, $idempotencyKey, $payload, $headers) {
            return WebhookEvent::query()->create([
                'provider' => $provider,
                'event_id' => $eventId,
                'event_type' => $eventType,
                'idempotency_key' => $idempotencyKey,
                'payload' => $payload,
                'headers' => $headers,
                'status' => 'pending',
                'attempts' => 0,
            ]);
        });
    }

    public function markAsProcessed(int $id): void
    {
        DB::transaction(function () use ($id) {
            WebhookEvent::query()
                ->where('id', $id)
                ->update([
                    'status' => 'processed',
                    'processed_at' => now(),
                ]);
        });
    }

    public function markAsFailed(int $id, string $errorMessage): void
    {
        DB::transaction(function () use ($id, $errorMessage) {
            WebhookEvent::query()
                ->where('id', $id)
                ->update([
                    'status' => 'failed',
                    'failed_at' => now(),
                    'error_message' => $errorMessage,
                ]);
        });
    }
}
```

---

## 5. Failure & Retry Policy

1. **Exponential Backoff:** If the worker throws an exception while processing the payload, queue retry with delay: `5s`, `30s`, `180s`, `1200s`.
2. **Poison Webhooks:** After 4 failed attempts, mark status as `dead_letter` and trigger a high-severity internal Slack/Sentry alert.
3. **Manual Replay CLI:** Provide an administrative artisan command:
   ```bash
   php artisan webhooks:replay --provider=stripe --event-id=evt_xxxx
   ```
