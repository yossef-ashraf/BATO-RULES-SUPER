# Backend development checklist

- [ ] Ticket restated; file list agreed
- [ ] Existing service/repo/job/API reused or permission asked to create
- [ ] Validation at the HTTP/command boundary
- [ ] Authn/authz on every privileged path
- [ ] Transactions at the persistence boundary
- [ ] Jobs/retries are idempotent
- [ ] Errors mapped to stable API/error shapes
- [ ] No secrets in logs; correlation id present
- [ ] No comments unless the repo allows them
- [ ] Out-of-scope bugs flagged, not fixed
