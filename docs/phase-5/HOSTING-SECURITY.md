# Hosting Security Evaluation

## GitHub Pages

- Free static hosting.
- Custom domain and HTTPS support.
- Repository subpath deployment.
- No arbitrary response-header configuration.
- No backend, persistent database, or long-running process.
- Suitable for the portfolio and static applications.

## Cloudflare Pages

- Static hosting with custom domains and HTTPS.
- Response-header configuration through platform configuration.
- Preview deployments and routing controls.
- Suitable for full static security-header policy.
- Migration requires DNS, build, route, and rollback validation.

## Backend deployment

The OSV adapter requires a separate TLS-capable host or serverless platform. It must not be exposed from GitHub Pages. Recommended controls: approved CORS origin, request limits, timeout, rate limiting, health checks, structured logs, container image scanning, and rollback.

## Recommendation

Keep GitHub Pages for the current static artifacts. Evaluate Cloudflare Pages or an equivalent header-capable static host before a security-header migration. Deploy the OSV adapter separately only with explicit infrastructure approval.
