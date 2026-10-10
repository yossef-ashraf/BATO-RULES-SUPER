# Mcp Best Practices

Use this reference when designing or reviewing an MCP server.

## Required controls

- Define a narrow tool contract with typed inputs and bounded outputs.
- Validate all inputs and cap size, time, recursion, and pagination.
- Keep credentials in a secret store; never place secrets in prompts or logs.
- Apply least privilege and explicit authorization for destructive actions.
- Return structured errors that do not leak tokens, paths, stack traces, or private data.
- Add happy-path, invalid-input, timeout, retry, and permission tests.
- Document idempotency and side effects.

Compatibility reference generated because the original reference was absent from the supplied archive.
