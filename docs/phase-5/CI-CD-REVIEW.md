# CI/CD and Supply-Chain Review

## Implemented controls

- Least-privilege top-level CI permissions.
- Read-only build permissions.
- Pages/OIDC permissions limited to the deploy job.
- `npm ci` lockfile installation.
- `npm audit --audit-level=high`.
- Unit, build, browser, and independent application checks.
- CycloneDX SBOM generation.
- CodeQL JavaScript/TypeScript workflow.
- Node 22 pinning in independent workflows.
- Explicit OSV service tests.

## Remaining controls

- Pin third-party actions to reviewed immutable commit SHAs.
- Add Gitleaks or equivalent secret scanning.
- Add OSV-Scanner/SCA gate when a supported CI action or CLI is approved.
- Add build provenance attestation and artifact digest verification.
- Add deployment environment protection and rollback verification.

Major-tag action references remain a residual supply-chain risk and must be pinned before production hardening is considered complete.
