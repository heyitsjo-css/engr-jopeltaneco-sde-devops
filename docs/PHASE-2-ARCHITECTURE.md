# Phase 2 Architecture

## System boundary

The Next.js portfolio remains the identity and product launcher. TRACEFORGE and VULNSCOPE are independent browser applications with separate entry points, source, builds, tests, documentation, and deployment artifacts.

```text
portfolio (Next.js static shell)
├── links to independent applications
├── shared visual direction only
└── no runtime dependency on application state

apps/traceforge
├── browser-only telemetry workbench
├── typed telemetry adapter boundary
├── importable demonstration datasets
└── independent Vite build and Vitest suite

apps/vulnscope
├── browser-only SBOM and vulnerability analysis
├── CycloneDX/SPDX import boundary
├── deterministic demonstration findings
└── independent Vite build and Vitest suite
```

## Data provenance

- Demonstration data is synthetic and explicitly labeled.
- Imported data is never presented as live.
- Connected live data is unavailable until an explicit adapter/backend is configured.
- The browser applications do not execute arbitrary uploaded code or retain uploaded files.

## Deployment

Each application builds to its own `dist` directory and can be deployed independently to static hosting. GitHub Pages subpaths are an initial cost-conscious target. A future backend is not assumed.

## Explicit non-goals

- No arbitrary code execution server.
- No production telemetry claim.
- No live OSV scanner claim.
- No cross-application shared runtime package.
