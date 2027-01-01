export type DataState = 'DEMONSTRATION DATA' | 'IMPORTED DATA' | 'CONNECTED LIVE DATA' | 'NOT CONFIGURED' | 'UNKNOWN' | 'DATA SOURCE UNAVAILABLE';

export function escapeHtml(value: unknown): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export interface MetricPoint {
  timestamp: string;
  cpu: number;
  memory: number;
  requests: number;
  errors: number;
  p95: number;
}

export interface Span {
  name: string;
  service: string;
  duration: number;
  offset: number;
  status: 'ok' | 'error';
}

export interface Trace {
  id: string;
  service: string;
  operation: string;
  duration: number;
  status: 'ok' | 'error';
  timestamp: string;
  spans: Span[];
}

export interface LogEntry {
  timestamp: string;
  severity: 'INFO' | 'WARN' | 'ERROR';
  service: string;
  traceId: string;
  message: string;
  attributes: Record<string, string | number>;
}

export interface TelemetryDataset {
  state: DataState;
  metrics: MetricPoint[];
  traces: Trace[];
  logs: LogEntry[];
}

export const demoDataset: TelemetryDataset = {
  state: 'DEMONSTRATION DATA',
  metrics: Array.from({ length: 24 }, (_, index) => ({
    timestamp: `2027-01-01T${String(index).padStart(2, '0')}:00:00Z`,
    cpu: 28 + ((index * 7) % 18),
    memory: 44 + ((index * 5) % 21),
    requests: 620 + ((index * 83) % 440),
    errors: index === 17 ? 8.2 : 0.5 + ((index * 3) % 8) / 10,
    p95: 180 + ((index * 29) % 160),
  })),
  traces: [
    {
      id: 'tr-82ac19',
      service: 'checkout-api',
      operation: 'POST /checkout',
      duration: 428,
      status: 'error',
      timestamp: '2027-01-01T17:42:12Z',
      spans: [
        { name: 'gateway', service: 'edge', duration: 428, offset: 0, status: 'error' },
        { name: 'authorize', service: 'checkout-api', duration: 116, offset: 18, status: 'ok' },
        { name: 'inventory.query', service: 'inventory', duration: 236, offset: 142, status: 'error' },
        { name: 'database.query', service: 'postgres', duration: 184, offset: 194, status: 'error' },
      ],
    },
    {
      id: 'tr-91ef44',
      service: 'catalog-api',
      operation: 'GET /products',
      duration: 94,
      status: 'ok',
      timestamp: '2027-01-01T17:41:08Z',
      spans: [
        { name: 'gateway', service: 'edge', duration: 94, offset: 0, status: 'ok' },
        { name: 'cache.lookup', service: 'catalog-api', duration: 22, offset: 12, status: 'ok' },
        { name: 'database.query', service: 'postgres', duration: 48, offset: 42, status: 'ok' },
      ],
    },
  ],
  logs: [
    { timestamp: '2027-01-01T17:42:12Z', severity: 'ERROR', service: 'inventory', traceId: 'tr-82ac19', message: 'database query timeout', attributes: { timeout_ms: 200, pool: 'primary' } },
    { timestamp: '2027-01-01T17:42:11Z', severity: 'WARN', service: 'checkout-api', traceId: 'tr-82ac19', message: 'dependency latency above budget', attributes: { dependency: 'inventory', p95_ms: 236 } },
    { timestamp: '2027-01-01T17:41:08Z', severity: 'INFO', service: 'catalog-api', traceId: 'tr-91ef44', message: 'request completed', attributes: { status: 200, duration_ms: 94 } },
  ],
};

export function filterMetrics(metrics: MetricPoint[], range: '1h' | '24h' | '7d', service: string): MetricPoint[] {
  const count = range === '1h' ? 6 : range === '24h' ? 24 : metrics.length;
  const factor = service === 'All services' ? 1 : service === 'checkout-api' ? 1.12 : 0.88;
  return metrics.slice(-count).map((point) => ({
    ...point,
    cpu: Math.min(100, point.cpu * factor),
    memory: Math.min(100, point.memory * factor),
    requests: Math.round(point.requests * factor),
    p95: Math.round(point.p95 * factor),
  }));
}

export function filterTraces(traces: Trace[], query: string): Trace[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return traces;
  return traces.filter((trace) => `${trace.id} ${trace.service} ${trace.operation}`.toLowerCase().includes(normalized));
}

export function filterLogs(logs: LogEntry[], severity: string, query: string): LogEntry[] {
  const normalized = query.trim().toLowerCase();
  return logs.filter((entry) => {
    const severityMatch = severity === 'ALL' || entry.severity === severity;
    const queryMatch = !normalized || `${entry.message} ${entry.traceId} ${entry.service}`.toLowerCase().includes(normalized);
    return severityMatch && queryMatch;
  });
}

export function parseImportedTelemetry(value: unknown): TelemetryDataset {
  if (!value || typeof value !== 'object') throw new Error('The imported dataset must be a JSON object.');
  const dataset = value as Partial<TelemetryDataset>;
  if (JSON.stringify(value).length > 5 * 1024 * 1024) throw new Error('Imported telemetry exceeds the 5 MB limit.');
  if (!Array.isArray(dataset.metrics) || !Array.isArray(dataset.traces) || !Array.isArray(dataset.logs)) {
    throw new Error('The dataset must contain metrics, traces, and logs arrays.');
  }
  if (dataset.metrics.length > 1000 || dataset.traces.length > 500 || dataset.logs.length > 2000) {
    throw new Error('Imported telemetry exceeds the supported item limits.');
  }
  const validMetrics = dataset.metrics.every((point) => point && typeof point.timestamp === 'string'
    && ['cpu', 'memory', 'requests', 'errors', 'p95'].every((key) => Number.isFinite(point[key as keyof MetricPoint])));
  if (!validMetrics) throw new Error('One or more metric records are invalid.');
  const validTraces = dataset.traces.every((trace) => trace && typeof trace.id === 'string'
    && typeof trace.service === 'string' && typeof trace.operation === 'string'
    && Number.isFinite(trace.duration) && Array.isArray(trace.spans)
    && trace.spans.every((span) => span && typeof span.name === 'string' && typeof span.service === 'string'
      && Number.isFinite(span.duration) && Number.isFinite(span.offset)));
  if (!validTraces) throw new Error('One or more trace records are invalid.');
  const validLogs = dataset.logs.every((log) => log && typeof log.timestamp === 'string'
    && ['INFO', 'WARN', 'ERROR'].includes(log.severity) && typeof log.service === 'string'
    && typeof log.traceId === 'string' && typeof log.message === 'string'
    && log.attributes && typeof log.attributes === 'object');
  if (!validLogs) throw new Error('One or more log records are invalid.');
  return { state: 'IMPORTED DATA', metrics: dataset.metrics as MetricPoint[], traces: dataset.traces as Trace[], logs: dataset.logs as LogEntry[] };
}
