# VULNSCOPE OSV Integration

## Implemented

- Local isolated Node service.
- OSV.dev querybatch integration.
- CycloneDX/SPDX purl preservation.
- Component count and 5 MB request limits.
- Timeout handling.
- Explicit live/demo/not-run/failed states.
- Advisory detail retrieval.
- Fixed-version, reference, and provenance output.
- Docker and compose deployment configuration.

## Local verification

The service was started locally and queried with `pkg:npm/qs@6.11.0`. OSV.dev returned real advisory records, including fixed-version information.

## Deployment status

NOT CONFIGURED for public deployment. GitHub Pages cannot host this backend. The exact remaining deployment requirements are a TLS-capable host, approved CORS origin, service URL, health check, timeout/rate-limit policy, and process monitoring.
