# ADR-0001: Static monorepo with independent app artifacts

## Context

The ecosystem needs independent application entry points and builds without paid backend infrastructure.

## Decision

Use one repository with separate Vite applications and a Next static portfolio shell. The shell and apps produce independent static artifacts.

## Alternatives

- Separate repositories: stronger isolation but higher repository/deployment coordination.
- One monolithic frontend: simpler but violates independent application boundaries.
- Backend microservices: unnecessary for the current static requirements.

## Consequences

Independent builds and tests remain possible. Shared repository tooling does not create runtime coupling.
