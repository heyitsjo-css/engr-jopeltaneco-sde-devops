# PIPELINE CONTROL

Independent CI/CD and release engineering workbench.

## Run

```bash
npm run dev --workspace @portfolio/pipeline-control
```

## Verify

```bash
npm run test --workspace @portfolio/pipeline-control
npm run build --workspace @portfolio/pipeline-control
```

The application uses public GitHub API endpoints for repository workflow runs, jobs, and releases. No token is required or embedded. Demonstration records are always labeled. Rate limits and unavailable sources are surfaced as explicit states.
