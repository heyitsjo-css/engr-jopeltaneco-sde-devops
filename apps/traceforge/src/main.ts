import './styles.css';
import './a11y.css';
import { demoDataset, escapeHtml, filterLogs, filterMetrics, filterTraces, parseImportedTelemetry, type TelemetryDataset } from './domain';

let dataset: TelemetryDataset = demoDataset;
let selectedRange: '1h' | '24h' | '7d' = '24h';
let selectedService = 'All services';
let selectedTraceId = dataset.traces[0].id;

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <a class="skip-link" href="#traceforge-main">Skip to observability workbench</a>
  <div class="shell">
    <aside class="sidebar">
      <a class="brand" href="../../index.html"><i>TF</i><span>TRACEFORGE</span></a>
      <nav><a class="active" href="#metrics">Metrics</a><a href="#traces">Traces</a><a href="#logs">Logs</a><a href="#health">Health</a></nav>
      <div class="source"><span>DATA SOURCE</span><strong id="data-state" aria-live="polite">DEMONSTRATION DATA</strong><p>Generated sample telemetry only. No production backend is connected.</p></div>
    </aside>
    <main id="traceforge-main" tabindex="-1">
      <header class="topbar"><span>OBSERVABILITY WORKBENCH / DEMONSTRATION</span><a href="../../index.html">← Portfolio</a></header>
      <section class="content">
        <div class="heading"><div><span class="kicker">SYSTEM OBSERVABILITY</span><h1>Trace the impact, not the symptom.</h1></div><p>Interactive metrics, distributed traces, structured logs, and dependency health in one browser application.</p></div>
        <div class="toolbar">
          <label>Time range <select id="range"><option value="1h">Last 1 hour</option><option value="24h" selected>Last 24 hours</option><option value="7d">Last 7 days</option></select></label>
          <label>Service <select id="service"><option>All services</option><option>checkout-api</option><option>catalog-api</option><option>inventory</option></select></label>
          <label class="import">Import telemetry JSON <input id="import" type="file" accept=".json,application/json"></label>
          <a href="./sample-telemetry.json" download>Download sample dataset</a>
        </div>
        <section id="metrics" class="panel">
          <div class="panel-head"><span>METRICS EXPLORER</span><b id="metric-context">24 HOURS / ALL SERVICES</b></div>
          <div class="metric-grid">
            <article><span>CPU UTILIZATION</span><strong id="cpu">--</strong><small>percent</small></article>
            <article><span>MEMORY UTILIZATION</span><strong id="memory">--</strong><small>percent</small></article>
            <article><span>REQUEST RATE</span><strong id="requests">--</strong><small>requests / interval</small></article>
            <article><span>ERROR RATE</span><strong id="errors">--</strong><small>percent</small></article>
            <article><span>P95 LATENCY</span><strong id="p95">--</strong><small>milliseconds</small></article>
          </div>
          <div class="chart" id="chart" role="img" aria-label="Metric time series for the selected range and service"></div>
          <div class="chart-axis"><span>OLDEST</span><span>TIME SERIES</span><span>NEWEST</span></div>
        </section>
        <div class="split">
          <section id="traces" class="panel">
            <div class="panel-head"><span>DISTRIBUTED TRACES</span><label><span class="sr-only">Search traces</span><input id="trace-search" aria-label="Search traces" placeholder="Search trace, service, operation"></label></div>
            <div id="trace-list" class="trace-list"></div>
            <div id="trace-detail" class="trace-detail"></div>
          </section>
          <section id="logs" class="panel">
            <div class="panel-head"><span>STRUCTURED LOGS</span><label><span class="sr-only">Log severity</span><select id="severity" aria-label="Log severity"><option>ALL</option><option>ERROR</option><option>WARN</option><option>INFO</option></select></label></div>
            <label><span class="sr-only">Search logs</span><input id="log-search" class="search" aria-label="Search logs" placeholder="Search message, trace ID, or service"></label>
            <div id="log-list" class="log-list"></div>
          </section>
        </div>
        <section id="health" class="panel">
          <div class="panel-head"><span>SYSTEM HEALTH</span><b>DEPENDENCY MAP / DEMO</b></div>
          <div class="dependency-map"><div>EDGE <small>healthy</small></div><i>→</i><div>CHECKOUT API <small>degraded</small></div><i>→</i><div>INVENTORY <small>degraded</small></div><i>→</i><div>POSTGRES <small>healthy</small></div></div>
          <div class="incident"><span>T+00</span><b>Error threshold crossed</b><p>Inventory dependency latency and database query failures exceeded the release budget.</p></div>
        </section>
        <footer>TRACEFORGE · DEMONSTRATION DATA · NO PRODUCTION TELEMETRY BACKEND</footer>
      </section>
    </main>
  </div>
`;

function renderMetrics() {
  const points = filterMetrics(dataset.metrics, selectedRange, selectedService);
  const latest = points.at(-1)!;
  document.querySelector('#cpu')!.textContent = `${latest.cpu.toFixed(1)}%`;
  document.querySelector('#memory')!.textContent = `${latest.memory.toFixed(1)}%`;
  document.querySelector('#requests')!.textContent = latest.requests.toLocaleString();
  document.querySelector('#errors')!.textContent = `${latest.errors.toFixed(2)}%`;
  document.querySelector('#p95')!.textContent = `${latest.p95} ms`;
  document.querySelector('#metric-context')!.textContent = `${selectedRange.toUpperCase()} / ${selectedService.toUpperCase()}`;
  const chart = document.querySelector('#chart')!;
  chart.innerHTML = points.map((point) => `<i style="height:${Math.max(8, point.p95 / 3.5)}%" title="${escapeHtml(point.timestamp)}: ${escapeHtml(point.p95)} ms"></i>`).join('');
}

function renderTraces() {
  const query = (document.querySelector<HTMLInputElement>('#trace-search')!.value);
  const traces = filterTraces(dataset.traces, query);
  const list = document.querySelector('#trace-list')!;
  list.innerHTML = traces.map((trace) => `<button data-trace="${escapeHtml(trace.id)}" class="${trace.id === selectedTraceId ? 'selected' : ''}"><span>${escapeHtml(trace.id)}</span><b>${escapeHtml(trace.operation)}</b><em>${escapeHtml(trace.duration)} ms</em><i class="${trace.status === 'error' ? 'error' : 'ok'}">${escapeHtml(trace.status)}</i></button>`).join('');
  list.querySelectorAll('[data-trace]').forEach((button) => button.addEventListener('click', () => {
    selectedTraceId = (button as HTMLElement).dataset.trace!;
    renderTraces();
  }));
  const trace = dataset.traces.find((item) => item.id === selectedTraceId) ?? traces[0];
  const detail = document.querySelector('#trace-detail')!;
  if (!trace) {
    detail.innerHTML = '<p>No trace matches the current filter.</p>';
    return;
  }
  const width = Math.max(...trace.spans.map((span) => span.offset + span.duration));
  detail.innerHTML = `<h3>${escapeHtml(trace.operation)}</h3><div class="waterfall">${trace.spans.map((span) => `<div><span>${escapeHtml(span.service)} / ${escapeHtml(span.name)}</span><i style="left:${span.offset / width * 100}%;width:${span.duration / width * 100}%"><b>${escapeHtml(span.duration)} ms</b></i></div>`).join('')}</div>`;
}

function renderLogs() {
  const severity = (document.querySelector<HTMLSelectElement>('#severity')!.value);
  const query = (document.querySelector<HTMLInputElement>('#log-search')!.value);
  const logs = filterLogs(dataset.logs, severity, query);
  document.querySelector('#log-list')!.innerHTML = logs.map((log) => `<article><span class="${log.severity === 'ERROR' ? 'error' : log.severity === 'WARN' ? 'warn' : 'info'}">${escapeHtml(log.severity)}</span><time>${escapeHtml(log.timestamp)}</time><code>${escapeHtml(log.traceId)}</code><p>${escapeHtml(log.message)}</p><details><summary>JSON attributes</summary><pre>${escapeHtml(JSON.stringify(log.attributes, null, 2))}</pre></details></article>`).join('') || '<p class="empty">No logs match the current filters.</p>';
}

document.querySelector<HTMLSelectElement>('#range')!.addEventListener('change', (event) => {
  selectedRange = (event.target as HTMLSelectElement).value as typeof selectedRange;
  renderMetrics();
});
document.querySelector<HTMLSelectElement>('#service')!.addEventListener('change', (event) => {
  selectedService = (event.target as HTMLSelectElement).value;
  renderMetrics();
});
document.querySelector<HTMLInputElement>('#trace-search')!.addEventListener('input', renderTraces);
document.querySelector<HTMLSelectElement>('#severity')!.addEventListener('change', renderLogs);
document.querySelector<HTMLInputElement>('#log-search')!.addEventListener('input', renderLogs);
document.querySelector<HTMLInputElement>('#import')!.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    document.querySelector('#data-state')!.textContent = 'DATA SOURCE UNAVAILABLE';
    alert('Imported telemetry exceeds the 5 MB limit.');
    return;
  }
  try {
    const parsed = parseImportedTelemetry(JSON.parse(await file.text()));
    dataset = parsed;
    selectedTraceId = dataset.traces[0]?.id ?? '';
    document.querySelector('#data-state')!.textContent = dataset.state;
    renderMetrics();
    renderTraces();
    renderLogs();
  } catch (error) {
    document.querySelector('#data-state')!.textContent = 'DATA SOURCE UNAVAILABLE';
    alert(error instanceof Error ? error.message : 'The telemetry dataset could not be imported.');
  }
});

renderMetrics();
renderTraces();
renderLogs();
