# mitchdesigns-com/intellevo-latest #51 — add staging deployment workflow and script

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/intellevo-latest/pull/51
- **اتعمل:** 2025-10-01T11:39:12Z · **آخر تحديث:** 2025-10-01T11:40:42Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-01T11:39:35Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/intellevo-latest/commit/73537651706214ef52dcebced7bd2e1720d3ab11 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Unsafe git trust scope
</strong></summary><br>

<b>Description:</b> The script adds a global Git safe.directory trust for a specific path without quoting the <br>variable, which can broaden trust scope and risks path expansion or injection if the <br>variable is ever influenced; quote the path and prefer local repo config.<br> <strong><a href='https://github.com/mitchdesigns-com/intellevo-latest/pull/51/files#diff-6114183ec3bf734c57f35642a6655f2d95d9d360c5e9a2dc64077de7ad20d3a2R20-R21'>deploy-stg.sh [20-21]</a></strong><br>

<details open><summary>Referred Code</summary>

```shell
git config --global --add safe.directory $REPO_PATH

```

</details></details></td></tr>
<tr><td><details><summary><strong>Unverified code deployment
</strong></summary><br>

<b>Description:</b> Deploy script performs 'git checkout' and 'git pull' over an SSH session without <br>validating commit signatures or pinning to a specific SHA, allowing potential deployment <br>of unverified or unintended code if branch protection is bypassed.<br> <strong><a href='https://github.com/mitchdesigns-com/intellevo-latest/pull/51/files#diff-6114183ec3bf734c57f35642a6655f2d95d9d360c5e9a2dc64077de7ad20d3a2R28-R35'>deploy-stg.sh [28-35]</a></strong><br>

<details open><summary>Referred Code</summary>

```shell
git checkout $BRANCH

# Discard any local changes and pull the latest changes from the branch
echo "Pulling the latest version of the app..."
git fetch origin
# git reset --hard origin/$BRANCH
git pull origin $BRANCH

```

</details></details></td></tr>
<tr><td><details><summary><strong>Remote command execution risk
</strong></summary><br>

<b>Description:</b> SSH action executes a script path from a secret variable and runs a relative script <br>'./.scripts/deploy.sh' which is not present in the repo diff and may be replaceable <br>server-side, enabling command execution if the server path is compromised; pin exact <br>script name and checksum or use rsync-and-run.<br> <strong><a href='https://github.com/mitchdesigns-com/intellevo-latest/pull/51/files#diff-2b3c5de14404210ad128a35df3a34f3bbd74a7b33c8f58315a8f2abdb6e84b31R20-R26'>ci-stg.yaml [20-26]</a></strong><br>

<details open><summary>Referred Code</summary>

```yaml
uses: appleboy/ssh-action@v0.1.7
with:
  host: ${{ secrets.Staging_HOST }}
  username: ${{ secrets.Staging_USERNAME }}
  port: ${{ secrets.Staging_PORT }}
  key: ${{ secrets.Staging_SSH_PRIVATE_KEY }}
  script: cd ${{ secrets.Staging_SSH_PATH }} && ./.scripts/deploy.sh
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
<tr><td>⚪</td><td><details><summary><strong>No custom compliance provided</strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/'>guide</a> to enable custom compliance check.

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

### qodo-code-review[bot] · 2025-10-01T11:40:42Z
## PR Code Suggestions ✨

<!-- 7353765 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Fix incorrect deployment script name</summary>

___

**In the workflow file, rename the deployment script from <code>.scripts/deploy.sh</code> to <br><code>.scripts/deploy-stg.sh</code> to match the actual file added in the PR.**

[.github/workflows/ci-stg.yaml [26]](https://github.com/mitchdesigns-com/intellevo-latest/pull/51/files#diff-2b3c5de14404210ad128a35df3a34f3bbd74a7b33c8f58315a8f2abdb6e84b31R26-R26)

```diff
-script: cd ${{ secrets.Staging_SSH_PATH }} && ./.scripts/deploy.sh
+script: cd ${{ secrets.Staging_SSH_PATH }} && ./.scripts/deploy-stg.sh
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: This suggestion identifies a critical bug where the workflow references a script with the wrong filename, which would cause the entire deployment pipeline to fail.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Improve deployment script robustness</summary>

___

**In the deployment script, replace <code>git pull origin $BRANCH</code> with the commented-out <br><code>git reset --hard origin/$BRANCH</code> to create a more robust deployment process that <br>avoids potential merge conflicts.**

[.scripts/deploy-stg.sh [33-34]](https://github.com/mitchdesigns-com/intellevo-latest/pull/51/files#diff-6114183ec3bf734c57f35642a6655f2d95d9d360c5e9a2dc64077de7ad20d3a2R33-R34)

```diff
-# git reset --hard origin/$BRANCH
-git pull origin $BRANCH
+git reset --hard origin/$BRANCH
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies that using `git pull` can make the deployment script fragile and proposes the more robust `git reset --hard` method, which prevents failures from unexpected local changes on the server.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Workflow deploys unmerged pull requests</summary>

___

**The workflow should not be triggered by <code>pull_request</code> events to the <code>staging</code> <br>branch. To prevent deploying unreviewed code, the trigger should be limited to <br><code>push</code> events, which occur after a merge.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/intellevo-latest/pull/51/files#diff-2b3c5de14404210ad128a35df3a34f3bbd74a7b33c8f58315a8f2abdb6e84b31R3-R9">.github/workflows/ci-stg.yaml [3-9]</a>
</summary>



```yaml
on:
  pull_request:
    branches:
      - staging
  push:
    branches:
      - staging
```
</details>




### Solution Walkthrough:



#### Before:
```yaml
# .github/workflows/ci-stg.yaml
on:
  pull_request:
    branches:
      - staging
  push:
    branches:
      - staging

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Server
        uses: appleboy/ssh-action@v0.1.7
        with:
          script: cd ... && ./.scripts/deploy.sh

```



#### After:
```yaml
# .github/workflows/ci-stg.yaml
on:
  push:
    branches:
      - staging

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Server
        uses: appleboy/ssh-action@v0.1.7
        with:
          script: cd ... && ./.scripts/deploy.sh

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical flaw in the workflow's trigger logic, as deploying on `pull_request` events is risky and unconventional, and the fix is essential for a stable deployment process.


</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
