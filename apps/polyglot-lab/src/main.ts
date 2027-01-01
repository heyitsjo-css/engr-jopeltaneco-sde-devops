import './styles.css';
import './a11y.css';
import { binarySearch, bubbleSortSteps, escapeHtml, graphTraversal, hashTableBuckets, languages, type SortStep } from './domain';

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <a class="skip-link" href="#polyglot-main">Skip to programming laboratory</a>
  <div class="shell"><aside><a class="brand" href="../../index.html"><i>PL</i><span>POLYGLOT LAB</span></a><nav><a class="active" href="#algorithms">Algorithms</a><a href="#systems">Systems</a><a href="#languages">Languages</a><a href="#functional">Functional</a></nav><div class="source"><span>EXECUTION POLICY</span><strong>NO PUBLIC CODE SERVER</strong><p>Browser execution is bounded and local. Other languages are documented or simulated, never falsely executed.</p></div></aside>
  <main id="polyglot-main" tabindex="-1"><header><span>PROGRAMMING & SYSTEMS LABORATORY</span><a href="../../index.html">← Portfolio</a></header><section class="content">
    <div class="heading"><div><span class="kicker">COMPUTER SCIENCE IN PRACTICE</span><h1>Compare ideas. Execute safely.</h1></div><p>Interactive algorithms, systems concepts, language comparisons, and functional programming demonstrations. Execution methods are explicit.</p></div>
    <section id="algorithms" class="panel"><div class="panel-head"><span>ALGORITHM LABORATORY</span><b>REAL BROWSER EXECUTION</b></div><div class="tabs" role="tablist" aria-label="Algorithm demonstrations"><button class="active" role="tab" aria-selected="true" aria-controls="sort-lab" data-lab="sort">Sorting</button><button role="tab" aria-selected="false" aria-controls="search-lab" data-lab="search">Binary search</button><button role="tab" aria-selected="false" aria-controls="graph-lab" data-lab="graph">Graph traversal</button><button role="tab" aria-selected="false" aria-controls="hash-lab" data-lab="hash">Hash table</button></div>
      <div id="sort-lab" class="lab active" role="tabpanel"><div class="lab-copy"><span>BUBBLE SORT</span><h2>Watch comparisons become order.</h2><p>Enter numbers or generate a sample. Each step is executed in the browser.</p><label>Input <input id="sort-input" value="7,3,9,1,5,2"></label><button id="sort-run">Run algorithm</button></div><div id="sort-output" class="bars" aria-live="polite"></div></div>
      <div id="search-lab" class="lab" role="tabpanel" hidden><div class="lab-copy"><span>BINARY SEARCH</span><h2>Eliminate half the search space.</h2><p>Sorted input is searched locally and every visited midpoint is shown.</p><label>Sorted input <input id="search-input" value="2,4,7,9,12,15,18"></label><label>Target <input id="search-target" type="number" value="12"></label><button id="search-run">Run search</button></div><div id="search-output" class="result" aria-live="polite"></div></div>
      <div id="graph-lab" class="lab" role="tabpanel" hidden><div class="lab-copy"><span>BREADTH-FIRST TRAVERSAL</span><h2>Explore neighbors before depth.</h2><p>A small graph is traversed locally using an explicit queue.</p><button id="graph-run">Run traversal</button></div><div id="graph-output" class="graph-output" aria-live="polite"></div></div>
      <div id="hash-lab" class="lab" role="tabpanel" hidden><div class="lab-copy"><span>HASH TABLE DISTRIBUTION</span><h2>See collisions, not just hashes.</h2><p>Keys are hashed into eight buckets using a deterministic demonstration function.</p><label>Keys <input id="hash-input" value="alpha,beta,gamma,delta,epsilon"></label><button id="hash-run">Calculate buckets</button></div><div id="hash-output" class="result" aria-live="polite"></div></div>
    </section>
    <section id="systems" class="panel"><div class="panel-head"><span>MEMORY & SYSTEMS CONCEPTS</span><b>SIMULATED VISUALIZATION</b></div><div class="systems-grid"><article><span>STACK</span><h3>Ordered, scoped, predictable.</h3><p>Local variables and call frames are added and removed in LIFO order. A browser visualization cannot reproduce a target runtime exactly.</p></article><article><span>HEAP</span><h3>Explicit lifetime and ownership.</h3><p>Heap allocation is modeled through explicit acquire/release boundaries; it is a conceptual view, not a memory profiler.</p></article><article><span>CONCURRENCY</span><h3>Independent work, shared state.</h3><p>Tasks can progress concurrently, but shared state needs synchronization and clear ownership.</p></article></div></section>
    <section id="languages" class="panel"><div class="panel-head"><span>LANGUAGE COMPARISON</span><b>VERIFIED STATUS / EXECUTION METHOD</b></div><div id="language-list"></div></section>
    <section id="functional" class="panel"><div class="panel-head"><span>FUNCTIONAL PROGRAMMING</span><b>REAL BROWSER EXECUTION</b></div><div class="functional-grid"><article><span>PURE FUNCTION</span><pre>const total = xs => xs.reduce((a,b)=>a+b,0)</pre><p>No mutation. Same input produces the same output.</p></article><article><span>COMPOSITION</span><pre>const byTwo = x => x * 2
const addOne = x => x + 1
const result = [1,2,3].map(x => addOne(byTwo(x)))</pre><p>Small transformations compose into a readable pipeline.</p></article><article><span>PATTERN MATCHING</span><pre>const status = result =>
  result.ok ? 'success' : 'failure'</pre><p>This JavaScript example illustrates explicit result handling, not every language's syntax.</p></article></div></section>
    <div class="blood-note"><strong>BLOOD — VERIFIED RESEARCH COMPILER</strong><p>Official repository: <a href="https://github.com/jkindrix/blood" target="_blank" rel="noreferrer" aria-label="jkindrix/blood (new tab) ↗">jkindrix/blood (new tab) ↗</a>. The repository identifies Blood as a pre-release research compiler, not production-ready. Its README documents partial effects, memory safety, multiple dispatch, concurrency, and content-addressing support. Browser execution is therefore not claimed; the language is presented as a code walkthrough and research status.</p></div>
    <footer>POLYGLOT LAB · SAFE LOCAL EXECUTION · CONCEPTUAL VISUALIZATIONS LABELLED</footer>
  </section></main></div>
`;

const labButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-lab]')];
labButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectLab(button));
  button.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    labButtons[(index + offset + labButtons.length) % labButtons.length].focus();
  });
});

function selectLab(button: HTMLButtonElement) {
  labButtons.forEach((item) => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll<HTMLElement>('.lab').forEach((panel) => {
    const active = panel.id === `${button.dataset.lab}-lab`;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
}

document.querySelector('#sort-run')!.addEventListener('click', () => {
  const values = (document.querySelector<HTMLInputElement>('#sort-input')!.value).split(',').map(Number).filter(Number.isFinite);
  let steps: SortStep[];
  try {
    steps = bubbleSortSteps(values);
  } catch (error) {
    document.querySelector('#sort-output')!.textContent = error instanceof Error ? error.message : 'Invalid sort input.';
    return;
  }
  const output = document.querySelector('#sort-output')!;
  output.replaceChildren();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const step = steps.at(-1)!;
    output.innerHTML = step.values.map((value) => `<i style="height:${Math.max(12, value * 8)}px"><span>${value}</span></i>`).join('');
    return;
  }
  let index = 0;
  const timer = window.setInterval(() => {
    const step = steps[index];
    output.innerHTML = step.values.map((value, position) => `<i style="height:${Math.max(12, value * 8)}px" class="${step.comparing?.includes(position) ? 'active' : ''}"><span>${value}</span></i>`).join('');
    index += 1;
    if (index >= steps.length) window.clearInterval(timer);
  }, 90);
});

document.querySelector('#search-run')!.addEventListener('click', () => {
  const values = (document.querySelector<HTMLInputElement>('#search-input')!.value).split(',').map(Number).filter(Number.isFinite);
  const target = Number((document.querySelector<HTMLInputElement>('#search-target')!.value));
  let visited: number[];
  try {
    visited = binarySearch(values, target);
  } catch (error) {
    document.querySelector('#search-output')!.textContent = error instanceof Error ? error.message : 'Invalid search input.';
    return;
  }
  document.querySelector('#search-output')!.innerHTML = `<strong>Visited midpoint values</strong><p>${visited.join(' → ') || 'No values'}</p><em>${visited.at(-1) === target ? 'TARGET FOUND' : 'TARGET NOT FOUND'}</em>`;
});

document.querySelector('#graph-run')!.addEventListener('click', () => {
  const graph = { A: ['B', 'C'], B: ['D'], C: ['E'], D: [], E: ['F'], F: [] };
  document.querySelector('#graph-output')!.innerHTML = graphTraversal('A', graph).map((node) => `<span>${node}</span>`).join('<i>→</i>');
});

document.querySelector('#hash-run')!.addEventListener('click', () => {
  const keys = (document.querySelector<HTMLInputElement>('#hash-input')!.value).split(',').map((key) => key.trim()).filter(Boolean);
  let buckets: number[];
  try {
    buckets = hashTableBuckets(keys);
  } catch (error) {
    document.querySelector('#hash-output')!.textContent = error instanceof Error ? error.message : 'Invalid hash input.';
    return;
  }
  document.querySelector('#hash-output')!.innerHTML = keys.map((key, index) => `<div><strong>${escapeHtml(key)}</strong><span>bucket ${escapeHtml(buckets[index])}</span></div>`).join('');
});

document.querySelector('#language-list')!.innerHTML = languages.map((language) => `<article><div><strong>${escapeHtml(language.name)}</strong><span>${escapeHtml(language.role)}</span></div><dl><dt>TYPE SYSTEM</dt><dd>${escapeHtml(language.typeSystem)}</dd><dt>MEMORY</dt><dd>${escapeHtml(language.memory)}</dd><dt>EXECUTION</dt><dd>${escapeHtml(language.execution)}</dd><dt>STATUS</dt><dd>${escapeHtml(language.status)}</dd></dl><a href="${escapeHtml(language.source)}" target="_blank" rel="noreferrer" aria-label="Official source (new tab) for ${escapeHtml(language.name)}">Official source (new tab) ↗</a></article>`).join('');
