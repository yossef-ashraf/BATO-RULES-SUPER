---
name: financial-transactions-ledger
description: Reference/checklist/template: Financial Transactions Ledger Architecture. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/backend/references
---

# Financial Transactions Ledger Architecture
**Layer:** FinTech, Wallets & Financial Accounting  
**Standard:** Enterprise Grade Double-Entry Bookkeeping | Immutable & Zero-Float Arithmetic

---

## 1. Immutable FinTech Axioms

1. **Integer Minor Units Only:** Floating-point numbers (`float`, `double`) are strictly prohibited for monetary values. Store money exclusively as integers in the currency's smallest denomination (cents, halalas, piasters). E.g., `$150.75` = `15075`.
2. **Double-Entry Equilibrium:** Every single business event creates a `ledger_transaction` composed of at least two `ledger_entries`. The mathematical equation must hold:
   $$\sum \text{Debit} - \sum \text{Credit} = 0$$
3. **Immutability (Append-Only):** `UPDATE` and `DELETE` operations on `ledger_entries` or `ledger_transactions` are prohibited at the database permissions level. Mistakes or refunds are corrected solely via compensatory reversal transactions.
4. **Pessimistic Concurrency Control:** When reading an account for withdrawal or transfer, lock the row using `SELECT ... FOR UPDATE` inside an atomic database transaction.
5. **Tamper-Evident Hash Chaining:** Each ledger entry records a cryptographic hash of itself and the previous entry hash to prevent silent manual database tampering.

---

## 2. Database Schema Blueprint

```sql
-- Chart of Accounts
CREATE TABLE accounts (
    id BIGSERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    holder_type VARCHAR(64) NOT NULL, -- e.g., 'User', 'System', 'Merchant'
    holder_id BIGINT NOT NULL,
    account_type VARCHAR(32) NOT NULL, -- 'asset', 'liability', 'equity', 'revenue', 'expense'
    currency CHAR(3) NOT NULL DEFAULT 'USD',
    balance_in_minor BIGINT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_holder_account_currency UNIQUE (holder_type, holder_id, account_type, currency)
);

CREATE INDEX idx_accounts_holder ON accounts(holder_type, holder_id);

-- Logical Business Transaction
CREATE TABLE ledger_transactions (
    id BIGSERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    reference_type VARCHAR(64) NOT NULL, -- e.g., 'order_payment', 'subscription_renewal'
    reference_id VARCHAR(128) NOT NULL,
    description VARCHAR(255) NOT NULL,
    posted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_ledger_tx_reference UNIQUE (reference_type, reference_id)
);

-- Individual Balanced Entries
CREATE TABLE ledger_entries (
    id BIGSERIAL PRIMARY KEY,
    ledger_transaction_id BIGINT NOT NULL REFERENCES ledger_transactions(id) ON DELETE RESTRICT,
    account_id BIGINT NOT NULL REFERENCES accounts(id) ON DELETE RESTRICT,
    direction VARCHAR(6) NOT NULL CHECK (direction IN ('debit', 'credit')),
    amount_in_minor BIGINT NOT NULL CHECK (amount_in_minor > 0),
    running_balance BIGINT NOT NULL,
    previous_entry_hash CHAR(64) NULL,
    entry_hash CHAR(64) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ledger_entries_account ON ledger_entries(account_id, id DESC);
CREATE INDEX idx_ledger_entries_tx ON ledger_entries(ledger_transaction_id);
```

---

## 3. Direction & Normal Balances Matrix

| Account Type | Normal Balance | Increased By | Decreased By |
| :--- | :--- | :--- | :--- |
| **Asset** (User Wallet, Cash, Bank) | Debit (+) | Debit | Credit |
| **Liability** (Platform debt to vendor) | Credit (-) | Credit | Debit |
| **Equity** (Owner capital, retained earnings) | Credit (-) | Credit | Debit |
| **Revenue** (Platform processing fees) | Credit (-) | Credit | Debit |
| **Expense** (Gateway charges, refunds absorbed) | Debit (+) | Debit | Credit |

---

## 4. Implementation Reference (BATO Layered Standards)

### A. Transfer Request DTO

```php
namespace App\DTOs\Ledger;

readonly class FinancialTransferDTO
{
    public function __construct(
        public int $sourceAccountId,
        public int $destinationAccountId,
        public int $amountInMinor,
        public string $referenceType,
        public string $referenceId,
        public string $description
    ) {}
}
```

### B. Ledger Repository (Handling Locks & Atomic Transactions)

```php
namespace App\Repositories\Eloquent;

use App\DTOs\Ledger\FinancialTransferDTO;
use App\Models\Account;
use App\Models\LedgerEntry;
use App\Models\LedgerTransaction;
use App\Repositories\Contracts\LedgerRepositoryInterface;
use Illuminate\Support\Facades\DB;
use InvalidArgumentException;
use RuntimeException;

class LedgerRepository implements LedgerRepositoryInterface
{
    public function executeTransfer(FinancialTransferDTO $dto): LedgerTransaction
    {
        if ($dto->amountInMinor <= 0) {
            throw new InvalidArgumentException('Transfer amount must be strictly greater than zero.');
        }

        if ($dto->sourceAccountId === $dto->destinationAccountId) {
            throw new InvalidArgumentException('Source and destination accounts must be distinct.');
        }

        return DB::transaction(function () use ($dto) {
            $firstId = min($dto->sourceAccountId, $dto->destinationAccountId);
            $secondId = max($dto->sourceAccountId, $dto->destinationAccountId);

            $accounts = Account::query()
                ->whereIn('id', [$firstId, $secondId])
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $sourceAccount = $accounts->get($dto->sourceAccountId);
            $destinationAccount = $accounts->get($dto->destinationAccountId);

            if ($sourceAccount === null || $destinationAccount === null) {
                throw new RuntimeException('One or both accounts do not exist.');
            }

            if ($sourceAccount->currency !== $destinationAccount->currency) {
                throw new RuntimeException('Cross-currency ledger transfers require an explicit exchange account.');
            }

            if ($sourceAccount->account_type === 'asset' && $sourceAccount->balance_in_minor < $dto->amountInMinor) {
                throw new RuntimeException('Insufficient funds in source account.');
            }

            $sourceAccount->balance_in_minor -= $dto->amountInMinor;
            $sourceAccount->save();

            $destinationAccount->balance_in_minor += $dto->amountInMinor;
            $destinationAccount->save();

            $transaction = LedgerTransaction::query()->create([
                'reference_type' => $dto->referenceType,
                'reference_id' => $dto->referenceId,
                'description' => $dto->description,
                'posted_at' => now(),
            ]);

            $lastEntry = LedgerEntry::query()->latest('id')->first();
            $prevHash = $lastEntry?->entry_hash ?? str_repeat('0', 64);

            $creditEntryHash = hash('sha256', "{$transaction->id}|{$sourceAccount->id}|credit|{$dto->amountInMinor}|{$prevHash}");
            LedgerEntry::query()->create([
                'ledger_transaction_id' => $transaction->id,
                'account_id' => $sourceAccount->id,
                'direction' => 'credit',
                'amount_in_minor' => $dto->amountInMinor,
                'running_balance' => $sourceAccount->balance_in_minor,
                'previous_entry_hash' => $prevHash,
                'entry_hash' => $creditEntryHash,
            ]);

            $debitEntryHash = hash('sha256', "{$transaction->id}|{$destinationAccount->id}|debit|{$dto->amountInMinor}|{$creditEntryHash}");
            LedgerEntry::query()->create([
                'ledger_transaction_id' => $transaction->id,
                'account_id' => $destinationAccount->id,
                'direction' => 'debit',
                'amount_in_minor' => $dto->amountInMinor,
                'running_balance' => $destinationAccount->balance_in_minor,
                'previous_entry_hash' => $creditEntryHash,
                'entry_hash' => $debitEntryHash,
            ]);

            return $transaction;
        });
    }
}
```

### C. Ledger Application Service

```php
namespace App\Services\Ledger;

use App\DTOs\Ledger\FinancialTransferDTO;
use App\Models\LedgerTransaction;
use App\Repositories\Contracts\LedgerRepositoryInterface;

class LedgerService
{
    public function __construct(
        private readonly LedgerRepositoryInterface $ledgerRepository
    ) {}

    public function transferFunds(
        int $sourceAccountId,
        int $destinationAccountId,
        int $amountInMinor,
        string $referenceType,
        string $referenceId,
        string $description
    ): LedgerTransaction {
        $dto = new FinancialTransferDTO(
            sourceAccountId: $sourceAccountId,
            destinationAccountId: $destinationAccountId,
            amountInMinor: $amountInMinor,
            referenceType: $referenceType,
            referenceId: $referenceId,
            description: $description
        );

        return $this->ledgerRepository->executeTransfer($dto);
    }
}
```

---

## 5. Audit & Integrity Verification Script

Integrity verification must be scheduled to run every night via cron:

```bash
php artisan ledger:verify-integrity
```

Verification Logic:
1. Recalculate each account's running balance from all historical entries. Verify `account.balance_in_minor == sum(credits/debits)`.
2. Re-hash every entry sequentially and verify that `previous_entry_hash` exactly matches the predecessor's `entry_hash`.
3. Verify that for every `ledger_transaction_id`:
   $$\sum_{\text{direction='debit'}} \text{amount} - \sum_{\text{direction='credit'}} \text{amount} = 0$$
