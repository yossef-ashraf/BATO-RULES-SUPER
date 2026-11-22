---
name: multi-tenancy-isolation
description: Reference/checklist/template: Multi-Tenancy Architecture & Data Isolation Guide. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/backend/references
---

# Multi-Tenancy Architecture & Data Isolation Guide
**Layer:** Backend Architecture & Data Governance  
**Standard:** Enterprise Grade | Zero Cross-Tenant Data Leakage Guarantee

---

## 1. Multi-Tenancy Models Comparison

| Model | Isolation Level | Infrastructure Cost | Operational Complexity | Target Audience |
| :--- | :--- | :--- | :--- | :--- |
| **Row-Level Isolation (Shared DB)** | High (via Global Scopes & Policies) | Low (Single DB pool) | Moderate | Standard SaaS, B2B Applications |
| **Schema-Level Isolation (PostgreSQL)** | Very High (Separate search_path) | Moderate | High | Regulated SaaS (Healthcare, FinTech) |
| **Database-per-Tenant** | Extreme (Physical DB Separation) | High | Very High | Enterprise Tier, GovTech |

*This document defines the **Row-Level Multi-Tenancy with Hardened Architectural Boundaries** model, the gold standard for high-performance SaaS.*

---

## 2. The Golden Rules of Multi-Tenancy

1. **Every Business Entity Belongs to a Tenant:** Any model containing tenant-specific records must have a non-nullable indexed `tenant_id` foreign key.
2. **Never Query Without Scope:** Direct database queries without `tenant_id` filtering are considered critical security bugs.
3. **Tenant Resolution Runs at the Gateway:** Identify the tenant once per HTTP request or queue job, and bind it to an immutable `TenantContext` container singleton.
4. **Isolated File Storage:** Uploaded files must be physically compartmentalized per tenant: `storage/app/tenants/{tenant_uuid}/...`.
5. **Queue Job Context Propagation:** When queueing asynchronous jobs, always serialize the active tenant ID and restore it immediately upon execution.

---

## 3. Database Schema Blueprint

```sql
CREATE TABLE tenants (
    id BIGSERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(128) NOT NULL,
    subdomain VARCHAR(64) NOT NULL UNIQUE,
    status VARCHAR(32) NOT NULL DEFAULT 'active',
    settings JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tenants_subdomain ON tenants(subdomain);
CREATE INDEX idx_tenants_status ON tenants(status);

-- Example of a Tenant-Scoped Table
CREATE TABLE invoices (
    id BIGSERIAL PRIMARY KEY,
    tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    invoice_number VARCHAR(64) NOT NULL,
    amount_in_cents BIGINT NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'draft',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_tenant_invoice_number UNIQUE (tenant_id, invoice_number)
);

CREATE INDEX idx_invoices_tenant_status ON invoices(tenant_id, status);
```

---

## 4. Implementation Reference

### A. Immutable Tenant Context Singleton

```php
namespace App\Tenancy;

use App\Models\Tenant;
use RuntimeException;

class TenantContext
{
    private ?Tenant $currentTenant = null;

    public function setTenant(Tenant $tenant): void
    {
        if ($this->currentTenant !== null && $this->currentTenant->id !== $tenant->id) {
            throw new RuntimeException('TenantContext is immutable once assigned within the same request lifecycle.');
        }

        $this->currentTenant = $tenant;
    }

    public function getTenant(): ?Tenant
    {
        return $this->currentTenant;
    }

    public function getTenantId(): int
    {
        if ($this->currentTenant === null) {
            throw new RuntimeException('Attempted to retrieve tenant ID outside of an active tenant context.');
        }

        return $this->currentTenant->id;
    }

    public function hasTenant(): bool
    {
        return $this->currentTenant !== null;
    }
}
```

### B. Tenant Identification Middleware

```php
namespace App\Http\Middleware;

use App\Repositories\Contracts\TenantRepositoryInterface;
use App\Tenancy\TenantContext;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ResolveTenantMiddleware
{
    public function __construct(
        private readonly TenantRepositoryInterface $tenantRepository,
        private readonly TenantContext $tenantContext
    ) {}

    public function handle(Request $request, Closure $next): Response
    {
        $tenantIdentifier = $request->header('X-Tenant-ID') ?? $request->route('tenant');

        if (empty($tenantIdentifier)) {
            $host = $request->getHost();
            $parts = explode('.', $host);
            if (count($parts) >= 3) {
                $tenantIdentifier = $parts[0];
            }
        }

        if (empty($tenantIdentifier)) {
            throw new NotFoundHttpException('Tenant identifier is missing from the request.');
        }

        $tenant = $this->tenantRepository->findBySubdomainOrUuid((string) $tenantIdentifier);

        if ($tenant === null || $tenant->status !== 'active') {
            throw new NotFoundHttpException('Active tenant matching provided identifier not found.');
        }

        $this->tenantContext->setTenant($tenant);

        return $next($request);
    }
}
```

### C. The TenantScope & BelongsToTenant Trait

```php
namespace App\Tenancy\Scopes;

use App\Tenancy\TenantContext;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Scope;

class TenantScope implements Scope
{
    public function apply(Builder $builder, Model $model): void
    {
        $context = app(TenantContext::class);

        if ($context->hasTenant()) {
            $builder->where($model->qualifyColumn('tenant_id'), '=', $context->getTenantId());
        }
    }
}
```

```php
namespace App\Tenancy\Traits;

use App\Models\Tenant;
use App\Tenancy\Scopes\TenantScope;
use App\Tenancy\TenantContext;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

trait BelongsToTenant
{
    public static function bootBelongsToTenant(): void
    {
        static::addGlobalScope(new TenantScope());

        static::creating(function ($model) {
            $context = app(TenantContext::class);
            if ($context->hasTenant() && empty($model->tenant_id)) {
                $model->tenant_id = $context->getTenantId();
            }
        });
    }

    public function tenant(): BelongsTo
    {
        return $this->belongsTo(Tenant::class, 'tenant_id');
    }
}
```

### D. File Storage Isolation Service

```php
namespace App\Services\Storage;

use App\Tenancy\TenantContext;
use Illuminate\Contracts\Filesystem\Filesystem;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TenantStorageService
{
    public function __construct(
        private readonly TenantContext $tenantContext
    ) {}

    public function storeFile(UploadedFile $file, string $directory): string
    {
        $tenantUuid = $this->tenantContext->getTenant()->uuid;
        $tenantPath = "tenants/{$tenantUuid}/" . trim($directory, '/');

        $fileName = Str::random(40) . '.' . $file->getClientOriginalExtension();

        return $file->storeAs($tenantPath, $fileName, 'private');
    }

    public function getDisk(): Filesystem
    {
        return Storage::disk('private');
    }
}
```

---

## 5. Background Queue Job Context Preservation

```php
namespace App\Jobs;

use App\Models\Tenant;
use App\Repositories\Contracts\TenantRepositoryInterface;
use App\Tenancy\TenantContext;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

abstract class TenantAwareJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tenantId;

    public function __construct()
    {
        $this->tenantId = app(TenantContext::class)->getTenantId();
    }

    public function middleware(): array
    {
        return [
            new class($this->tenantId) {
                public function __construct(private readonly int $tenantId) {}

                public function handle(object $job, callable $next)
                {
                    $repository = app(TenantRepositoryInterface::class);
                    $tenant = $repository->findById($this->tenantId);

                    if ($tenant) {
                        app(TenantContext::class)->setTenant($tenant);
                    }

                    return $next($job);
                }
            },
        ];
    }
}
```
