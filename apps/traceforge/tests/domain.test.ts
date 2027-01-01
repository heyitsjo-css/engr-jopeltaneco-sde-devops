import { describe, expect, it } from 'vitest';
import { demoDataset, escapeHtml, filterLogs, filterMetrics, filterTraces, parseImportedTelemetry } from '../src/domain';

describe('TRACEFORGE domain', () => {
  it('filters metrics by range and service', () => {
    expect(filterMetrics(demoDataset.metrics, '1h', 'All services')).toHaveLength(6);
    expect(filterMetrics(demoDataset.metrics, '24h', 'checkout-api')[0].cpu).toBeGreaterThan(demoDataset.metrics[0].cpu);
  });

  it('filters traces by identifier and operation', () => {
    expect(filterTraces(demoDataset.traces, 'checkout')).toHaveLength(1);
  });

  it('filters logs by severity and trace identifier', () => {
    expect(filterLogs(demoDataset.logs, 'ERROR', 'tr-82ac19')).toHaveLength(1);
  });

  it('marks imported datasets as imported', () => {
    const imported = parseImportedTelemetry(demoDataset);
    expect(imported.state).toBe('IMPORTED DATA');
  });

  it('rejects incomplete imported datasets', () => {
    expect(() => parseImportedTelemetry({ metrics: [] })).toThrow();
  });

  it('escapes imported output before DOM rendering', () => {
    expect(escapeHtml('<script>alert(1)</script>')).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
  });
});
