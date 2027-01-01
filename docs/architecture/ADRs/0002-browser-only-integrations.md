# ADR-0002: Browser-only integrations

## Context

GitHub Pages cannot run long-lived backend services or isolated scanners.

## Decision

Use public GitHub API calls directly in Pipeline Control and browser-only parsing in TRACEFORGE/VULNSCOPE. Clearly distinguish live, demo, unavailable, and not-configured states.

## Consequences

No credentials are embedded. Rate limits and client-side processing limits apply. Live OSV scanning remains explicitly not configured.
