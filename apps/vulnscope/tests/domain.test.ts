import { describe, expect, it } from 'vitest';
import { demonstrationScan, escapeHtml, filterPackages, parseSbom, summarizeFindings } from '../src/domain';

describe('VULNSCOPE domain', () => {
  it('summarizes demonstration findings by severity', () => {
    expect(summarizeFindings(demonstrationScan.findings)).toEqual({ CRITICAL: 0, HIGH: 1, MEDIUM: 1, LOW: 0 });
  });

  it('filters packages by name and version', () => {
    expect(filterPackages(demonstrationScan.packages, 'qs')).toHaveLength(1);
  });

  it('parses CycloneDX JSON', () => {
    const result = parseSbom(JSON.stringify({ bomFormat: 'CycloneDX', components: [{ name: 'demo', version: '1.0.0' }] }));
    expect(result.format).toBe('CycloneDX');
    expect(result.packages[0].name).toBe('demo');
  });

  it('parses SPDX JSON', () => {
    const result = parseSbom(JSON.stringify({ packages: [{ name: 'demo', versionInfo: '2.0.0' }] }));
    expect(result.format).toBe('SPDX');
  });

  it('rejects unsupported documents', () => {
    expect(() => parseSbom('{}')).toThrow();
  });

  it('escapes package and advisory output', () => {
    expect(escapeHtml('<img src=x onerror=alert(1)>')).not.toContain('<');
  });
});
