# Performance Assessment

## Method

Live GitHub Pages Lighthouse 13 runs using headless Chromium for performance and accessibility categories.

## Measurements

| Experience | Performance | Accessibility | LCP ms | CLS | Requests | Transfer bytes |
|---|---:|---:|---:|---:|---:|---:|
| Portfolio | 0.84 | 1.00 | 1,148 | 0 | 18 | 166,886 |
| Architecture Studio | 0.90 | 0.96 | 1,181 | 0 | 19 | 166,505 |
| Engineering Process | 0.90 | 1.00 | 907 | 0 | 18 | 164,934 |
| TRACEFORGE | 0.90 | 0.98 | 1,326 | 0 | 3 | 7,739 |
| VULNSCOPE | 0.90 | 1.00 | 1,349 | 0 | 3 | 6,894 |
| PIPELINE CONTROL | 0.90 | 1.00 | 1,272 | 0 | 3 | 8,031 |
| POLYGLOT LAB | 0.90 | 1.00 | 1,325 | 0 | 3 | 7,865 |

## Bottlenecks

- The portfolio shell reports approximately 27 KiB of unused JavaScript.
- The independent applications are small static bundles and have low transfer weight.
- No measured CLS was reported.
- INP was not available from the laboratory run.

## Improvements

- Static export and independent app boundaries keep application bundles small.
- System CSS is self-hosted; no third-party font request is required.
- Independent applications do not load the Next.js shell runtime.
- Animation remains CSS-based and respects reduced motion.

These are laboratory measurements on a public static deployment, not field telemetry or an uptime guarantee.
