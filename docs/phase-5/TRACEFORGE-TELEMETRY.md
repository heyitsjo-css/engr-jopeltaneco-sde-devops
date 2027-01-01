# TRACEFORGE Telemetry Readiness

## Boundaries

- Instrumentation: application emits metrics/traces/logs.
- Collection: OpenTelemetry Collector receives and enriches.
- Export: OTLP export to a telemetry backend.
- Storage: backend retains indexed telemetry.
- Query: application/backend API performs bounded queries.
- Visualization: TRACEFORGE renders provenance-labelled results.

## Current status

Demonstration and imported telemetry are implemented. Connected live telemetry is not configured.

## Required live integration

1. Deploy an OpenTelemetry Collector.
2. Export to an approved backend.
3. Expose a read-only, bounded query API.
4. Authenticate server-side.
5. Attach source, period, scope, units, and collection timestamp.
6. Implement timeout, partial-data, unavailable, and stale-data states.
