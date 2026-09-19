# mitchdesigns-com/Ecral-be #544 — Implement Social Login APIs

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/544
- **اتعمل:** 2025-11-12T11:35:04Z · **آخر تحديث:** 2025-11-12T11:44:38Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-12T11:35:36Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/db380bf251dbea5f20a0ee705220d494de66c372 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/db380bf251dbea5f20a0ee705220d494de66c372)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details><summary><strong>JWT in URL
</strong></summary><br>

<b>Description:</b> The OAuth callback redirects to a frontend URL with the raw JWT token as a query parameter <br>(<code>/auth/callback?token=...</code>), which risks token leakage via browser history, referer <br>headers, logs, and third-party scripts; use a one-time code exchanged server-to-server or <br>set the token in a secure HttpOnly cookie instead.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R68-R71'>SocialAuthService.php [68-71]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $token = $result['data']['token'];
    $url = $url_frontend . '/auth/callback?token=' . $token;
    return redirect($url);
} catch (Exception $e) {
```

</details></details></td></tr>
<tr><td><details><summary><strong>Plaintext token storage
</strong></summary><br>

<b>Description:</b> Provider access tokens are stored in plaintext in <code>users.provider_token</code>, exposing sensitive <br>third-party tokens if the database is breached; avoid storing provider tokens or encrypt <br>them at rest with Laravel's encryption and consider storing only minimal identifiers.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-18fa4299ed3d4495664634798cd52862b55db45d1633ea654820055486bfbdd5R14-R18'>2025_11_12_123927_add_social_login_fields_to_users_table.php [14-18]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
Schema::table('users', function (Blueprint $table) {
    $table->string('provider')->nullable()->after('password');
    $table->string('provider_id')->nullable()->after('provider');
    $table->text('provider_token')->nullable()->after('provider_id');
});
```

</details></details></td></tr>
<tr><td rowspan=5>⚪</td>
<td><details><summary><strong>Insecure redirect
</strong></summary><br>

<b>Description:</b> The callback uses <code>env('url_frontend', 'http://localhost:3000')</code> with an HTTP default and <br>constructs redirect URLs directly, potentially enabling open-redirect-like behavior if the <br>env is misconfigured and always sending tokens to a non-TLS origin; enforce HTTPS and <br>validate allowed frontend origins from a whitelist.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R54-R75'>SocialAuthService.php [54-75]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $url_frontend = env('url_frontend', 'http://localhost:3000') ;
    if (!in_array($provider, ['google', 'apple'])) {
        $url = $url_frontend . '/login?error=invalid_provider';
        return redirect($url);
    }

    $socialUser = Socialite::driver($provider)->stateless()->user();
    $result = $this->handleSocialUser($socialUser, $provider);

    if ($result['error']) {
        $url = $url_frontend . '/login?error=' . urlencode($result['message']);
        return redirect($url);
    }

    $token = $result['data']['token'];
    $url = $url_frontend . '/auth/callback?token=' . $token;
    return redirect($url);
} catch (Exception $e) {
    $url = $url_frontend . '/login?error=authentication_failed';
    return redirect($url);
}


 ... (clipped 1 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Token validation gaps
</strong></summary><br>

<b>Description:</b> <code>loginWithToken</code> accepts an access token from the client and calls <br><code>Socialite::driver(...)->userFromToken($accessToken)</code> without audience/issuer validation or <br>nonce checks, which for Apple/Google can allow token replay or use of tokens issued for <br>another client; verify token claims (aud, iss, sub, exp) against configured credentials.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R81-R99'>SocialAuthService.php [81-99]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    if (!in_array($provider, ['google', 'apple'])) {
        return [
            'error' => true,
            'status' => 422,
            'message' => __('Authentications::auth.provider_invalid'),
            'data' => null
        ];
    }
    $socialUser = Socialite::driver($provider)->userFromToken($accessToken);
    $result = $this->handleSocialUser($socialUser, $provider);

    return $result;
} catch (Exception $e) {
    return [
        'error' => true,
        'status' => 401,
        'message' => __('Authentications::auth.invalid_token'),
        'data' => null
    ];
```

</details></details></td></tr>
<tr><td><details><summary><strong>Account enumeration
</strong></summary><br>

<b>Description:</b> When an existing email is found with a different provider, the API returns a specific <br>error revealing that the email exists, which can enable account enumeration via social <br>login flows; return a generic authentication failure message instead.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R107-R147'>SocialAuthService.php [107-147]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
try {
    $email = $socialUser->getEmail();
    $providerId = $socialUser->getId();
    $existingUser = $this->authenticationRepository->findByColumn('email', $email);
    if ($existingUser && ($existingUser->provider === null || $existingUser->provider !== $provider)) {
        return [
            'error' => true,
            'status' => 409,
            'message' => __('Authentications::auth.email_exists_different_provider'),
            'data' => null
        ];
    }
    $conditions = [
        'provider' => $provider,
        'provider_id' => $providerId
    ];
    $user = $this->authenticationRepository->getAllWithCond($conditions, [], 1, 1, 0, null)->first();

    if (!$user) {
        $user = $this->createSocialUser($socialUser, $provider);
    } else {


 ... (clipped 20 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Misconfiguration risk
</strong></summary><br>

<b>Description:</b> Social provider configuration reads secrets from environment variables but there is no <br>enforcement that values are set; missing or placeholder secrets combined with accepting <br>client-provided tokens can lead to accepting tokens not intended for this app—add runtime <br>checks to ensure client_id/secret and redirect URIs are configured and match validation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-a7bf72e66282b81a3685555cf2fa6fbb80ba61953539e8d6e80b603eb58e0709R42-R59'>services.php [42-59]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    'exchange_rate' => [
        'api_key' => env('EXCHANGE_RATE_API_KEY','16a87f9eedbc79104b2c2966'),
        'api_url' => env('EXCHANGE_RATE_API_URL', 'https://api.exchangerate-api.com/v4/latest/'),
    ],

    'google' => [
        'client_id' => env('GOOGLE_CLIENT_ID'),
        'client_secret' => env('GOOGLE_CLIENT_SECRET'),
        'redirect' => env('GOOGLE_CALLBACK_REDIRECT'),
    ],

    'apple' => [
        'client_id' => env('APPLE_CLIENT_ID'),
        'client_secret' => env('APPLE_CLIENT_SECRET'),
        'redirect' => env('APPLE_CALLBACK_REDIRECT'),
    ],

];
```

</details></details></td></tr>
<tr><td><details><summary><strong>Unverified email use
</strong></summary><br>

<b>Description:</b> New users are created with <code>is_active => true</code> and no email verification or provider <br>email_verified checks, enabling accounts with unverified or spoofed emails; require <br>verified emails from providers or separate verification before activation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R165-R178'>SocialAuthService.php [165-178]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    'first_name' => $nameParts['first_name'],
    'last_name' => $nameParts['last_name'],
    'email' => $email,
    'password' => Hash::make(Str::random(32)), 
    'phone' => $socialUser->phone ?? '',
    'whatsapp_phone' => $socialUser->phone ?? '',
    'contact_channel' => 'email',
    'provider' => $provider,
    'provider_id' => $socialUser->getId(),
    'provider_token' => $socialUser->token,
    'membership_id' => $membership?->id,
    'role' => UserRoles::REGISTERED->value,
    'is_active' => true,
];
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
<tr><td rowspan=1>🔴</td>
<td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R128-R176'><strong>Token exposure risk</strong></a>: The service stores and returns provider tokens in user data and may include them in <br>resources, risking sensitive token exposure and improper handling of external input.<br>
<details open><summary>Referred Code</summary>

```php
        $user = $this->authenticationRepository->update($user->id, [
            'provider_token' => $socialUser->token,
            'last_login_at' => now()
        ]);
    }

    $token = JWTAuth::fromUser($user);
    $user->load([
        'nationality.translations',
        'membership.translations'
    ]);
    $userResource = new UserResource($user);
    $userResponse = $userResource->toArray(request());
    $userResponse['token'] = $token;

    return [
        'error' => false,
        'message' => __('Authentications::auth.login_success'),
        'data' => $userResponse
    ];
} catch (Exception $e) {


 ... (clipped 28 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R25-R199'><strong>Missing audit logs</strong></a>: Newly added critical authentication actions (social redirect, callback, login with token, <br>user creation) do not emit audit/activity logs capturing user, action, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
public function redirect($provider)
{
    try {
        if (!in_array($provider, ['google', 'apple'])) {
            return [
                'error' => true,
                'message' => __('Authentications::auth.provider_invalid'),
                'data' => []
            ];
        }

        $url = Socialite::driver($provider)->stateless()->redirect()->getTargetUrl();

        return [
            'error' => false,
            'message' => __('Authentications::auth.redirect_success'),
            'data' => ['url' => $url]
        ];
    } catch (Exception $e) {
        return [
            'error' => true,


 ... (clipped 154 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R43-R155'><strong>Generic catch blocks</strong></a>: Exceptions are caught and converted to generic messages without logging context, and some <br>edge cases (missing email from provider) are not explicitly handled.<br>
<details open><summary>Referred Code</summary>

```php
    } catch (Exception $e) {
        return [
            'error' => true,
            'message' => __('Authentications::auth.redirect_error'),
            'data' => []
        ];
    }
}
public function callback($provider)
{
    try {
        $url_frontend = env('url_frontend', 'http://localhost:3000') ;
        if (!in_array($provider, ['google', 'apple'])) {
            $url = $url_frontend . '/login?error=invalid_provider';
            return redirect($url);
        }

        $socialUser = Socialite::driver($provider)->stateless()->user();
        $result = $this->handleSocialUser($socialUser, $provider);

        if ($result['error']) {


 ... (clipped 92 lines)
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
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/db380bf251dbea5f20a0ee705220d494de66c372'>db380bf</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>🔴</td>
<td><details><summary><strong>Hardcoded default secret
</strong></summary><br>

<b>Description:</b> A default API key value is embedded for 'exchange_rate' ('16a87f9eedbc79104b2c2966'), <br>risking accidental use in non-dev environments; remove hard-coded secrets and require <br>environment configuration.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-a7bf72e66282b81a3685555cf2fa6fbb80ba61953539e8d6e80b603eb58e0709R43-R45'>services.php [43-45]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    'api_key' => env('EXCHANGE_RATE_API_KEY','16a87f9eedbc79104b2c2966'),
    'api_url' => env('EXCHANGE_RATE_API_URL', 'https://api.exchangerate-api.com/v4/latest/'),
],
```

</details></details></td></tr>
<tr><td rowspan=6>⚪</td>
<td><details><summary><strong>Token leakage via URL
</strong></summary><br>

<b>Description:</b> The callback builds a redirect URL by concatenating the token into a query string without <br>signing or binding it to state (e.g., '/auth/callback?token=...'), which risks token <br>leakage via referrer logs, browser history, and open redirects if the frontend domain is <br>misconfigured; use POST with secure storage, short-lived one-time codes, or <br>server-to-server exchange instead of placing JWTs in URLs.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R68-R71'>SocialAuthService.php [68-71]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $token = $result['data']['token'];
    $url = $url_frontend . '/auth/callback?token=' . $token;
    return redirect($url);
} catch (Exception $e) {
```

</details></details></td></tr>
<tr><td><details><summary><strong>Open redirect risk
</strong></summary><br>

<b>Description:</b> The frontend base URL is sourced from an environment variable and concatenated to form <br>redirect targets without enforcing an allowlist or strict scheme/host validation, enabling <br>potential open redirect if 'url_frontend' is misconfigured or attacker-controlled; <br>validate against a strict allowlist and avoid accepting arbitrary domains.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R53-R75'>SocialAuthService.php [53-75]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
try {
    $url_frontend = env('url_frontend', 'http://localhost:3000') ;
    if (!in_array($provider, ['google', 'apple'])) {
        $url = $url_frontend . '/login?error=invalid_provider';
        return redirect($url);
    }

    $socialUser = Socialite::driver($provider)->stateless()->user();
    $result = $this->handleSocialUser($socialUser, $provider);

    if ($result['error']) {
        $url = $url_frontend . '/login?error=' . urlencode($result['message']);
        return redirect($url);
    }

    $token = $result['data']['token'];
    $url = $url_frontend . '/auth/callback?token=' . $token;
    return redirect($url);
} catch (Exception $e) {
    $url = $url_frontend . '/login?error=authentication_failed';
    return redirect($url);


 ... (clipped 2 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Excessive token exposure
</strong></summary><br>

<b>Description:</b> A long-lived JWT is returned and then embedded into a frontend redirect URL (and possibly <br>exposed) without rotation or confinement, increasing the impact window if intercepted; <br>prefer issuing a short-lived, single-use authorization code exchanged by the frontend via <br>a secure channel for the actual JWT.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R136-R142'>SocialAuthService.php [136-142]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    'nationality.translations',
    'membership.translations'
]);
$userResource = new UserResource($user);
$userResponse = $userResource->toArray(request());
$userResponse['token'] = $token;

```

</details></details></td></tr>
<tr><td><details><summary><strong>Plaintext token storage
</strong></summary><br>

<b>Description:</b> The 'provider_token' is stored in plaintext in the database, which may include sensitive <br>third-party OAuth access tokens; encrypt this column at rest or avoid persisting the <br>access token unless strictly required.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-18fa4299ed3d4495664634798cd52862b55db45d1633ea654820055486bfbdd5R14-R18'>2025_11_12_123927_add_social_login_fields_to_users_table.php [14-18]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
Schema::table('users', function (Blueprint $table) {
    $table->string('provider')->nullable()->after('password');
    $table->string('provider_id')->nullable()->after('provider');
    $table->text('provider_token')->nullable()->after('provider_id');
});
```

</details></details></td></tr>
<tr><td><details><summary><strong>Overprivileged OAuth tokens
</strong></summary><br>

<b>Description:</b> The code returns Socialite tokens from the provider (e.g., '$socialUser->token') and <br>persists them without confirming scope limitations or expiration handling, creating risk <br>if compromised; ensure minimal scopes and store only what is necessary with expiration <br>tracking and revocation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R124-R132'>SocialAuthService.php [124-132]</a></strong><br>

<details open><summary>Referred Code</summary>

```php

if (!$user) {
    $user = $this->createSocialUser($socialUser, $provider);
} else {
    $user = $this->authenticationRepository->update($user->id, [
        'provider_token' => $socialUser->token,
        'last_login_at' => now()
    ]);
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Missing OAuth state check
</strong></summary><br>

<b>Description:</b> The OAuth callback flow omits state parameter verification (only 'stateless()' is used), <br>which weakens CSRF protection for the OAuth authorization code flow; consider enabling <br>state and validating it or justifying stateless usage with alternative CSRF protections.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R51-R66'>SocialAuthService.php [51-66]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function callback($provider)
{
    try {
        $url_frontend = env('url_frontend', 'http://localhost:3000') ;
        if (!in_array($provider, ['google', 'apple'])) {
            $url = $url_frontend . '/login?error=invalid_provider';
            return redirect($url);
        }

        $socialUser = Socialite::driver($provider)->stateless()->user();
        $result = $this->handleSocialUser($socialUser, $provider);

        if ($result['error']) {
            $url = $url_frontend . '/login?error=' . urlencode($result['message']);
            return redirect($url);
        }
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R25-R156'><strong>Missing Audit Logs</strong></a>: Critical authentication actions (social login redirects, callbacks, and token-based <br>logins) are performed without any explicit audit logging of user ID, action, timestamp, or <br>outcome in the new code.<br>
<details open><summary>Referred Code</summary>

```php
public function redirect($provider)
{
    try {
        if (!in_array($provider, ['google', 'apple'])) {
            return [
                'error' => true,
                'message' => __('Authentications::auth.provider_invalid'),
                'data' => []
            ];
        }

        $url = Socialite::driver($provider)->stateless()->redirect()->getTargetUrl();

        return [
            'error' => false,
            'message' => __('Authentications::auth.redirect_success'),
            'data' => ['url' => $url]
        ];
    } catch (Exception $e) {
        return [
            'error' => true,


 ... (clipped 111 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R25-R101'><strong>Generic Catch Blocks</strong></a>: Exceptions in redirect, callback, and token login flows are caught and mapped to generic <br>messages without logging internal context, making production debugging difficult and <br>potentially missing edge cases like missing email.<br>
<details open><summary>Referred Code</summary>

```php
public function redirect($provider)
{
    try {
        if (!in_array($provider, ['google', 'apple'])) {
            return [
                'error' => true,
                'message' => __('Authentications::auth.provider_invalid'),
                'data' => []
            ];
        }

        $url = Socialite::driver($provider)->stateless()->redirect()->getTargetUrl();

        return [
            'error' => false,
            'message' => __('Authentications::auth.redirect_success'),
            'data' => ['url' => $url]
        ];
    } catch (Exception $e) {
        return [
            'error' => true,


 ... (clipped 56 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R76-R181'><strong>Token Handling Risk</strong></a>: The service accepts and processes third-party access tokens and issues JWTs without <br>visible checks for missing email or provider data, and stores <code>provider_token</code> in the <br>database which may be sensitive if not encrypted at rest.<br>
<details open><summary>Referred Code</summary>

```php
public function loginWithToken($requestData)
{
    try {
        $provider = $requestData['provider'];
        $accessToken = $requestData['access_token'];
        if (!in_array($provider, ['google', 'apple'])) {
            return [
                'error' => true,
                'status' => 422,
                'message' => __('Authentications::auth.provider_invalid'),
                'data' => null
            ];
        }
        $socialUser = Socialite::driver($provider)->userFromToken($accessToken);
        $result = $this->handleSocialUser($socialUser, $provider);

        return $result;
    } catch (Exception $e) {
        return [
            'error' => true,
            'status' => 401,


 ... (clipped 85 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-12T11:36:43Z
## PR Code Suggestions ✨

<!-- db380bf -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Avoid passing JWT in URL</summary>

___

**The social login callback method insecurely passes the JWT as a URL query <br>parameter. This should be changed to a more secure method, like an authorization <br>code flow, to prevent token exposure.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R68-R70">Modules/Authentications/app/Http/Services/Site/SocialAuthService.php [68-70]</a>
</summary>



```php
            $token = $result['data']['token'];
            $url = $url_frontend . '/auth/callback?token=' . $token;
            return redirect($url);
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In SocialAuthService.php
public function callback($provider)
{
    try {
        // ... get social user
        $result = $this->handleSocialUser($socialUser, $provider);

        if ($result['error']) {
            // ... handle error
        }

        $token = $result['data']['token']; // JWT
        $url = env('url_frontend') . '/auth/callback?token=' . $token;
        return redirect($url); // JWT is exposed in the URL
    } catch (Exception $e) {
        // ... handle exception
    }
}

```



#### After:
```php
// In SocialAuthService.php
public function callback($provider)
{
    try {
        // ... get social user and find/create local user
        $user = $this->findOrCreateUser($socialUser, $provider);

        // Generate and store a short-lived, single-use authorization code
        $authCode = Str::random(40);
        Cache::put('auth_code:' . $authCode, $user->id, now()->addMinutes(1));

        $url = env('url_frontend') . '/auth/callback?code=' . $authCode;
        return redirect($url); // Redirect with a safe, one-time code
    } catch (Exception $e) {
        // ... handle exception
    }
}

// New method to exchange code for token
public function exchangeCodeForToken($code)
{
    // Frontend calls this endpoint with the code
    // ... validate code and retrieve user ID from cache
    // ... generate JWT for the user
    // return JWT in the response body
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical security vulnerability where a JWT is exposed in a URL, which could lead to account takeover. This is a significant design flaw in the authentication flow.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Security</td>
<td>



<details><summary>Avoid storing plaintext access tokens</summary>

___

**Avoid storing the provider's access token in the database to mitigate a <br>significant security risk, as it is sensitive data that is generally not needed <br>after the initial login.**

[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php [128-131]](https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R128-R131)

```diff
 $user = $this->authenticationRepository->update($user->id, [
-    'provider_token' => $socialUser->token,
     'last_login_at' => now()
 ]);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a significant security risk by storing plaintext access tokens in the database and recommends removing this unnecessary and dangerous practice.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Use config helper instead of env</summary>

___

**Replace the direct use of the <code>env()</code> helper with the <code>config()</code> helper to prevent <br>issues when the application's configuration is cached.**

[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php [54]](https://github.com/mitchdesigns-com/Ecral-be/pull/544/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R54-R54)

```diff
-$url_frontend = env('url_frontend', 'http://localhost:3000') ;
+$url_frontend = config('app.frontend_url', 'http://localhost:3000') ;
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies that using `env()` outside of config files is against Laravel best practices and will cause bugs when configuration is cached in production.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
