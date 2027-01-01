# OSV Scanner Service

Local, isolated OSV.dev adapter for VULNSCOPE.

## Run

```bash
npm test
npm start
```

The service listens on `127.0.0.1:8787` by default. Set `ALLOWED_ORIGINS` for approved frontend origins and `OSV_API_URL` only to an authorized OSV-compatible endpoint.

## API

`POST /api/osv/querybatch`

```json
{ "components": [{ "purl": "pkg:npm/qs@6.11.0" }] }
```

The service validates input, bounds request size and component count, calls OSV.dev, retrieves advisory details, and returns findings with provenance. It is not deployed by GitHub Pages.
