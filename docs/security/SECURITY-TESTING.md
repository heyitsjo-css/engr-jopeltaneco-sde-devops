# Security Testing

## Automated

- `npm audit`
- ESLint
- TypeScript
- Unit tests for parser and data-boundary behavior

## Required manual/browser tests

- Import HTML/script payload in telemetry and SBOM fields.
- Import oversized files.
- Import malformed JSON.
- Exercise unsupported SBOM formats.
- Trigger GitHub API failure/rate-limit states.
- Verify external links cannot use non-HTTP(S) schemes.
- Verify Polyglot Lab invalid input and large input behavior.

## Current status

Security-focused tests are partially implemented. Import and output-boundary hardening is implemented, while automated DOM XSS and browser-level security tests remain planned.
