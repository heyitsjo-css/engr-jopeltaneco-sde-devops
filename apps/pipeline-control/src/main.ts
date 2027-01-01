import './styles.css';
import './a11y.css';
import { demonstrationDataset, escapeHtml, fetchPublicRepository, stageDefinitions, type PipelineDataset } from './domain';

let dataset: PipelineDataset = demonstrationDataset;
let selectedStage = 0;
function safeExternalUrl(value: string): string {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? escapeHtml(url.href) : '#';
  } catch {
    return '#';
  }
}
const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <a class="skip-link" href="#pipeline-main">Skip to pipeline workbench</a>
  <div class="shell"><aside><a class="brand" href="../../index.html"><i>PC</i><span>PIPELINE CONTROL</span></a><nav><a class="active" href="#pipeline">Pipeline</a><a href="#runs">Workflow runs</a><a href="#releases">Releases</a><a href="#gates">Quality gates</a></nav><div class="source"><span>DATA SOURCE</span><strong id="data-state">DEMONSTRATION DATA</strong><p id="data-detail">Synthetic pipeline and release records.</p></div></aside>
  <main id="pipeline-main" tabindex="-1"><header><span>CI/CD & RELEASE ENGINEERING</span><a href="../../index.html">← Portfolio</a></header><section class="content">
    <div class="heading"><div><span class="kicker">EXECUTION VISIBILITY</span><h1>Release flow with evidence.</h1></div><p>Explore GitHub Actions runs, stages, quality gates, failure details, and release history. Public repository connections are live; demonstration records remain explicitly labeled.</p></div>
    <div class="connect"><label>Repository <input id="repository" value="heyitsjo-css/engr-jopeltaneco-sde-devops"></label><button id="connect">Connect public repository</button><button id="demo">Load demonstration</button><span id="connection-state" aria-live="polite">DEMONSTRATION DATA</span></div>
    <section id="pipeline" class="panel"><div class="panel-head"><span>INTERACTIVE RELEASE PIPELINE</span><b id="pipeline-summary">12 CONTROLLED STAGES</b></div><div id="stage-flow" class="stage-flow"></div><div id="stage-detail" class="stage-detail" aria-live="polite"></div></section>
    <div class="split"><section id="runs" class="panel"><div class="panel-head"><span>WORKFLOW RUNS</span><b>GITHUB API / PUBLIC</b></div><div id="run-list"></div></section><section id="releases" class="panel"><div class="panel-head"><span>RELEASE INTELLIGENCE</span><b>TAG + COMMIT CONTEXT</b></div><div id="release-list"></div></section></div>
    <section id="gates" class="panel"><div class="panel-head"><span>QUALITY GATE MONITOR</span><b>NO INFERENCE FROM MISSING DATA</b></div><div class="gate-grid"><article><span>UNIT TESTS</span><strong id="unit-state">UNKNOWN</strong></article><article><span>INTEGRATION TESTS</span><strong id="integration-state">UNKNOWN</strong></article><article><span>LINT / TYPES</span><strong id="quality-state">UNKNOWN</strong></article><article><span>SECURITY / DEPENDENCY</span><strong id="security-state">UNKNOWN</strong></article></div></section>
    <footer>PIPELINE CONTROL · PUBLIC GITHUB API WHEN CONNECTED · DEMONSTRATION DATA OTHERWISE</footer>
  </section></main></div>
`;

function duration(start: string, end: string) {
  if (!start || !end) return 'UNKNOWN';
  const seconds = Math.max(0, (new Date(end).getTime() - new Date(start).getTime()) / 1000);
  return `${Math.round(seconds)} seconds`;
}

function renderPipeline() {
  const flow = document.querySelector('#stage-flow')!;
  flow.innerHTML = stageDefinitions.map((stage, index) => `<button data-stage="${index}" class="${index === selectedStage ? 'selected' : ''}"><span>${String(index + 1).padStart(2, '0')}</span><strong>${stage.name}</strong><small>${index === selectedStage ? 'INSPECT' : 'SELECT'}</small></button>`).join('');
  flow.querySelectorAll('[data-stage]').forEach((button) => button.addEventListener('click', () => {
    selectedStage = Number((button as HTMLElement).dataset.stage);
    renderPipeline();
    requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(`[data-stage="${selectedStage}"]`)?.focus());
  }));
  const stage = stageDefinitions[selectedStage];
  const run = dataset.runs[0];
  const job = run?.jobs[0];
  const status = run ? `${run.conclusion.toUpperCase()} / ${run.name}` : 'NOT CONFIGURED';
  document.querySelector('#stage-detail')!.innerHTML = `<div><span>SELECTED CONTROL</span><h2>${stage.name}</h2><p>${stage.purpose}</p></div><dl><dt>INPUTS</dt><dd>${stage.inputs}</dd><dt>OUTPUTS</dt><dd>${stage.outputs}</dd><dt>SECURITY CONTROL</dt><dd>${stage.control}</dd><dt>RELATED EXECUTION</dt><dd>${status}</dd><dt>DURATION</dt><dd>${job ? duration(job.startedAt, job.completedAt) : 'UNKNOWN'}</dd><dt>FAILURE DETAILS</dt><dd>${run?.conclusion === 'failure' ? 'Unit tests failed in the failed demonstration run.' : 'No failure reported by the selected source.'}</dd></dl>`;
}

function renderRuns() {
  document.querySelector('#run-list')!.innerHTML = dataset.runs.map((run) => `<article><div><span>${escapeHtml(run.branch)} · ${escapeHtml(run.sha)}</span><strong>${escapeHtml(run.name)}</strong><em class="${run.conclusion === 'failure' ? 'failure' : run.conclusion === 'success' ? 'success' : ''}">${escapeHtml(run.conclusion.toUpperCase())}</em></div><p>${escapeHtml(run.event)} · ${escapeHtml(run.createdAt || 'UNKNOWN')} · ${run.jobs.length} jobs</p><a href="${safeExternalUrl(run.htmlUrl)}" target="_blank" rel="noreferrer" aria-label="Open GitHub run in a new tab">Open GitHub run (new tab) ↗</a></article>`).join('') || '<p class="empty">No workflow runs are available.</p>';
}

function renderReleases() {
  document.querySelector('#release-list')!.innerHTML = dataset.releases.map((release) => `<article><span>${escapeHtml(release.publishedAt || 'UNKNOWN DATE')}</span><strong>${escapeHtml(release.tag)} · ${escapeHtml(release.name)}</strong><p>Commit: ${escapeHtml(release.commit)}</p><a href="${safeExternalUrl(release.url)}" target="_blank" rel="noreferrer" aria-label="View release in a new tab">View release (new tab) ↗</a></article>`).join('') || '<p class="empty">No releases are available.</p>';
}

function renderDataset() {
  document.querySelector('#data-state')!.textContent = dataset.state;
  document.querySelector('#connection-state')!.textContent = dataset.state;
  document.querySelector('#data-detail')!.textContent = dataset.state === 'LIVE DATA' ? `Connected to ${dataset.repository}.` : 'Synthetic pipeline and release records.';
  renderPipeline();
  renderRuns();
  renderReleases();
  const run = dataset.runs[0];
  const stepNames = run?.jobs.flatMap((job) => job.steps) ?? [];
  const has = (name: string) => stepNames.some((step) => step.name.toLowerCase().includes(name));
  document.querySelector('#unit-state')!.textContent = has('unit') ? stepNames.find((step) => step.name.toLowerCase().includes('unit'))?.conclusion.toUpperCase() ?? 'UNKNOWN' : 'UNKNOWN';
  document.querySelector('#integration-state')!.textContent = has('integration') ? 'AVAILABLE' : 'UNKNOWN';
  document.querySelector('#quality-state')!.textContent = has('lint') || has('type') ? 'AVAILABLE' : 'UNKNOWN';
  document.querySelector('#security-state')!.textContent = 'UNKNOWN';
}

document.querySelector('#demo')!.addEventListener('click', () => { dataset = demonstrationDataset; renderDataset(); });
document.querySelector('#connect')!.addEventListener('click', async () => {
  const [owner, repo] = (document.querySelector<HTMLInputElement>('#repository')!.value).split('/');
  if (!owner || !repo) {
    document.querySelector('#connection-state')!.textContent = 'NOT CONFIGURED';
    return;
  }
  document.querySelector('#connection-state')!.textContent = 'CONNECTING…';
  try {
    dataset = await fetchPublicRepository(owner, repo);
  } catch (error) {
    dataset = { state: 'DATA SOURCE UNAVAILABLE', repository: `${owner}/${repo}`, runs: [], releases: [] };
    document.querySelector('#data-detail')!.textContent = error instanceof Error ? error.message : 'GitHub data source unavailable.';
  }
  renderDataset();
});

renderDataset();
