import './styles.css';
import './a11y.css';
import { demonstrationScan, escapeHtml, filterPackages, parseSbom, runOsvScan, summarizeFindings, type Finding, type ScanResult } from './domain';

let result: ScanResult = demonstrationScan;
const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <a class="skip-link" href="#vulnscope-main">Skip to vulnerability workbench</a>
  <div class="shell">
    <aside class="sidebar"><a class="brand" href="../../index.html"><i>VS</i><span>VULNSCOPE</span></a><nav><a class="active" href="#overview">Overview</a><a href="#packages">Packages</a><a href="#findings">Findings</a><a href="#remediation">Remediation</a></nav><div class="source"><span>SCAN STATE</span><strong id="scan-state">FINDINGS DETECTED</strong><p id="provenance">Synthetic findings for interface demonstration.</p></div></aside>
    <main id="vulnscope-main" tabindex="-1"><header class="topbar"><span>SECURITY INTELLIGENCE / DEMONSTRATION</span><a href="../../index.html">← Portfolio</a></header><div class="content">
      <div class="heading"><div><span class="kicker">SOFTWARE COMPOSITION ANALYSIS</span><h1>Know the dependency. Verify the risk.</h1></div><p>Import CycloneDX or SPDX JSON, inspect package relationships, review findings, and distinguish scan states without implying that a browser-only demo performed a live OSV scan.</p></div>
      <div class="toolbar"><label>Import SBOM <input id="sbom" type="file" accept=".json,application/json"></label><button id="load-demo">Load demonstration</button><label>OSV API endpoint <input id="osv-endpoint" type="url" value="http://localhost:8787" placeholder="http://localhost:8787"></label><button id="run-osv">Run live OSV scan</button><a href="./sample-cyclonedx.json" download>Sample CycloneDX</a><a href="./sample-spdx.json" download>Sample SPDX</a><span id="format">DEMONSTRATION DATA</span></div>
      <section id="overview" class="panel"><div class="panel-head"><span>RISK OVERVIEW</span><b id="scan-summary" aria-live="polite">DEMONSTRATION FINDINGS</b></div><div class="severity-grid"><article class="critical"><span>CRITICAL</span><strong id="critical">0</strong></article><article class="high"><span>HIGH</span><strong id="high">0</strong></article><article class="medium"><span>MEDIUM</span><strong id="medium">0</strong></article><article class="low"><span>LOW</span><strong id="low">0</strong></article></div></section>
      <div class="split"><section id="packages" class="panel"><div class="panel-head"><span>PACKAGE INVENTORY</span><label><span class="sr-only">Search packages</span><input id="package-search" aria-label="Search packages" placeholder="Search package or version"></label></div><div id="package-list"></div></section><section id="findings" class="panel"><div class="panel-head"><span>FINDINGS</span><b>AUTHORITATIVE SOURCE REQUIRED</b></div><div id="finding-list"></div></section></div>
      <section id="remediation" class="panel"><div class="panel-head"><span>REMEDIATION INTELLIGENCE</span><b>NO UNSUPPORTED UPGRADES</b></div><div id="remediation-list"></div></section>
      <div class="notice"><strong>SCAN INTEGRATION BOUNDARY</strong><p>Live OSV scanning requires an isolated backend or local scanner. This application never executes uploaded files or arbitrary commands. A missing scan is not zero vulnerabilities; a failed scan is not a clean scan.</p></div>
      <footer>VULNSCOPE · DEMONSTRATION DATA · LIVE SCANNING NOT CONFIGURED</footer>
    </div></main>
  </div>
`;

function render() {
  const summary = summarizeFindings(result.findings);
  document.querySelector('#scan-state')!.textContent = result.state;
  document.querySelector('#provenance')!.textContent = result.provenance;
  document.querySelector('#format')!.textContent = result.format === 'DEMONSTRATION' ? 'DEMONSTRATION DATA' : `${result.format.toUpperCase()} IMPORTED`;
  document.querySelector('#scan-summary')!.textContent = result.state;
  document.querySelector('#critical')!.textContent = String(summary.CRITICAL);
  document.querySelector('#high')!.textContent = String(summary.HIGH);
  document.querySelector('#medium')!.textContent = String(summary.MEDIUM);
  document.querySelector('#low')!.textContent = String(summary.LOW);
  renderPackages();
  renderFindings();
  renderRemediation();
}

function renderPackages() {
  const query = (document.querySelector<HTMLInputElement>('#package-search')!.value);
  const packages = filterPackages(result.packages, query);
  document.querySelector('#package-list')!.innerHTML = packages.map((pkg) => `<div class="record"><span>${escapeHtml(pkg.ecosystem)}</span><strong>${escapeHtml(pkg.name)}</strong><b>${escapeHtml(pkg.version)}</b><em>${pkg.direct ? 'direct' : 'transitive'}</em></div>`).join('') || '<p class="empty">No packages match.</p>';
}

function renderFindings() {
  document.querySelector('#finding-list')!.innerHTML = result.findings.map((finding) => `<article class="finding"><div><span class="${finding.severity.toLowerCase()}">${escapeHtml(finding.severity)}</span><strong>${escapeHtml(finding.id)}</strong><b>${escapeHtml(finding.package)}@${escapeHtml(finding.installedVersion)}</b></div><p>Affected ${escapeHtml(finding.affected)}${finding.fixedVersion ? ` · Fixed in ${escapeHtml(finding.fixedVersion)}` : ''}</p><small>${escapeHtml(finding.advisory)}</small></article>`).join('') || '<p class="empty">No findings available. This does not mean the scan passed.</p>';
}

function renderRemediation() {
  document.querySelector('#remediation-list')!.innerHTML = result.findings.filter((finding) => finding.fixedVersion).map((finding) => `<div><strong>${escapeHtml(finding.package)}</strong><p>Verify ${escapeHtml(finding.fixedVersion)} against compatibility evidence before upgrading. ${finding.status === 'MITIGATED' ? 'Current status: mitigated.' : 'Current status: open.'}</p><em>${escapeHtml(finding.source)} · ${escapeHtml(finding.id)}</em></div>`).join('') || '<p class="empty">No verified fixed version is available.</p>';
}

document.querySelector<HTMLInputElement>('#package-search')!.addEventListener('input', renderPackages);
document.querySelector<HTMLInputElement>('#sbom')!.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    result = { state: 'SCAN FAILED', format: 'DEMONSTRATION', packages: [], findings: [], provenance: 'The SBOM exceeds the 5 MB limit.' };
    render();
    return;
  }
  try {
    result = parseSbom(await file.text());
    render();
  } catch (error) {
    result = { state: 'SCAN FAILED', format: 'DEMONSTRATION', packages: [], findings: [], provenance: error instanceof Error ? error.message : 'The SBOM could not be parsed.' };
    render();
  }
});
document.querySelector('#load-demo')!.addEventListener('click', () => { result = demonstrationScan; render(); });
document.querySelector('#run-osv')!.addEventListener('click', async () => {
  if (!result.packages.length) {
    result = { ...result, state: 'SCAN NOT RUN', provenance: 'Import an SBOM before running OSV.' };
    render();
    return;
  }
  const endpoint = (document.querySelector<HTMLInputElement>('#osv-endpoint')!.value).trim();
  try {
    const findings = await runOsvScan(endpoint, result.packages);
    result = {
      ...result,
      state: findings.length ? 'FINDINGS DETECTED' : 'SCAN PASSED',
      findings: findings as Finding[],
      provenance: `OSV API scan completed for ${result.packages.length} package records.`,
    };
  } catch (error) {
    result = {
      ...result,
      state: 'SCAN FAILED',
      provenance: error instanceof Error ? error.message : 'OSV service unavailable.',
    };
  }
  render();
});
render();
