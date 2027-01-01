# Phase 2 Implementation Plan

## Sequence

1. Establish independent application package boundaries.
2. Implement TRACEFORGE metrics, traces, logs, health, and dataset import.
3. Implement VULNSCOPE SBOM import, package analysis, risk views, and remediation guidance.
4. Add unit/component tests and independent build scripts.
5. Add application documentation and deployment configuration.
6. Run lint, type checks, tests, builds, and static smoke checks.
7. Link the applications from the portfolio only after each build succeeds.

## Quality gates

- Typed interfaces at application boundaries.
- Input validation and safe error states.
- Demonstration/imported/live provenance labels.
- Responsive layouts and reduced-motion support.
- Independent test and build commands.
- No credentials or private repository data in frontend code.

## Completion policy

TRACEFORGE and VULNSCOPE are complete only when their independent builds, tests, and documentation exist and their primary workflows execute in a local browser.
