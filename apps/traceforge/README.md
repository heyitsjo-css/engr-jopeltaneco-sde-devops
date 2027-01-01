# TRACEFORGE

Independent observability workbench.

## Run

```bash
npm install
npm run dev --workspace @portfolio/traceforge
```

## Verify

```bash
npm run test --workspace @portfolio/traceforge
npm run build --workspace @portfolio/traceforge
```

TRACEFORGE uses demonstration data by default. JSON import is supported for datasets containing `metrics`, `traces`, and `logs` arrays. No production telemetry backend is assumed.
