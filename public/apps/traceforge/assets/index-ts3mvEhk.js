(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function o(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(t){if(t.ep)return;t.ep=!0;const i=o(t);fetch(t.href,i)}})();const v={state:"DEMONSTRATION DATA",metrics:Array.from({length:24},(a,e)=>({timestamp:`2027-01-01T${String(e).padStart(2,"0")}:00:00Z`,cpu:28+e*7%18,memory:44+e*5%21,requests:620+e*83%440,errors:e===17?8.2:.5+e*3%8/10,p95:180+e*29%160})),traces:[{id:"tr-82ac19",service:"checkout-api",operation:"POST /checkout",duration:428,status:"error",timestamp:"2027-01-01T17:42:12Z",spans:[{name:"gateway",service:"edge",duration:428,offset:0,status:"error"},{name:"authorize",service:"checkout-api",duration:116,offset:18,status:"ok"},{name:"inventory.query",service:"inventory",duration:236,offset:142,status:"error"},{name:"database.query",service:"postgres",duration:184,offset:194,status:"error"}]},{id:"tr-91ef44",service:"catalog-api",operation:"GET /products",duration:94,status:"ok",timestamp:"2027-01-01T17:41:08Z",spans:[{name:"gateway",service:"edge",duration:94,offset:0,status:"ok"},{name:"cache.lookup",service:"catalog-api",duration:22,offset:12,status:"ok"},{name:"database.query",service:"postgres",duration:48,offset:42,status:"ok"}]}],logs:[{timestamp:"2027-01-01T17:42:12Z",severity:"ERROR",service:"inventory",traceId:"tr-82ac19",message:"database query timeout",attributes:{timeout_ms:200,pool:"primary"}},{timestamp:"2027-01-01T17:42:11Z",severity:"WARN",service:"checkout-api",traceId:"tr-82ac19",message:"dependency latency above budget",attributes:{dependency:"inventory",p95_ms:236}},{timestamp:"2027-01-01T17:41:08Z",severity:"INFO",service:"catalog-api",traceId:"tr-91ef44",message:"request completed",attributes:{status:200,duration_ms:94}}]};function h(a,e,o){const s=e==="1h"?6:e==="24h"?24:a.length,t=o==="All services"?1:o==="checkout-api"?1.12:.88;return a.slice(-s).map(i=>({...i,cpu:Math.min(100,i.cpu*t),memory:Math.min(100,i.memory*t),requests:Math.round(i.requests*t),p95:Math.round(i.p95*t)}))}function y(a,e){const o=e.trim().toLowerCase();return o?a.filter(s=>`${s.id} ${s.service} ${s.operation}`.toLowerCase().includes(o)):a}function f(a,e,o){const s=o.trim().toLowerCase();return a.filter(t=>{const i=e==="ALL"||t.severity===e,r=!s||`${t.message} ${t.traceId} ${t.service}`.toLowerCase().includes(s);return i&&r})}function g(a){if(!a||typeof a!="object")throw new Error("The imported dataset must be a JSON object.");const e=a;if(!Array.isArray(e.metrics)||!Array.isArray(e.traces)||!Array.isArray(e.logs))throw new Error("The dataset must contain metrics, traces, and logs arrays.");return{state:"IMPORTED DATA",metrics:e.metrics,traces:e.traces,logs:e.logs}}let n=v,u="24h",m="All services",c=n.traces[0].id;const T=document.querySelector("#app");T.innerHTML=`
  <div class="shell">
    <aside class="sidebar">
      <a class="brand" href="../../index.html"><i>TF</i><span>TRACEFORGE</span></a>
      <nav><a class="active" href="#metrics">Metrics</a><a href="#traces">Traces</a><a href="#logs">Logs</a><a href="#health">Health</a></nav>
      <div class="source"><span>DATA SOURCE</span><strong id="data-state">DEMONSTRATION DATA</strong><p>Generated sample telemetry only. No production backend is connected.</p></div>
    </aside>
    <main>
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
          <div class="chart" id="chart" aria-label="Metric time series"></div>
          <div class="chart-axis"><span>OLDEST</span><span>TIME SERIES</span><span>NEWEST</span></div>
        </section>
        <div class="split">
          <section id="traces" class="panel">
            <div class="panel-head"><span>DISTRIBUTED TRACES</span><input id="trace-search" placeholder="Search trace, service, operation"></div>
            <div id="trace-list" class="trace-list"></div>
            <div id="trace-detail" class="trace-detail"></div>
          </section>
          <section id="logs" class="panel">
            <div class="panel-head"><span>STRUCTURED LOGS</span><select id="severity"><option>ALL</option><option>ERROR</option><option>WARN</option><option>INFO</option></select></div>
            <input id="log-search" class="search" placeholder="Search message, trace ID, or service">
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
`;function l(){const a=h(n.metrics,u,m),e=a.at(-1);document.querySelector("#cpu").textContent=`${e.cpu.toFixed(1)}%`,document.querySelector("#memory").textContent=`${e.memory.toFixed(1)}%`,document.querySelector("#requests").textContent=e.requests.toLocaleString(),document.querySelector("#errors").textContent=`${e.errors.toFixed(2)}%`,document.querySelector("#p95").textContent=`${e.p95} ms`,document.querySelector("#metric-context").textContent=`${u.toUpperCase()} / ${m.toUpperCase()}`;const o=document.querySelector("#chart");o.innerHTML=a.map(s=>`<i style="height:${Math.max(8,s.p95/3.5)}%" title="${s.timestamp}: ${s.p95} ms"></i>`).join("")}function d(){const a=document.querySelector("#trace-search").value,e=y(n.traces,a),o=document.querySelector("#trace-list");o.innerHTML=e.map(r=>`<button data-trace="${r.id}" class="${r.id===c?"selected":""}"><span>${r.id}</span><b>${r.operation}</b><em>${r.duration} ms</em><i class="${r.status}">${r.status}</i></button>`).join(""),o.querySelectorAll("[data-trace]").forEach(r=>r.addEventListener("click",()=>{c=r.dataset.trace,d()}));const s=n.traces.find(r=>r.id===c)??e[0],t=document.querySelector("#trace-detail");if(!s){t.innerHTML="<p>No trace matches the current filter.</p>";return}const i=Math.max(...s.spans.map(r=>r.offset+r.duration));t.innerHTML=`<h3>${s.operation}</h3><div class="waterfall">${s.spans.map(r=>`<div><span>${r.service} / ${r.name}</span><i style="left:${r.offset/i*100}%;width:${r.duration/i*100}%"><b>${r.duration} ms</b></i></div>`).join("")}</div>`}function p(){const a=document.querySelector("#severity").value,e=document.querySelector("#log-search").value,o=f(n.logs,a,e);document.querySelector("#log-list").innerHTML=o.map(s=>`<article><span class="${s.severity.toLowerCase()}">${s.severity}</span><time>${s.timestamp}</time><code>${s.traceId}</code><p>${s.message}</p><details><summary>JSON attributes</summary><pre>${JSON.stringify(s.attributes,null,2)}</pre></details></article>`).join("")||'<p class="empty">No logs match the current filters.</p>'}document.querySelector("#range").addEventListener("change",a=>{u=a.target.value,l()});document.querySelector("#service").addEventListener("change",a=>{m=a.target.value,l()});document.querySelector("#trace-search").addEventListener("input",d);document.querySelector("#severity").addEventListener("change",p);document.querySelector("#log-search").addEventListener("input",p);document.querySelector("#import").addEventListener("change",async a=>{const e=a.target.files?.[0];if(e)try{n=g(JSON.parse(await e.text())),c=n.traces[0]?.id??"",document.querySelector("#data-state").textContent=n.state,l(),d(),p()}catch(o){document.querySelector("#data-state").textContent="DATA SOURCE UNAVAILABLE",alert(o instanceof Error?o.message:"The telemetry dataset could not be imported.")}});l();d();p();
