# Standard Project Scanner Exclusions

Always exclude these patterns from architectural tree mapping:
- `node_modules/`, `vendor/`, `.git/`, `.next/`, `dist/`, `build/`, `out/`, `coverage/`
- Lockfiles: `package-lock.json`, `pnpm-lock.yaml`, `composer.lock`
- Cache directories: `.turbo/`, `.cache/`, `tmp/`
