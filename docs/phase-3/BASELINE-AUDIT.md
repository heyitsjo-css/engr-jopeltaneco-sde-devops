# Phase 3 Baseline Audit

Date: 2027-01-01

## Repository

- Branch: `main`
- Working tree was clean before Phase 3 changes.
- Root: Next.js 16 App Router, React 19, TypeScript strict mode, Tailwind CSS 4.
- Independent applications: TRACEFORGE, VULNSCOPE, PIPELINE CONTROL, POLYGLOT LAB.
- Build artifacts: Next static export to `out`; independent Vite apps build to each application's `dist`.
- Deployment: GitHub Pages for the portfolio and static app subpaths.

## Feature status

| Feature | Classification | Evidence |
|---|---|---|
| Portfolio build/lint/typecheck | VERIFIED WORKING | Local commands and GitHub Actions |
| Portfolio static Pages deployment | IMPLEMENTED BUT UNVERIFIED | Base-path asset issue found during browser audit |
| Portfolio application links | IMPLEMENTED BUT UNVERIFIED | Relative links present; live browser verification pending |
| TRACEFORGE metrics, traces, logs, health | IMPLEMENTED BUT UNVERIFIED | Domain tests pass; browser interaction pending |
| TRACEFORGE JSON import | IMPLEMENTED BUT UNVERIFIED | Browser import error path pending |
| VULNSCOPE SBOM parsing | VERIFIED WORKING | 5 domain tests |
| VULNSCOPE live OSV scanning | NOT IMPLEMENTED | Requires isolated backend; explicitly labeled |
| PIPELINE CONTROL public GitHub API | IMPLEMENTED BUT UNVERIFIED | API adapter tests pass; live rate-limit behavior pending |
| PIPELINE CONTROL stages/releases | VERIFIED WORKING | Demo rendering and domain tests |
| POLYGLOT LAB browser algorithms | VERIFIED WORKING | 5 domain tests |
| Blood browser execution | NOT IMPLEMENTED | Official repository identifies pre-release research compiler; correctly labeled code walkthrough |
| Independent CI workflows | VERIFIED WORKING | Workflow files and prior run history |
| Security headers | PARTIALLY IMPLEMENTED | Static Pages cannot configure arbitrary response headers |
| Browser E2E coverage | NOT IMPLEMENTED | Playwright not yet configured |
| Performance/accessibility measurement | NOT IMPLEMENTED | No formal Lighthouse or automated accessibility report |

## Highest-priority findings

1. Next.js assets were resolving to the GitHub Pages domain root, causing 404s. Fixed with repository `basePath` and `assetPrefix`; live verification is required after deployment.
2. Imported/untrusted strings were rendered through `innerHTML` in several applications. Escaping and external URL validation were added.
3. File imports lacked size limits. Five-megabyte limits were added to TRACEFORGE and VULNSCOPE.
4. Browser E2E, accessibility, and performance baselines are absent.
5. Static hosting cannot provide custom security response headers or backend isolation. Security controls must be implemented in application code and documented.
