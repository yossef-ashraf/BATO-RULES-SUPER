# mitchdesigns-com/slae-scure-egp #73 — feat: add CI/CD workflow for automated deployment to SaleSucre server

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/slae-scure-egp/pull/73
- **اتعمل:** 2025-09-02T09:15:43Z · **آخر تحديث:** 2025-09-02T12:19:13Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 3 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-02T09:16:08Z
## CI Feedback 🧐

A test triggered by this PR failed. Here is an AI-generated analysis of the failure:

<table><tr><td>

**Action:** deploy</td></tr>
<tr><td>

**Failed stage:** [Deploy to Server](https://github.com/mitchdesigns-com/SaleSucre-BE/actions/runs/17398964530/job/49387406791) [❌]

</td></tr>
<tr><td>

**Failure summary:**

The provided log snippet is too minimal and does not include any error messages, failed steps, or <br>stack traces. It only shows the start of the runner provisioning (<code>Runner Image Provisioner</code> and <br><code>Hosted Compute Agent</code>). Without additional logs from subsequent steps, the specific cause of the <br>action failure cannot be determined.<br>

</td></tr>
<tr><td>

<details><summary>Relevant error logs:</summary>


```yaml
1:  ##[group]Runner Image Provisioner
2:  Hosted Compute Agent

```
</details></td></tr></table>

### qodo-code-review[bot] · 2025-09-02T09:16:08Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>Security concerns</strong><br><br>

<strong>Deployment safety:</strong><br> The workflow runs over SSH using secrets, which is good, but deploying on pull_request can expose secrets to untrusted fork PRs if not properly restricted (GitHub does not pass secrets to fork PRs by default, but confirm repository settings). Also, consider limiting SSH key scope and IP, and ensure the deploy script uses quoted variables to prevent word splitting. No hardcoded secrets are present.</td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/SaleSucre-BE/pull/73/files#diff-b50330656eb5126c97e2a547717a41b19e019f0ad4b656d9db5422a7b4bcefb0R3-R20'><strong>Robustness</strong></a>

The deploy script assumes git and permissions are present and does not handle failures like missing repo, dirty working tree, or diverged branch; consider adding checks, quoting variables, and using non-global git config.
</summary>

```shell
set -e
REPO_PATH="/var/www/html/sale_sucre/Modules/SaleSucre"
BRANCH="master"        

echo "Trust directory..."
git config --global --add safe.directory $REPO_PATH

echo "Deployment started..."
cd $REPO_PATH

echo "Checking out branch: $BRANCH"
git checkout $BRANCH

echo "Pulling the latest version of the app..."
git fetch origin
git pull origin $BRANCH

echo "Deployment finished successfully!"
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/SaleSucre-BE/pull/73/files#diff-ec91076f3fe267a366f63f330a7e59eb0cd046ae376b51ad3d525d266b38b2c2R3-R10'><strong>Trigger Scope</strong></a>

The workflow deploys on pull_request to master which may attempt deployment from forks or before merge; verify that deployments only run on trusted contexts or limit to push and manual dispatch.
</summary>

```yaml
on:
  pull_request:
    branches:
      - master
  push:
    branches:
      - master

```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/SaleSucre-BE/pull/73/files#diff-ec91076f3fe267a366f63f330a7e59eb0cd046ae376b51ad3d525d266b38b2c2R16-R25'><strong>Action Version Pinning</strong></a>

Actions are not pinned to a specific commit SHA (uses v3 and v0.1.7); pin to a commit to avoid supply-chain risks and unexpected changes.
</summary>

```yaml
- name: Checkout code
  uses: actions/checkout@v3

- name: Deploy to Server
  uses: appleboy/ssh-action@v0.1.7
  with:
    host: ${{ secrets.SSH_HOST_SALE_SUCRE_LIVE_SERVER }}
    username: ${{ secrets.SSH_USERNAME_SALE_SUCRE_LIVE_SERVER }}
    port: ${{ secrets.SSH_PORT_SALE_SUCRE_LIVE_SERVER }}
    key: ${{ secrets.SSH_PRIVATE_KEY_SALE_SUCRE_LIVE_SERVER }}
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-02T09:17:51Z
## PR Code Suggestions ✨

<!-- 5ee8935 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Restrict deployments to master pushes</summary>

___

**Prevent deployments from running on pull_request events to avoid deploying <br>unmerged or untrusted code. Add a job-level condition so the deploy job only <br>runs on direct pushes to the master branch.**

[.github/workflows/ci-live.yaml [11-13]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/73/files#diff-ec91076f3fe267a366f63f330a7e59eb0cd046ae376b51ad3d525d266b38b2c2R11-R13)

```diff
 jobs:
   deploy:
+    if: github.event_name == 'push' && github.ref == 'refs/heads/master'
     runs-on: ubuntu-latest
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: This is a critical fix, as the current workflow would deploy to a live server on every pull request, which is a major security and stability risk.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Restrict production deployment triggers</summary>

___

**The workflow deploys on pull_request events, causing live redeployments for <br>every PR and exposing production deployment to unmerged changes; even though the <br>server script pulls master, this still churns production unnecessarily. Limit <br>deployments to pushes/tags on a protected branch (or releases) and gate them <br>behind a GitHub Environment with required reviewers and environment-scoped <br>secrets.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/SaleSucre-BE/pull/73/files#diff-ec91076f3fe267a366f63f330a7e59eb0cd046ae376b51ad3d525d266b38b2c2R3-R9">.github/workflows/ci-live.yaml [3-9]</a>
</summary>



```yaml
on:
  pull_request:
    branches:
      - master
  push:
    branches:
      - master
```
</details>




### Solution Walkthrough:



#### Before:
```yaml
# .github/workflows/ci-live.yaml
on:
  pull_request:
    branches:
      - master
  push:
    branches:
      - master

jobs:
  deploy:
    steps:
      - name: Deploy to Server
        uses: appleboy/ssh-action@v0.1.7
        with:
          # ... ssh details
          script: |
            cd /path/to/repo && ./.scripts/deploy-live.sh

```



#### After:
```yaml
# .github/workflows/ci-live.yaml
on:
  push:
    branches:
      - master

jobs:
  deploy:
    environment: production # Optional, but recommended
    steps:
      - name: Deploy to Server
        uses: appleboy/ssh-action@v0.1.7
        with:
          # ... ssh details using environment secrets
          script: |
            cd /path/to/repo && ./.scripts/deploy-live.sh

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical flaw in the deployment strategy; triggering a production deployment on every `pull_request` event is a poor practice that should be restricted to merges on a protected branch.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Security</td>
<td>



<details><summary>Verify SSH host fingerprint</summary>

___

**Enforce server identity verification to prevent man-in-the-middle attacks. <br>Provide the host's SSH fingerprint to the action so the connection is verified <br>against a known value.**

[.github/workflows/ci-live.yaml [19-28]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/73/files#diff-ec91076f3fe267a366f63f330a7e59eb0cd046ae376b51ad3d525d266b38b2c2R19-R28)

```diff
 - name: Deploy to Server
   uses: appleboy/ssh-action@v0.1.7
   with:
     host: ${{ secrets.SSH_HOST_SALE_SUCRE_LIVE_SERVER }}
     username: ${{ secrets.SSH_USERNAME_SALE_SUCRE_LIVE_SERVER }}
     port: ${{ secrets.SSH_PORT_SALE_SUCRE_LIVE_SERVER }}
     key: ${{ secrets.SSH_PRIVATE_KEY_SALE_SUCRE_LIVE_SERVER }}
+    host_fingerprint: ${{ secrets.SSH_HOST_FINGERPRINT_SALE_SUCRE_LIVE_SERVER }}
     script: |
       echo "Deploying to SaleSucre server"
       cd ${{ secrets.SSH_PATH_SALE_SUCRE_LIVE_SERVER }} && ./.scripts/deploy-live.sh
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion hardens the deployment process against man-in-the-middle (MITM) attacks by verifying the server's identity, which is a crucial security best practice.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Use hard reset and clean</summary>

___

**Make the update step deterministic and resilient by hard-resetting to the remote <br>branch and cleaning untracked files. Also add strict bash flags and quote <br>variables to prevent subtle failures.**

[.scripts/deploy-live.sh [3-18]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/73/files#diff-b50330656eb5126c97e2a547717a41b19e019f0ad4b656d9db5422a7b4bcefb0R3-R18)

```diff
-set -e
+set -euo pipefail
 REPO_PATH="/var/www/html/sale_sucre/Modules/SaleSucre"
-BRANCH="master"        
+BRANCH="master"
 
 echo "Trust directory..."
-git config --global --add safe.directory $REPO_PATH
+git config --global --add safe.directory "$REPO_PATH"
 
 echo "Deployment started..."
-cd $REPO_PATH
+cd "$REPO_PATH"
 
 echo "Checking out branch: $BRANCH"
-git checkout $BRANCH
+git fetch --prune origin
+git checkout "$BRANCH"
+git reset --hard "origin/$BRANCH"
+git clean -fd
 
-echo "Pulling the latest version of the app..."
-git fetch origin
-git pull origin $BRANCH
-
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion significantly improves the deployment script's reliability by using `git reset --hard` and `git clean`, ensuring a clean and deterministic state on the server and preventing failures from local changes.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
