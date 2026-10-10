# Writing Good Tests

Use when writing or reviewing tests.

- Test observable behavior, not private implementation details.
- Name the scenario, input, and expected outcome.
- Cover happy path, empty input, boundaries, invalid input, authorization, retries, and failure recovery when relevant.
- Keep each test deterministic and isolated.
- For a bug fix, first add a regression test that fails for the old behavior.
- Avoid snapshots as the only assertion for business-critical behavior.
