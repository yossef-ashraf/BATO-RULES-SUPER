# Backend Security Audit Reference & Attack Vectors

---

## 1. Broken Object-Level Authorization (BOLA / IDOR)

- **The Threat**: An authenticated user requests `/api/orders/1052` by guessing an ID belonging to another user or tenant.
- **Inspection Rule**:
  - Every query retrieving a resource by ID must include tenant/owner constraints:
    - Laravel: `$this->authorize('view', $order);` or `auth()->user()->orders()->findOrFail($id);`
    - Node/Prisma: `prisma.order.findFirstOrThrow({ where: { id, tenantId } })`
    - Python/Django: `get_object_or_404(Order, id=id, organization=request.org)`
  - Never trust client-supplied `user_id` or `tenant_id` in request payloads. Always pull from the verified session/JWT claims.

---

## 2. SQL Injection (SQLi)

- **Unsafe Patterns**:
  - `DB::raw("SELECT * FROM users WHERE name = '" . $input . "'")`
  - `cursor.execute(f"SELECT * FROM items WHERE category = '{cat}'")`
  - `db.Raw("SELECT * FROM products WHERE sku = ?", sku)` -> Check if raw strings use string concatenation instead of parameter binding.
  - Dynamic `ORDER BY` or `GROUP BY` column names: Parameter binding does not work for column names! Must use an explicit whitelist array: `in_array($sort, ['created_at', 'price'])`.

---

## 3. Mass Assignment & Parameter Tampering

- **The Threat**: Attacker injects `"is_admin": true` or `"role": "superadmin"` into a profile update request.
- **Enforcement**:
  - Explicit DTO / Form Request validation.
  - Avoid `$model->update($request->all())` or `Model.objects.update(**kwargs)`.
  - In Laravel: Verify `$fillable` does not contain security-critical flags.

---

## 4. Server-Side Request Forgery (SSRF)

- **The Threat**: An endpoint takes a webhook URL or avatar image URL and fetches it from the server. Attacker supplies `http://169.254.169.254/latest/meta-data/` to steal AWS IAM credentials.
- **Enforcement**:
  - Resolve DNS and reject loopback (`127.0.0.0/8`, `::1`), private IP ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), and link-local cloud metadata addresses.
  - Disallow dangerous protocols (`file://`, `gopher://`, `dict://`).

---

## 5. Timing Attacks & Cryptographic Hygiene

- Use constant-time comparison for tokens/hashes: `hash_equals($knownToken, $userToken)` in PHP, `crypto.timingSafeEqual` in Node.js, `secrets.compare_digest` in Python.
- Password hashing must use modern algorithms (Argon2id, Bcrypt with work factor >= 12).
