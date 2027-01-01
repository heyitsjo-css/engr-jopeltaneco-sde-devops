# Performance Report

## Method

Performance is assessed from local production builds and browser resource inspection. No Lighthouse score is claimed.

## Findings

- Local production static-shell measurement after the editorial redesign: DOMContentLoaded approximately 226.7 ms, 13 resource entries, 543,320 transferred bytes.
- Static applications use plain TypeScript/DOM rendering and avoid a shared runtime framework.
- Independent app bundles are small enough for static delivery.
- Next static export uses repository base paths for GitHub Pages.
- Font loading is system/local and does not introduce a third-party font request.
- Animation is CSS-based and disabled under `prefers-reduced-motion`.

## Remaining measurement

Run a browser audit on desktop and mobile profiles and record actual LCP, CLS, INP, bundle size, and request count before publishing formal scores. The current 226.7 ms measurement is a local static-shell observation, not a production Lighthouse score or global uptime metric.
