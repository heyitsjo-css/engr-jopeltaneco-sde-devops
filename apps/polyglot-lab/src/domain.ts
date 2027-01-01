export type ExecutionMethod = 'REAL BROWSER EXECUTION' | 'PRECOMPILED DEMONSTRATION' | 'CODE WALKTHROUGH' | 'SIMULATED VISUALIZATION' | 'NOT SUPPORTED';

export function escapeHtml(value: unknown): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export interface LanguageRecord {
  name: string;
  role: string;
  typeSystem: string;
  memory: string;
  execution: ExecutionMethod;
  status: string;
  source: string;
}

export const languages: LanguageRecord[] = [
  { name: 'TypeScript', role: 'Typed application systems', typeSystem: 'Structural + gradual', memory: 'Garbage collected', execution: 'REAL BROWSER EXECUTION', status: 'Hands-on', source: 'https://www.typescriptlang.org/' },
  { name: 'Python', role: 'Data and automation', typeSystem: 'Dynamic', memory: 'Garbage collected', execution: 'CODE WALKTHROUGH', status: 'Hands-on', source: 'https://www.python.org/' },
  { name: 'Rust', role: 'Systems and memory safety', typeSystem: 'Static ownership', memory: 'Ownership + RAII', execution: 'CODE WALKTHROUGH', status: 'Exploring', source: 'https://www.rust-lang.org/' },
  { name: 'Go', role: 'Concurrent services', typeSystem: 'Static', memory: 'Garbage collected', execution: 'CODE WALKTHROUGH', status: 'Exploring', source: 'https://go.dev/' },
  { name: 'Zig', role: 'Low-level systems', typeSystem: 'Static', memory: 'Manual / explicit', execution: 'NOT SUPPORTED', status: 'Evaluating', source: 'https://ziglang.org/' },
  { name: 'Gleam', role: 'Typed functional systems', typeSystem: 'Static functional', memory: 'Runtime managed', execution: 'NOT SUPPORTED', status: 'Evaluating', source: 'https://gleam.run/' },
  { name: 'Elixir', role: 'Concurrent fault-tolerant systems', typeSystem: 'Dynamic functional', memory: 'BEAM managed', execution: 'NOT SUPPORTED', status: 'Evaluating', source: 'https://elixir-lang.org/' },
  { name: 'Kotlin', role: 'Typed JVM and multiplatform', typeSystem: 'Static', memory: 'Runtime managed', execution: 'NOT SUPPORTED', status: 'Evaluating', source: 'https://kotlinlang.org/' },
  { name: 'Blood', role: 'Research systems language', typeSystem: 'Static research compiler', memory: 'Generational references + partial ownership model', execution: 'CODE WALKTHROUGH', status: 'Pre-release research compiler', source: 'https://github.com/jkindrix/blood' },
];

export interface SortStep {
  values: number[];
  comparing: [number, number] | null;
}

export function bubbleSortSteps(input: number[]): SortStep[] {
  if (input.length > 12) throw new Error('Sorting visualization accepts at most 12 values.');
  const values = [...input];
  const steps: SortStep[] = [{ values: [...values], comparing: null }];
  for (let i = 0; i < values.length - 1; i += 1) {
    for (let j = 0; j < values.length - i - 1; j += 1) {
      steps.push({ values: [...values], comparing: [j, j + 1] });
      if (values[j] > values[j + 1]) {
        [values[j], values[j + 1]] = [values[j + 1], values[j]];
        steps.push({ values: [...values], comparing: [j, j + 1] });
      }
    }
  }
  steps.push({ values: [...values], comparing: null });
  return steps;
}

export function binarySearch(values: number[], target: number): number[] {
  if (values.length > 500) throw new Error('Binary search accepts at most 500 values.');
  const sorted = [...values].sort((a, b) => a - b);
  const visited: number[] = [];
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    visited.push(sorted[middle]);
    if (sorted[middle] === target) return visited;
    if (sorted[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return visited;
}

export function graphTraversal(start: string, graph: Record<string, string[]>): string[] {
  if (Object.keys(graph).length > 100) throw new Error('Graph visualization accepts at most 100 nodes.');
  const visited = new Set<string>();
  const queue = [start];
  const order: string[] = [];
  while (queue.length) {
    const node = queue.shift()!;
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    queue.push(...(graph[node] ?? []).filter((neighbor) => !visited.has(neighbor)));
  }
  return order;
}

export function hashTableBuckets(keys: string[], bucketCount = 8): number[] {
  if (keys.length > 50) throw new Error('Hash-table visualization accepts at most 50 keys.');
  return keys.map((key) => [...key].reduce((hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0, 0) % bucketCount);
}
