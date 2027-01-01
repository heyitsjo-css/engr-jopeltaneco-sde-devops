# Threat Model

## Assets

- Public portfolio and application integrity.
- User-submitted import data.
- GitHub API availability.
- Browser session stability.
- Developer credibility and provenance.

## Trust boundaries

1. Browser to static hosting.
2. Browser to public GitHub API.
3. Imported JSON/SBOM to application parser.
4. Imported package names, log fields, URLs, and trace identifiers to DOM rendering.
5. Browser algorithm input to local execution.

## Primary threats

- Stored/reflected XSS through imported fields.
- Oversized browser parsing causing denial of service.
- Unbounded algorithm input.
- GitHub API abuse/rate limiting.
- Misrepresentation of demonstration data as live.
- Unsafe external URLs.

## Mitigations

- HTML escaping at rendering boundaries.
- HTTP(S)-only external URL validation.
- Five-megabyte import limits.
- Explicit data-state labels.
- Bounded browser algorithms and input validation.
- No backend secrets or arbitrary code execution.
