import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 8787);
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000,http://127.0.0.1:3000').split(',').map((value) => value.trim());
const osvEndpoint = process.env.OSV_API_URL ?? 'https://api.osv.dev/v1';

export function validateComponents(body) {
  if (!body || typeof body !== 'object' || !Array.isArray(body.components)) throw new Error('components must be an array');
  if (body.components.length > 500) throw new Error('A maximum of 500 components is allowed');
  return body.components.map((component) => {
    if (!component || typeof component !== 'object') throw new Error('Invalid component');
    const purl = typeof component.purl === 'string' ? component.purl : '';
    const name = typeof component.name === 'string' ? component.name : '';
    const version = typeof component.version === 'string' ? component.version : '';
    const ecosystem = typeof component.ecosystem === 'string' ? component.ecosystem : '';
    if (purl && (purl.length > 2048 || !purl.startsWith('pkg:'))) throw new Error('Invalid package URL');
    if (!purl && (!name || !version || name.length > 512 || version.length > 256 || ecosystem.length > 128)) throw new Error('Invalid package identity');
    return { purl, name, version, ecosystem };
  });
}

function severityFromDetail(detail) {
  const severity = detail.database_specific?.severity ?? detail.severity?.[0]?.score;
  if (typeof severity === 'string') {
    const normalized = severity.toUpperCase();
    if (['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].includes(normalized)) return normalized;
  }
  return 'UNKNOWN';
}

function fixedVersion(detail, packageName) {
  for (const affected of detail.affected ?? []) {
    if (affected.package?.name && affected.package.name !== packageName) continue;
    for (const range of affected.ranges ?? []) {
      for (const event of range.events ?? []) {
        if (event.fixed) return event.fixed;
      }
    }
  }
  return undefined;
}

export function createOsvServer({ fetchImpl = fetch, allowedOriginList = allowedOrigins } = {}) {
  const fetchJsonLocal = (url, options) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    return fetchImpl(url, { ...options, signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error(`OSV API returned ${response.status}`);
      return response.json();
    }).finally(() => clearTimeout(timeout));
  };

  return createServer(async (request, response) => {
    const origin = request.headers.origin ?? '';
    if (allowedOriginList.includes(origin)) {
      response.setHeader('Access-Control-Allow-Origin', origin);
      response.setHeader('Vary', 'Origin');
      response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    }
    if (request.method === 'OPTIONS') {
      response.writeHead(204);
      response.end();
      return;
    }
    const url = new URL(request.url ?? '/', 'http://localhost');
    if (request.method === 'GET' && url.pathname === '/health') {
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', service: 'osv-scanner', osvEndpoint }));
      return;
    }
    if (request.method !== 'POST' || url.pathname !== '/api/osv/querybatch') {
      response.writeHead(404, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ error: 'Not found' }));
      return;
    }
    if (origin && !allowedOriginList.includes(origin)) {
      response.writeHead(403, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ error: 'Origin not allowed' }));
      return;
    }
    try {
      let size = 0;
      const chunks = [];
      for await (const chunk of request) {
        size += chunk.length;
        if (size > 5 * 1024 * 1024) throw new Error('Request exceeds 5 MB');
        chunks.push(chunk);
      }
      const components = validateComponents(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      const queries = components.map((component) => component.purl
        ? { package: { purl: component.purl } }
        : { package: { ecosystem: component.ecosystem, name: component.name }, version: component.version });
      const batch = await fetchJsonLocal(`${osvEndpoint}/querybatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ queries }),
      });
      const findings = [];
      const results = Array.isArray(batch.results) ? batch.results : [];
      for (let index = 0; index < results.length; index += 1) {
        const component = components[index];
        for (const vulnerability of results[index]?.vulns ?? []) {
          const detail = await fetchJsonLocal(`${osvEndpoint}/vulns/${encodeURIComponent(vulnerability.id)}`);
          findings.push({
            id: detail.id,
            source: 'OSV',
            severity: severityFromDetail(detail),
            cvss: undefined,
            package: component.name,
            installedVersion: component.version,
            affected: detail.affected?.map((item) => item.ranges?.map((range) => range.type).join(',')).join('; ') || 'See advisory',
            fixedVersion: fixedVersion(detail, component.name),
            advisory: detail.summary ?? 'OSV advisory',
            status: 'OPEN',
            references: (detail.references ?? []).map((reference) => reference.url).filter((url) => typeof url === 'string').slice(0, 10),
          });
        }
      }
      response.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      response.end(JSON.stringify({ findings, provenance: { source: 'OSV.dev', queriedAt: new Date().toISOString(), componentCount: components.length } }));
    } catch (error) {
      response.writeHead(400, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ error: error instanceof Error ? error.message : 'OSV scan failed' }));
    }
  });
}

if (process.argv[1]?.endsWith('server.mjs')) {
  createOsvServer().listen(port, '127.0.0.1', () => {
    console.log(JSON.stringify({ event: 'service_started', port, osvEndpoint }));
  });
}
