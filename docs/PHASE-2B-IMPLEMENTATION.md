# Phase 2B Implementation

## Independent products

### PIPELINE CONTROL

- Public GitHub Actions repository connection.
- Workflow runs, jobs, steps, branches, commit SHAs, timestamps, conclusion, failure state, and run links.
- Interactive 12-stage release pipeline.
- Release/tag history.
- Explicit demonstration, live, not-connected, unknown, and unavailable data states.
- No frontend tokens or credentials.

### POLYGLOT LAB

- Browser-executed sorting, binary search, graph traversal, and hash-table visualization.
- Systems concepts labeled as simulations.
- Language comparison with execution method and source links.
- Blood research status verified against `jkindrix/blood`: pre-release research compiler, not production-ready or browser-executable.
- No public arbitrary code execution server.

## Deployment

Both applications build independently with Vite and have Netlify static-hosting configuration. GitHub Pages subpaths are the current public deployment target. Independent CI workflows run tests and builds when application files change.

## Remaining limitations

- PIPELINE CONTROL live data depends on public GitHub API availability and unauthenticated rate limits.
- Container/SBOM/security stages are an interactive operating model; only public GitHub execution data is live.
- POLYGLOT LAB executes only bounded browser algorithms. Other language runtimes are source/code walkthroughs or unsupported.
