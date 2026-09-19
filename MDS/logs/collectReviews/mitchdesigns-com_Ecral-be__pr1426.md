# mitchdesigns-com/Ecral-be #1426 — Fix social login redirect URL handling and error code management

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1426
- **اتعمل:** 2026-09-02T12:19:46Z · **آخر تحديث:** 2026-09-03T08:41:04Z
- **الكومنتات:** 1 ملخّص مراجعة، 5 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-09-02T14:55:33Z

## كومنتات على الكود

### `Modules/Authentications/app/Http/Services/Site/SocialAuthService.php`:203 — qodo-code-review[bot] · 2026-09-02T12:21:54Z
```diff
@@ -199,4 +196,10 @@ protected function splitName(string $fullName): array
             'last_name' => 'Account'
         ];
     }
+
+    protected function frontendUrl($state): string
+    {
+        $base = rtrim(config('services.front_end.url'), '/');
+        return is_string($state) && str_starts_with($state, $base) ? $state : $base . '/login';
```
**qodo-code-review[bot]:** <img src="https://img.shields.io/badge/Action_required-634FD1?style=flat-square" height="20px" alt="Action required">

1\. Oauth token open redirect <code>🐞 Bug</code> <code>⛨ Security</code>

<pre>
<b><i>frontendUrl()</i></b> trusts any URL beginning with the configured frontend string, so destinations such
as <b><i>https://ecral-rent.pages.dev.attacker.example</i></b> pass validation. A successful social login then
redirects to that attacker-controlled host with the user&#x27;s JWT in the query string.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
The social callback uses a raw string-prefix test to validate `state`. An attacker can supply a URL whose hostname merely begins with the configured frontend URL and receive the authenticated user's JWT.

## Issue Context
Parse both the configured frontend URL and requested destination, then require an exact allowed scheme, host, and port. Reject userinfo, malformed URLs, and unsupported destinations rather than relying on `str_starts_with`.

## Fix Focus Areas
- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[200-203]
- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[55-68]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1426#discussion_r3914002825</sub>

### `Modules/Authentications/app/Http/Services/Site/SocialAuthService.php`:65 — qodo-code-review[bot] · 2026-09-02T12:21:54Z
```diff
@@ -50,28 +52,23 @@ public function redirect($provider)
 
     public function callback($provider)
     {
+        $frontendUrl = $this->frontendUrl(request('state'));
         try {
-            $url_frontend = config('services.front_end.url');
             if (!in_array($provider, ['google', 'apple'])) {
-                $url = $url_frontend . '/login?error=invalid_provider';
-                return redirect($url);
+                return redirect($frontendUrl . '?error=invalid_provider');
             }
 
             $socialUser = Socialite::driver($provider)->stateless()->user();
             $result = $this->handleSocialUser($socialUser, $provider);
 
             if ($result['error']) {
-                $url = $url_frontend . '/login?error=' . urlencode($result['message']);
-                return redirect($url);
+                return redirect($frontendUrl . '?error=' . $result['code']);
```
**qodo-code-review[bot]:** <img src="https://img.shields.io/badge/Action_required-634FD1?style=flat-square" height="20px" alt="Action required">

2\. Social error codes missing <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
The callback reads <b><i>$result[&#x27;code&#x27;]</i></b>, but neither error return from <b><i>handleSocialUser()</i></b> defines
that key. These failures therefore produce an undefined-key error and fall through to
<b><i>authentication_failed</i></b>, rather than returning the intended specific error code.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
The callback expects every failed `handleSocialUser()` result to contain `code`, but existing-account conflicts and internal social-login failures return only status, message, and data.

## Issue Context
Add stable machine-readable codes to every error result consumed by the callback, or explicitly map each existing result to a callback error code. Ensure the API token-login behavior remains unchanged.

## Fix Focus Areas
- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[64-65]
- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[108-114]
- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[145-152]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1426#discussion_r3914002832</sub>

### `Modules/Authentications/app/Http/Services/Site/SocialAuthService.php`:68 — qodo-code-review[bot] · 2026-09-02T12:21:55Z
```diff
@@ -50,28 +52,23 @@ public function redirect($provider)
 
     public function callback($provider)
     {
+        $frontendUrl = $this->frontendUrl(request('state'));
         try {
-            $url_frontend = config('services.front_end.url');
             if (!in_array($provider, ['google', 'apple'])) {
-                $url = $url_frontend . '/login?error=invalid_provider';
-                return redirect($url);
+                return redirect($frontendUrl . '?error=invalid_provider');
             }
 
             $socialUser = Socialite::driver($provider)->stateless()->user();
             $result = $this->handleSocialUser($socialUser, $provider);
 
             if ($result['error']) {
-                $url = $url_frontend . '/login?error=' . urlencode($result['message']);
-                return redirect($url);
+                return redirect($frontendUrl . '?error=' . $result['code']);
             }
 
-            $token = $result['data']['token'];
-            $url = $url_frontend . '/login?token=' . $token;
-            return redirect($url);
+            return redirect($frontendUrl . '?token=' . $result['data']['token']);
```
**qodo-code-review[bot]:** <img src="https://img.shields.io/badge/Review_recommended-634FD1?style=flat-square" height="20px" alt="Remediation recommended">

3\. Callback query parameters malformed <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
The callback always appends <b><i>?token=</i></b> or <b><i>?error=</i></b> even though an accepted redirect URL may already
contain a query string or fragment. Existing query parameters consequently absorb the authentication
result into their value, while fragments prevent it from being delivered as a query parameter at
all.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
Authentication result parameters are appended using literal string concatenation, which produces invalid semantics for destinations that already contain query parameters or fragments.

## Issue Context
Use URL-aware query construction that preserves existing parameters, percent-encodes new values, and inserts the resulting query before any fragment. Apply the same behavior to success and every error path.

## Fix Focus Areas
- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[58-71]
- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[200-203]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1426#discussion_r3914002838</sub>

### `Modules/Authentications/app/Http/Controllers/Site/SocialAuthController.php`:26 — nadermohamed1998 · 2026-09-02T14:38:41Z
```diff
@@ -11,29 +12,25 @@ class SocialAuthController extends Controller
     public function __construct(protected SocialAuthService $socialAuthService) {}
 
 
-    public function redirect($provider)
+    public function redirect(Request $request, string $provider)
     {
-        $data = $this->socialAuthService->redirect($provider);
+        $data = $this->socialAuthService->redirect($provider, $request);
 
-        if ($data['error']) {
-            return $this->apiResponse(422, $data['message']);
-        }
-
-        return $this->apiResponse(200, $data['message'], $data['data']);
+        return $data['error']
+            ? $this->apiResponse(422, $data['message'])
+            : $this->apiResponse(200, $data['message'], $data['data']);
     }
 
-    public function callback($provider)
+    public function callback(Request $request, string $provider)
     {
-        return $this->socialAuthService->callback($provider);
+        return $this->socialAuthService->callback($provider, $request);
```
**nadermohamed1998:** Sending 2 params while the function only expecting one!

<img width="1184" height="314" alt="Image" src="https://github.com/user-attachments/assets/db010d51-28a9-490b-b978-e8177aee6cce" />
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1426#discussion_r3915285573</sub>

### `Modules/Authentications/app/Http/Services/Site/SocialAuthService.php`:65 — nadermohamed1998 · 2026-09-02T14:42:34Z
```diff
@@ -50,28 +52,23 @@ public function redirect($provider)
 
     public function callback($provider)
     {
+        $frontendUrl = $this->frontendUrl(request('state'));
         try {
-            $url_frontend = config('services.front_end.url');
             if (!in_array($provider, ['google', 'apple'])) {
-                $url = $url_frontend . '/login?error=invalid_provider';
-                return redirect($url);
+                return redirect($frontendUrl . '?error=invalid_provider');
             }
 
             $socialUser = Socialite::driver($provider)->stateless()->user();
             $result = $this->handleSocialUser($socialUser, $provider);
 
             if ($result['error']) {
-                $url = $url_frontend . '/login?error=' . urlencode($result['message']);
-                return redirect($url);
+                return redirect($frontendUrl . '?error=' . $result['code']);
```
**nadermohamed1998:** High risk for undefined key here "if handleSocialUser didn't return a code key"
This will lead into crashing the API and return authentication_failed error always
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1426#discussion_r3915325538</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-09-02T12:20:37Z
<h3>PR Summary by Qodo</h3>

Fix social login redirect destinations and callback error codes

<code>🐞 Bug fix</code> <code>🕐 20-40 Minutes</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<details>
<summary>AI Description</summary>

<dl>
<dd>
<br/>

><pre>
>• Preserve requested frontend destinations across social OAuth redirects using provider state.
>• Validate callback destinations against the configured frontend URL with a login fallback.
>• Replace localized callback errors with machine-readable error-code query parameters.
></pre>

</dd>
</dl>

</details>

<details>
<summary>Diagram</summary>

<dl>
<dd>

<br/>

```mermaid
sequenceDiagram
    actor U as User
    participant F as Frontend
    participant C as Auth Controller
    participant S as Social Auth
    participant O as OAuth Provider
    U->>F: Start login
    F->>C: Send redirect URL
    C->>S: Build OAuth redirect
    S->>O: Include URL in state
    O-->>C: Callback with state
    C->>S: Process callback
    S-->>F: Redirect with token or error
```

</dd>
</dl>

</details>




<details>
<summary>High-Level Assessment</summary>

<dl>
<dd>

<br/>

>The following are alternative approaches to this PR:

<details>
<summary><b>1. Signed state payload</b></summary>

<dl>
<dd>

- ➕ Prevents clients from tampering with callback destinations
- ➕ Can preserve redirect metadata without server-side storage
- ➕ Separates validated application data from raw URLs
- ➖ Requires payload signing, verification, and expiry handling
- ➖ Adds state encoding and key-management complexity

</dd>
</dl>

</details>

<details>
<summary><b>2. Server-side OAuth state store</b></summary>

<dl>
<dd>

- ➕ Keeps redirect destinations out of provider-visible state
- ➕ Supports one-time nonces and stronger CSRF protection
- ➕ Allows exact destination allowlisting
- ➖ Requires session, cache, or database persistence
- ➖ Adds cleanup and multi-instance coordination concerns

</dd>
</dl>

</details>

>**Recommendation:** Prefer a signed, expiring state payload containing a relative frontend path and a CSRF nonce. The current prefix check is simple, but raw prefix matching can accept deceptive hosts such as a configured hostname followed by an attacker-controlled suffix, and OAuth state should retain its CSRF-protection role. At minimum, parse the URL and require exact scheme and host matching before redirecting.

</dd>
</dl>

</details>

<details>
<summary> Files changed (2) <code> +26 / -26 </code> </summary>

<dl>
<dd>

<br/>

<details>
<summary>Bug fix (2) <code> +26 / -26 </code></summary>

<dl>
<dd>

<details>
<summary>SocialAuthController.php<code>Forward HTTP requests through social authentication endpoints</code> <code>+12/-15</code></summary>

<br/>

>Forward HTTP requests through social authentication endpoints
>
><pre>
>• Adds typed request parameters to redirect and callback actions and forwards them to the social authentication service. It also condenses success and error API response selection while preserving existing status behavior.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/1426/files#diff-e96d8277ff4e0ec66a98a67ed41e7be6a15040d7a32586f2bd7bd62966fcebef'>Modules/Authentications/app/Http/Controllers/Site/SocialAuthController.php</a>

</details>

<details>
<summary>SocialAuthService.php<code>Preserve and validate frontend callback destinations</code> <code>+14/-11</code></summary>

<br/>

>Preserve and validate frontend callback destinations
>
><pre>
>• Stores the requested frontend redirect URL in OAuth state and resolves it during the callback, falling back to the configured login page when it is not accepted. Callback redirects now expose error codes rather than localized messages and consistently target the resolved frontend URL.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/1426/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783'>Modules/Authentications/app/Http/Services/Site/SocialAuthService.php</a>

</details>

</dd>
</dl>

</details>

</dd>
</dl>

</details>

### qodo-code-review[bot] · 2026-09-02T12:21:53Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (3)</code>  <code>📘 Rule violations (0)</code>  <code>📜 Skill insights (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://img.shields.io/badge/Action_required-634FD1?style=flat-square" height="20px" alt="Action required">

<details>
<summary>  1.  OAuth token open redirect <code>🐞 Bug</code> <code>⛨ Security</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
><b><i>frontendUrl()</i></b> trusts any URL beginning with the configured frontend string, so destinations such
>as <b><i>https://ecral-rent.pages.dev.attacker.example</i></b> pass validation. A successful social login then
>redirects to that attacker-controlled host with the user&#x27;s JWT in the query string.
></pre>
></details>

> <details>
><summary>Code</summary>
><br/>
>
><code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[R202-203]](https://github.com/mitchdesigns-com/Ecral-be/pull/1426/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R202-R203)</code>
>
>```diff
>+        $base = rtrim(config('services.front_end.url'), '/');
>+        return is_string($state) && str_starts_with($state, $base) ? $state : $base . '/login';
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The configured base defaults to <b><i>https://ecral-rent.pages.dev/</i></b>, while <b><i>frontendUrl()</i></b> removes its
>trailing slash and performs only a prefix comparison. Accepted state is returned unchanged and
>receives the generated JWT before being passed directly to <b><i>redirect()</i></b>.
></pre>
>
> <code>[config/services.php[47-49]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/config/services.php/#L47-L49)</code>
> <code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[200-203]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/Modules/Authentications/app/Http/Services/Site/SocialAuthService.php/#L200-L203)</code>
> <code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[55-68]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/Modules/Authentications/app/Http/Services/Site/SocialAuthService.php/#L55-L68)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The social callback uses a raw string-prefix test to validate `state`. An attacker can supply a URL whose hostname merely begins with the configured frontend URL and receive the authenticated user's JWT.
>
>## Issue Context
>Parse both the configured frontend URL and requested destination, then require an exact allowed scheme, host, and port. Reject userinfo, malformed URLs, and unsupported destinations rather than relying on `str_starts_with`.
>
>## Fix Focus Areas
>- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[200-203]
>- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[55-68]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  Social error codes missing <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The callback reads <b><i>$result[&#x27;code&#x27;]</i></b>, but neither error return from <b><i>handleSocialUser()</i></b> defines
>that key. These failures therefore produce an undefined-key error and fall through to
><b><i>authentication_failed</i></b>, rather than returning the intended specific error code.
></pre>
></details>

> <details>
><summary>Code</summary>
><br/>
>
><code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[R64-65]](https://github.com/mitchdesigns-com/Ecral-be/pull/1426/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R64-R65)</code>
>
>```diff
>             if ($result['error']) {
>-                $url = $url_frontend . '/login?error=' . urlencode($result['message']);
>-                return redirect($url);
>+                return redirect($frontendUrl . '?error=' . $result['code']);
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The newly changed callback accesses <b><i>code</i></b>, while both possible error structures returned by
><b><i>handleSocialUser()</i></b> omit that field. The callback&#x27;s surrounding catch converts the resulting
>failure into the generic <b><i>authentication_failed</i></b> redirect.
></pre>
>
> <code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[64-71]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/Modules/Authentications/app/Http/Services/Site/SocialAuthService.php/#L64-L71)</code>
> <code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[108-114]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/Modules/Authentications/app/Http/Services/Site/SocialAuthService.php/#L108-L114)</code>
> <code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[145-152]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/Modules/Authentications/app/Http/Services/Site/SocialAuthService.php/#L145-L152)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The callback expects every failed `handleSocialUser()` result to contain `code`, but existing-account conflicts and internal social-login failures return only status, message, and data.
>
>## Issue Context
>Add stable machine-readable codes to every error result consumed by the callback, or explicitly map each existing result to a callback error code. Ensure the API token-login behavior remains unchanged.
>
>## Fix Focus Areas
>- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[64-65]
>- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[108-114]
>- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[145-152]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://img.shields.io/badge/Review_recommended-634FD1?style=flat-square" height="20px" alt="Remediation recommended">

<details>
<summary>  3.  Callback query parameters malformed <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The callback always appends <b><i>?token=</i></b> or <b><i>?error=</i></b> even though an accepted redirect URL may already
>contain a query string or fragment. Existing query parameters consequently absorb the authentication
>result into their value, while fragments prevent it from being delivered as a query parameter at
>all.
></pre>
></details>

> <details>
><summary>Code</summary>
><br/>
>
><code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[68]](https://github.com/mitchdesigns-com/Ecral-be/pull/1426/files#diff-1fd9729852f0835543629d4c24097015b6eea5ae6526dc926b0a51c2f52d4783R68-R68)</code>
>
>```diff
>+            return redirect($frontendUrl . '?token=' . $result['data']['token']);
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
><b><i>frontendUrl()</i></b> returns an accepted state unchanged, including any existing query or fragment, while
>all callback branches concatenate a new literal <b><i>?</i></b>. For example, <b><i>/login?next=/home</i></b> becomes
><b><i>/login?next=/home?token=...</i></b>, so no separate <b><i>token</i></b> parameter exists.
></pre>
>
> <code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[58-71]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/Modules/Authentications/app/Http/Services/Site/SocialAuthService.php/#L58-L71)</code>
> <code>[Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[200-203]](https://github.com/mitchdesigns-com/Ecral-be/blob/d8b74ec04003539dfd37010fd563cee827f18c02/Modules/Authentications/app/Http/Services/Site/SocialAuthService.php/#L200-L203)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Authentication result parameters are appended using literal string concatenation, which produces invalid semantics for destinations that already contain query parameters or fragments.
>
>## Issue Context
>Use URL-aware query construction that preserves existing parameters, percent-encodes new values, and inserts the resulting query before any fragment. Apply the same behavior to success and every error path.
>
>## Fix Focus Areas
>- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[58-71]
>- Modules/Authentications/app/Http/Services/Site/SocialAuthService.php[200-203]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>



<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- qodo-context:start -->
<details><summary><strong>Context sources</strong></summary>

<div>Review mode: <code>⚖️ Balanced</code></div>
<!-- qodo-context:end -->
</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">



<!-- qodo-daily-tip:start -->

<details>
<summary><strong>Tip of the day</strong></summary>

<br/>

<pre>💡 Did you know, you can turn on the rule miner and Qodo learns your standards from review history</pre>

<a href="https://docs.qodo.ai/tips-and-tricks">More tips ↗</a> | <a href="https://app.qodo.ai/configurations?tab=display-preferences">Customize Qodo ↗</a> | <a href="https://docs.qodo.ai">Qodo docs ↗</a>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<!-- qodo-daily-tip:end -->


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/d8b74ec04003539dfd37010fd563cee827f18c02 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-09-02T14:26:01Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)
