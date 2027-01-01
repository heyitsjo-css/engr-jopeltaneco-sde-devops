# ADR-0003: Hosting and security headers

## Context

GitHub Pages is cost-conscious and suitable for static applications. It does not permit arbitrary HTTP response-header configuration.

## Decision

Keep GitHub Pages for static portfolio/application artifacts during the current phase. Accept residual header limitations and document them. Do not claim CSP or security headers are complete through HTML metadata alone.

For a backend or full header policy, use a host supporting response-header configuration and an approved custom domain. Cloudflare Pages or an equivalent static platform is the preferred evaluation target.

## Consequences

- Static applications remain free and independently deployable.
- Backend OSV scanning requires separate infrastructure.
- Full CSP, frame-ancestors, referrer, permissions, COOP/COEP, and other headers require a host change or proxy.
- No paid migration is authorized.
