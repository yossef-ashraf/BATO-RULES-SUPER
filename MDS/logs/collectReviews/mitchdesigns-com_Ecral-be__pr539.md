# mitchdesigns-com/Ecral-be #539 — feat(payment): Add support for payment transaction attachments

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/539
- **اتعمل:** 2025-11-10T13:44:34Z · **آخر تحديث:** 2025-11-11T12:10:04Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-10T13:45:20Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/da999910e6798b0a1e76eaa39a877887c389a0b5 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/da999910e6798b0a1e76eaa39a877887c389a0b5)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=6>⚪</td>
<td><details><summary><strong>Weak referential integrity
</strong></summary><br>

<b>Description:</b> The migration adds a foreign key-like column <code>transfer_attachment_id</code> using <br><code>unsignedBigInteger(...)->constrained('media')</code> without a real foreign key definition in <br>this syntax, risking orphaned references and referential integrity issues; also no index <br>is added which can degrade lookup performance.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-cf735cd43d1174112be7ece1f151dcdb5c4b7511314e0c2f54cf96fe94537f6aR14-R16'>2025_11_11_133901_add_transfer_attachment_id_to_payment_method_transactions_table.php [14-16]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
Schema::table('payment_method_transactions', function (Blueprint $table) {
    $table->unsignedBigInteger('transfer_attachment_id')->constrained('media')->nullable()->after('payment_status');
});
```

</details></details></td></tr>
<tr><td><details><summary><strong>Insecure direct object reference
</strong></summary><br>

<b>Description:</b> Directly trusts <code>$data['transfer_attachment_id']</code> when creating a transaction without <br>verifying ownership/association of the media to the current user or context, enabling <br>potential IDOR by attaching arbitrary media IDs.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R886-R894'>LimousineBookingService.php [886-894]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if ($paymentMethod->code === 'cash') {
    $payTransactionId = (string) Str::uuid();
}

$transaction = $booking->paymentTransactions()->create([
    'customer_id' => $booking->customer_id,
    'payment_method_id' => $data['payment_method_id'],
    'transfer_attachment_id' => $data['transfer_attachment_id'],
    'original_amount' => $booking->total_amount,
```

</details></details></td></tr>
<tr><td><details><summary><strong>Insecure direct object reference
</strong></summary><br>

<b>Description:</b> Uses <code>$payment_and_notes['transfer_attachment_id']</code> to set the transaction attachment <br>without validating that the media belongs to the requester or is accessible, allowing <br>IDOR.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR332-R337'>RentalBookingService.php [332-337]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$booking->paymentTransactions()->create([
    'customer_id' => $booking->customer_id,
    'payment_method_id' => $payment_and_notes['payment_method_id'],
    'transfer_attachment_id' => $payment_and_notes['transfer_attachment_id'],
    'original_amount' => $total_amount,
    'paid_amount' => $payment_and_notes['amount_paid'],
```

</details></details></td></tr>
<tr><td><details><summary><strong>Authorization missing on media
</strong></summary><br>

<b>Description:</b> Validation only checks <code>exists:media,id</code> for <code>payment_and_notes.transfer_attachment_id</code> <br>without scoping to the current user or intended collection, which can enable referencing <br>unauthorized media IDs.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-a8edb2f0d8d449566215ffb7b9299dbc0e8ec6e2f731eb9ed5ea1dc483f50827R90-R94'>RentalBookingCreateRequest.php [90-94]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    Rule::requiredIf(fn() => isset($this->input('payment_and_notes')['payment_method_id']) 
        && in_array($this->input('payment_and_notes')['payment_method_id'], $payment_methods)),
    'nullable',
    'exists:media,id'
],
```

</details></details></td></tr>
<tr><td><details><summary><strong>Authorization missing on media
</strong></summary><br>

<b>Description:</b> <code>transfer_attachment_id</code> is validated with <code>exists:media,id</code> but lacks authorization checks to <br>ensure the media belongs to or is permitted for the requester, risking attachment of <br>arbitrary media.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-579f60be78f8cb9efdc5526589f251f534770e7ea07ac0017a8796077327c654R30-R34'>CompleteRemainingPaymentRequest.php [30-34]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'transfer_attachment_id' => [
    Rule::requiredIf(fn() => in_array($this->payment_method_id, $payment_methods)),
    'nullable',
    'exists:media,id'
],
```

</details></details></td></tr>
<tr><td><details><summary><strong>Sensitive information exposure
</strong></summary><br>

<b>Description:</b> Exposes <code>transfer_attachment</code> via <code>getImageData($this->transfer_attachment_id)</code> without <br>visible access control or redaction, potentially leaking media metadata or paths if <br>transactions are exposed to unauthorized users.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-40f61b9bec62908a733ee440bd6dc13ffd96bc34f76a9fadc1b3f85d88c4258eR10-R18'>PaymentMethodTransactionResource.php [10-18]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
use UploadFileTrait;
public function toArray($request)
{
    return [
        'id' => $this->id,
        'booking_type' => $this->booking_type,
        'booking_id' => $this->booking_id,
        'payment_method' => new PaymentMethodResource($this->paymentMethod),
        'transfer_attachment' => $this->getImageData($this->transfer_attachment_id),
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </strong></summary>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=2>🟢</td><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=4>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR327-R339'><strong>Missing auditing</strong></a>: New critical actions creating payment transactions and handling attachments are not <br>accompanied by explicit audit logging of actor, action, and result in the added code.<br>
<details open><summary>Referred Code</summary>

```php
$currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP';

$paymentMethod = $this->paymentMethodRepository->findById($payment_and_notes['payment_method_id']);
$payTransactionId = ($paymentMethod && $paymentMethod->code === 'cash') ? (string) Str::uuid() : null;

$booking->paymentTransactions()->create([
    'customer_id' => $booking->customer_id,
    'payment_method_id' => $payment_and_notes['payment_method_id'],
    'transfer_attachment_id' => $payment_and_notes['transfer_attachment_id'],
    'original_amount' => $total_amount,
    'paid_amount' => $payment_and_notes['amount_paid'],
    'remaining_amount' => $total_amount - $payment_and_notes['amount_paid'],
    'payment_status' => $payment_and_notes['payment_status'],
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R847-R851'><strong>Inconsistent names</strong></a>: The new field name <code>transfer_attachment_ids</code> suggests multiple IDs but seems to be assigned <br>from a single <code>$data[&#x27;transfer_attachment_ids&#x27;]</code> without context, which may reduce <br>clarity compared to singular usage elsewhere.<br>
<details open><summary>Referred Code</summary>

```php
$transaction = $booking->paymentTransactions()->create([
    'customer_id' => $booking->customer_id,
    'payment_method_id' => $data['payment_method_id'],
    'transfer_attachment_ids' => $data['transfer_attachment_ids'],
    'original_amount' => $booking->total_amount,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-579f60be78f8cb9efdc5526589f251f534770e7ea07ac0017a8796077327c654R24-R35'><strong>Edge cases</strong></a>: Validation requires <code>transfer_attachment_id</code> based on dynamic payment methods but lacks <br>corresponding custom error messages and does not guard against missing <code>payment_method_id</code> <br>when evaluating the requiredIf closure.<br>
<details open><summary>Referred Code</summary>

```php
$payment_methods = PaymentMethod::whereIn('code', ['bank_transfer', 'instapay'])
    ->pluck('id')
    ->toArray();
return [
    'payment_method_id' => ['required', Rule::exists('payment_methods', 'id')],
    'amount' => ['nullable', 'numeric', 'min:0.01'],
    'transfer_attachment_id' => [
        Rule::requiredIf(fn() => in_array($this->payment_method_id, $payment_methods)),
        'nullable',
        'exists:media,id'
    ],
];
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-cf735cd43d1174112be7ece1f151dcdb5c4b7511314e0c2f54cf96fe94537f6aR12-R16'><strong>Schema mistake</strong></a>: The migration adds <code>transfer_attachment_id</code> as unsignedBigInteger and calls <br>constrained(&#x27;media&#x27;) on a column rather than a foreignId, risking missing FK <br>constraint and referential integrity.<br>
<details open><summary>Referred Code</summary>

```php
public function up(): void
{
    Schema::table('payment_method_transactions', function (Blueprint $table) {
        $table->unsignedBigInteger('transfer_attachment_id')->constrained('media')->nullable()->after('payment_status');
    });
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

___

#### Previous compliance checks

<details>
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/aa4af383a8644910a41055f26fb667cfb63ec68a'>aa4af38</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details><summary><strong>Incomplete file validation
</strong></summary><br>

<b>Description:</b> The validation applies 'mimes:jpeg,png,jpg,svg,webp' directly to an array field <br>'transfer_attachments' instead of validating each uploaded file item (e.g., using <br>'transfer_attachments.*'), allowing non-image files inside the array to bypass MIME <br>checks.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-579f60be78f8cb9efdc5526589f251f534770e7ea07ac0017a8796077327c654R32-R36'>CompleteRemainingPaymentRequest.php [32-36]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'transfer_attachments' => [
    Rule::requiredIf(fn () => in_array($this->payment_method_id, $payment_methods)),
    'array',
     'mimes:jpeg,png,jpg,svg,webp'
],
```

</details></details></td></tr>
<tr><td><details><summary><strong>Incomplete file validation
</strong></summary><br>

<b>Description:</b> The 'transfer_attachments' field is validated as an array with <br>'mimes:jpeg,png,jpg,svg,webp' on the array itself rather than per file (missing <br>'transfer_attachments.*'), enabling unvalidated files to be uploaded.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-f2a6bf32f4836278dfb117233ffea5913eb1ad3900859bfc63563d8fcdb2fdaeR33-R37'>CompleteRemainingPaymentRequest.php [33-37]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'transfer_attachments' => [
    Rule::requiredIf(fn () => in_array($this->payment_method_id, $payment_methods)),
    'array',
     'mimes:jpeg,png,jpg,svg,webp'
],
```

</details></details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Unvalidated file upload
</strong></summary><br>

<b>Description:</b> Uploaded file names and MIME types from the client are trusted and stored without <br>server-side revalidation or sanitization, risking malicious file uploads (e.g., spoofed <br>MIME or executable content) and persistent file path manipulation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R903-R911'>LimousineBookingService.php [903-911]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if (isset($data['transfer_attachments']) && !empty($data['transfer_attachments'])) {
    foreach ($data['transfer_attachments'] as $file) {
        $fileName = $this->uploadFile($file, 'payment_attachments');
        $transaction->attachments()->create([
            'file_path' => 'uploads/payment_attachments/' . $fileName,
            'file_name' => $file->getClientOriginalName(),
            'file_type' => $file->getClientMimeType(),
        ]);
    }
```

</details></details></td></tr>
<tr><td><details><summary><strong>Unvalidated file upload
</strong></summary><br>

<b>Description:</b> The service trusts client-provided file names and MIME types and saves them after upload <br>without explicit server-side type checking or safe renaming, which may allow dangerous <br>file uploads or misleading MIME types.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R859-R867'>RentalBookingService.php [859-867]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if (isset($data['transfer_attachments']) && !empty($data['transfer_attachments'])) {
    foreach ($data['transfer_attachments'] as $file) {
        $fileName = $this->uploadFile($file, 'payment_attachments');
        $transaction->attachments()->create([
            'file_path' => 'uploads/payment_attachments/' . $fileName,
            'file_name' => $file->getClientOriginalName(),
            'file_type' => $file->getClientMimeType(),
        ]);
    }
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=3>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R903-R913'><strong>Missing audit logs</strong></a>: New critical actions creating payment transaction attachments are added without any <br>explicit audit logging of user ID, action, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
if (isset($data['transfer_attachments']) && !empty($data['transfer_attachments'])) {
    foreach ($data['transfer_attachments'] as $file) {
        $fileName = $this->uploadFile($file, 'payment_attachments');
        $transaction->attachments()->create([
            'file_path' => 'uploads/payment_attachments/' . $fileName,
            'file_name' => $file->getClientOriginalName(),
            'file_type' => $file->getClientMimeType(),
        ]);
    }
}

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-579f60be78f8cb9efdc5526589f251f534770e7ea07ac0017a8796077327c654R32-R36'><strong>File validation gaps</strong></a>: The validation treats <code>transfer_attachments</code> as an array but applies <code>mimes</code> without <code>array</code> <br>item rule (e.g., <code>*.mimes</code>), risking unvalidated file elements and missing size limits.<br>
<details open><summary>Referred Code</summary>

```php
'transfer_attachments' => [
    Rule::requiredIf(fn () => in_array($this->payment_method_id, $payment_methods)),
    'array',
     'mimes:jpeg,png,jpg,svg,webp'
],
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R859-R869'><strong>File upload security</strong></a>: New file upload of <code>transfer_attachments</code> lacks per-file validation rules (e.g., <br><code>transfer_attachments.*</code>) and size limits, and stores original file names which may <br>introduce security risks.<br>
<details open><summary>Referred Code</summary>

```php
if (isset($data['transfer_attachments']) && !empty($data['transfer_attachments'])) {
    foreach ($data['transfer_attachments'] as $file) {
        $fileName = $this->uploadFile($file, 'payment_attachments');
        $transaction->attachments()->create([
            'file_path' => 'uploads/payment_attachments/' . $fileName,
            'file_name' => $file->getClientOriginalName(),
            'file_type' => $file->getClientMimeType(),
        ]);
    }
}

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-10T13:46:15Z
## PR Code Suggestions ✨

<!-- aa4af38 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Fix incorrect file validation rule<!-- not_implemented --></summary>

___

**Modify the validation rules for <code>transfer_attachments</code> to correctly validate each <br>file in the array by using a wildcard (<code>*</code>) and adding the <code>file</code> rule.**

[Modules/Booking/app/Http/Requests/CompleteRemainingPaymentRequest.php [32-36]](https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-579f60be78f8cb9efdc5526589f251f534770e7ea07ac0017a8796077327c654R32-R36)

```diff
 'transfer_attachments' => [
     Rule::requiredIf(fn () => in_array($this->payment_method_id, $payment_methods)),
     'array',
-     'mimes:jpeg,png,jpg,svg,webp'
+],
+'transfer_attachments.*' => [
+    'file',
+    'mimes:jpeg,png,jpg,svg,webp'
 ],
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a bug in the Laravel validation rules where `mimes` is applied to an array instead of its elements, which would cause the file upload validation to fail.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Prevent orphaned files on transaction failure<!-- not_implemented --></summary>

___

**To prevent orphaned files if the database transaction fails, upload all files <br>first, then perform the database creation operations in a single step using <br><code>createMany</code>.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [903-912]](https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R903-R912)

```diff
 if (isset($data['transfer_attachments']) && !empty($data['transfer_attachments'])) {
+    $attachments = [];
     foreach ($data['transfer_attachments'] as $file) {
         $fileName = $this->uploadFile($file, 'payment_attachments');
-        $transaction->attachments()->create([
+        $attachments[] = [
             'file_path' => 'uploads/payment_attachments/' . $fileName,
             'file_name' => $file->getClientOriginalName(),
             'file_type' => $file->getClientMimeType(),
-        ]);
+        ];
     }
+    $transaction->attachments()->createMany($attachments);
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies a potential issue where file uploads are not rolled back with the database transaction, which could lead to orphaned files, and proposes a valid improvement.


</details></details></td><td align=center>Low

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Avoid hardcoding payment method logic</summary>

___

**Instead of hardcoding payment method codes like 'bank_transfer' to determine if <br>attachments are required, add a <code>requires_attachment</code> flag to the <code>PaymentMethod</code> <br>model. This makes the logic configurable through the database, improving <br>scalability and maintainability.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-579f60be78f8cb9efdc5526589f251f534770e7ea07ac0017a8796077327c654R26-R37">Modules/Booking/app/Http/Requests/CompleteRemainingPaymentRequest.php [26-37]</a>
</summary>



```php
            $payment_methods = PaymentMethod::whereIn('code', ['bank_transfer', 'instapay'])
                ->pluck('id')
                ->toArray();
            return [
                'payment_method_id' => ['required', Rule::exists('payment_methods', 'id')],
                'amount' => ['nullable', 'numeric', 'min:0.01'],
                'transfer_attachments' => [
                    Rule::requiredIf(fn () => in_array($this->payment_method_id, $payment_methods)),
                    'array',
                     'mimes:jpeg,png,jpg,svg,webp'

 ... (clipped 2 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/539/files#diff-f2a6bf32f4836278dfb117233ffea5913eb1ad3900859bfc63563d8fcdb2fdaeR27-R38">Modules/Booking/app/Http/Requests/LimousineBooking/Admin/CompleteRemainingPaymentRequest.php [27-38]</a>
</summary>



```php
            $payment_methods = PaymentMethod::whereIn('code', ['bank_transfer', 'instapay'])
                ->pluck('id')
                ->toArray();
            return [
                'payment_method_id' => ['required', Rule::exists('payment_methods', 'id')],
                'amount' => ['nullable', 'numeric', 'min:0.01'],
                'transfer_attachments' => [
                    Rule::requiredIf(fn () => in_array($this->payment_method_id, $payment_methods)),
                    'array',
                     'mimes:jpeg,png,jpg,svg,webp'

 ... (clipped 2 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In CompleteRemainingPaymentRequest.php
public function rules(): array
{
    $payment_methods = PaymentMethod::whereIn('code', ['bank_transfer', 'instapay'])
        ->pluck('id')
        ->toArray();
    return [
        // ...
        'transfer_attachments' => [
            Rule::requiredIf(fn () => in_array($this->payment_method_id, $payment_methods)),
            'array',
            'mimes:jpeg,png,jpg,svg,webp'
        ],
    ];
}

```



#### After:
```php
// In PaymentMethod model/migration:
// Add a 'requires_attachment' boolean column.

// In CompleteRemainingPaymentRequest.php
public function rules(): array
{
    return [
        // ...
        'transfer_attachments' => [
            Rule::requiredIf(function () {
                if (!$this->payment_method_id) return false;
                $method = PaymentMethod::find($this->payment_method_id);
                return $method && $method->requires_attachment;
            }),
            'array',
            'mimes:jpeg,png,jpg,svg,webp'
        ],
    ];
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies duplicated, hardcoded logic and proposes a significantly more scalable and maintainable database-driven design, which is a best practice.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
