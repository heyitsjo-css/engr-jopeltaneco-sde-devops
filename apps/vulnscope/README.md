# VULNSCOPE

Independent software composition and vulnerability analysis workbench.

## Run

```bash
npm install
npm run dev --workspace @portfolio/vulnscope
```

## Verify

```bash
npm run test --workspace @portfolio/vulnscope
npm run build --workspace @portfolio/vulnscope
```

The browser application imports CycloneDX/SPDX JSON and provides deterministic demonstration findings. Live OSV scanning requires an isolated backend or local scanner and is explicitly not configured.
