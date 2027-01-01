# Test Strategy

## Test levels

- Unit/domain tests: parsers, filters, calculations, execution algorithms.
- Integration tests: public GitHub API adapter with mocked HTTP responses.
- Component/browser tests: navigation, controls, imports, failure states, responsive rendering.
- Build verification: independent application builds and Next static export.
- Security tests: parser limits, output encoding, external URL validation.

## Current executed baseline

TRACEFORGE: 5 tests.
VULNSCOPE: 5 tests.
PIPELINE CONTROL: 4 tests.
POLYGLOT LAB: 5 tests.

The test suites cover domain behavior and failure boundaries. Browser automation is required before claiming complete user-flow coverage.

Phase 3 browser automation currently verifies portfolio loading, independent app loading, critical interactions, malformed SBOM handling, responsive overflow, keyboard focus, and resource timing. The suite executed successfully with 7 Playwright tests.
