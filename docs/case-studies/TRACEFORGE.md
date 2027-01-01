# TRACEFORGE Case Study

## Problem

Operational evidence is often spread across metrics, traces, logs, and service-health views.

## Motivation

Demonstrate observability reasoning without implying production telemetry.

## Research

The application distinguishes demonstration, imported, live, unavailable, unknown, and not-configured data states.

## Requirements

Metrics filtering, trace inspection, log search, health context, safe JSON import, and explicit provenance.

## Architecture

Typed browser domain functions and DOM rendering. No backend or shared runtime dependency.

## Important decisions

- Browser-only processing avoids backend cost and credential exposure.
- Imported data is bounded to five megabytes.
- Untrusted fields are escaped before DOM rendering.
- Imported data is never represented as live telemetry.

## Implementation

Interactive metric ranges/services, trace waterfall, structured log filtering, dependency map, and JSON import.

## Security

Input limits, format validation, output encoding, and no arbitrary code execution.

## Testing

Vitest domain tests cover filtering, import, incomplete datasets, and output escaping.

## Deployment

Independent Vite build and static deployment configuration.

## Limitations

No live collector, telemetry database, or production backend.

## Lessons learned

Provenance and failure states are core observability features, not optional UI labels.

## Future improvements

OpenTelemetry-compatible adapter, backend health checks, trace-to-log correlation, and live-collector integration.
