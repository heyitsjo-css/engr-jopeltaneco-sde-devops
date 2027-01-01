export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type ScanState = 'SCAN PASSED' | 'FINDINGS DETECTED' | 'SCAN FAILED' | 'SCAN NOT RUN' | 'SCAN DATA UNAVAILABLE';

export function escapeHtml(value: unknown): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export interface PackageRecord {
  name: string;
  version: string;
  ecosystem: string;
  direct: boolean;
  relationships: string[];
}

export interface Finding {
  id: string;
  source: 'OSV' | 'DEMO';
  severity: Severity;
  cvss?: number;
  package: string;
  installedVersion: string;
  affected: string;
  fixedVersion?: string;
  advisory: string;
  status: 'OPEN' | 'MITIGATED';
}

export interface ScanResult {
  state: ScanState;
  format: 'CycloneDX' | 'SPDX' | 'DEMONSTRATION';
  packages: PackageRecord[];
  findings: Finding[];
  provenance: string;
}

export const demonstrationScan: ScanResult = {
  state: 'FINDINGS DETECTED',
  format: 'DEMONSTRATION',
  provenance: 'Synthetic findings for interface and remediation workflow demonstration.',
  packages: [
    { name: 'express', version: '4.18.2', ecosystem: 'npm', direct: true, relationships: ['body-parser', 'qs'] },
    { name: 'body-parser', version: '1.20.1', ecosystem: 'npm', direct: false, relationships: [] },
    { name: 'qs', version: '6.11.0', ecosystem: 'npm', direct: false, relationships: [] },
  ],
  findings: [
    { id: 'GHSA-demo-001', source: 'DEMO', severity: 'HIGH', cvss: 7.5, package: 'qs', installedVersion: '6.11.0', affected: '< 6.11.2', fixedVersion: '6.11.2', advisory: 'Demonstration advisory; verify against authoritative OSV data.', status: 'OPEN' },
    { id: 'GHSA-demo-002', source: 'DEMO', severity: 'MEDIUM', cvss: 5.3, package: 'body-parser', installedVersion: '1.20.1', affected: '< 1.20.3', fixedVersion: '1.20.3', advisory: 'Demonstration advisory; verify against authoritative OSV data.', status: 'MITIGATED' },
  ],
};

function parsePackages(document: Record<string, unknown>, format: ScanResult['format']): PackageRecord[] {
  if (format === 'CycloneDX') {
    const components = Array.isArray(document.components) ? document.components : [];
    return components.map((component) => {
      const item = component as Record<string, unknown>;
      return { name: String(item.name ?? 'unknown'), version: String(item.version ?? 'unknown'), ecosystem: 'CycloneDX', direct: true, relationships: [] };
    });
  }
  const packages = Array.isArray(document.packages) ? document.packages : [];
  return packages.map((item) => {
    const pkg = item as Record<string, unknown>;
    const name = String(pkg.name ?? pkg.packageName ?? 'unknown');
    const version = String(pkg.versionInfo ?? pkg.version ?? 'unknown');
    return { name, version, ecosystem: 'SPDX', direct: true, relationships: [] };
  });
}

export function parseSbom(text: string): ScanResult {
  if (text.length > 5 * 1024 * 1024) throw new Error('The SBOM exceeds the 5 MB limit.');
  let document: Record<string, unknown>;
  try {
    document = JSON.parse(text) as Record<string, unknown>;
  } catch {
    throw new Error('The SBOM must be valid JSON.');
  }
  const format: ScanResult['format'] = document.bomFormat === 'CycloneDX' ? 'CycloneDX' : Array.isArray(document.packages) ? 'SPDX' : 'DEMONSTRATION';
  if (format === 'DEMONSTRATION') throw new Error('Unsupported SBOM format. Use CycloneDX JSON or SPDX JSON.');
  const packages = parsePackages(document, format);
  if (!packages.length) throw new Error('The SBOM contains no package records.');
  return {
    state: 'SCAN NOT RUN',
    format,
    packages,
    findings: [],
    provenance: `Imported ${format} document. Vulnerability scanning is not configured in this browser-only application.`,
  };
}

export function summarizeFindings(findings: Finding[]) {
  return findings.reduce(
    (summary, finding) => {
      summary[finding.severity] += 1;
      return summary;
    },
    { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 } as Record<Severity, number>,
  );
}

export function filterPackages(packages: PackageRecord[], query: string): PackageRecord[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return packages;
  return packages.filter((pkg) => `${pkg.name} ${pkg.version} ${pkg.ecosystem}`.toLowerCase().includes(normalized));
}
