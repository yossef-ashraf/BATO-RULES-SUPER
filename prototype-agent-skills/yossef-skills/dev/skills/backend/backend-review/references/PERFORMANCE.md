# Backend Performance & Database Optimization Reference

---

## 1. N+1 Query Anti-Pattern

- **Problem**: Fetching 100 posts, then running 100 individual queries to fetch the author for each post in a loop.
- **Detection**:
  - Loops containing ORM relationship access (e.g. `foreach ($posts as $post) { $post->author->name; }`).
  - Serial queries in nested resolvers in GraphQL.
- **Remediation**:
  - Laravel: `Post::with('author')->paginate(20)`
  - Prisma: `prisma.post.findMany({ include: { author: true } })`
  - Django: `Post.objects.select_related('author').all()` or `prefetch_related('tags')`
  - Go: `db.Preload("Author").Find(&posts)`

---

## 2. Database Indexes & Query Plans

- **Rules**:
  - Every Foreign Key column must be indexed.
  - Columns used in compound filters (`WHERE status = ? AND created_at > ?`) require composite indexes with correct column cardinality ordering.
  - Avoid leading wildcards in `LIKE '%keyword'` queries (cannot use B-Tree indexes; requires full-text search index like PostgreSQL GIN or MySQL FULLTEXT).

---

## 3. Large Dataset Streaming & Memory Safety

- **Rules**:
  - Never call `Model::all()` on unbounded production tables.
  - For batch processing and CSV exports:
    - Laravel: `Model::chunkById(500, function ($rows) { ... })` or `Model::lazy()`
    - Node: Use stream pipelines (`prisma.order.findMany()` with cursor pagination)
    - Python: `queryset.iterator(chunk_size=1000)`

---

## 4. Concurrency & Race Conditions

- **Critical Operations** (Money transfer, coupon deduction, inventory decrement):
  - Must execute inside a database transaction (`DB::transaction(...)`).
  - Use database-level atomic increments: `UPDATE wallets SET balance = balance - 50 WHERE id = 1 AND balance >= 50`
  - Or use pessimistic locking: `Wallet::where('id', 1)->lockForUpdate()->first()`
