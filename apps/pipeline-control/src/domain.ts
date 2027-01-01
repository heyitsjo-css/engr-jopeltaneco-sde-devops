export type DataState = 'LIVE DATA' | 'DEMONSTRATION DATA' | 'NOT CONNECTED' | 'UNKNOWN' | 'DATA SOURCE UNAVAILABLE';
export type Conclusion = 'success' | 'failure' | 'cancelled' | 'skipped' | 'unknown';

export function escapeHtml(value: unknown): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export interface WorkflowRun {
  id: number;
  name: string;
  status: string;
  conclusion: Conclusion;
  branch: string;
  sha: string;
  event: string;
  createdAt: string;
  updatedAt: string;
  htmlUrl: string;
  jobs: WorkflowJob[];
}

export interface WorkflowJob {
  id: number;
  name: string;
  status: string;
  conclusion: Conclusion;
  startedAt: string;
  completedAt: string;
  htmlUrl: string;
  steps: Array<{ name: string; status: string; conclusion: Conclusion }>;
}

export interface ReleaseRecord {
  tag: string;
  name: string;
  publishedAt: string;
  url: string;
  commit: string;
}

export interface PipelineDataset {
  state: DataState;
  repository: string;
  runs: WorkflowRun[];
  releases: ReleaseRecord[];
}

const repositoryCache = new Map<string, { expiresAt: number; value: PipelineDataset }>();

export const stageDefinitions = [
  { name: 'SOURCE', purpose: 'Identify the reviewed commit, branch, trigger, and release context.', inputs: 'Commit + event', outputs: 'Immutable revision', control: 'Branch protection and review policy' },
  { name: 'BUILD', purpose: 'Restore dependencies and produce a deterministic application artifact.', inputs: 'Locked dependencies', outputs: 'Build artifact', control: 'Pinned toolchain and reproducible install' },
  { name: 'UNIT TESTS', purpose: 'Verify domain behavior and component contracts.', inputs: 'Source + test cases', outputs: 'Test report', control: 'Required passing suite' },
  { name: 'INTEGRATION TESTS', purpose: 'Verify interaction across application boundaries.', inputs: 'Built application', outputs: 'Integration report', control: 'Real failure-path coverage' },
  { name: 'SAST', purpose: 'Find insecure code patterns before release.', inputs: 'Source tree', outputs: 'Findings', control: 'Blocking policy for introduced high findings' },
  { name: 'SECRET SCANNING', purpose: 'Detect credentials or sensitive values in source and history.', inputs: 'Repository content', outputs: 'Secret findings', control: 'Block credential exposure' },
  { name: 'DEPENDENCY SCANNING', purpose: 'Identify vulnerable or unsupported dependencies.', inputs: 'Lockfile + manifest', outputs: 'Vulnerability report', control: 'Severity and age policy' },
  { name: 'CONTAINER SCANNING', purpose: 'Inspect container layers and runtime configuration.', inputs: 'Container image', outputs: 'Image findings', control: 'Base image and severity policy' },
  { name: 'SBOM', purpose: 'Create a traceable inventory of components and relationships.', inputs: 'Build + dependency graph', outputs: 'CycloneDX/SPDX document', control: 'Artifact provenance correlation' },
  { name: 'SECURITY GATES', purpose: 'Combine quality and security evidence before promotion.', inputs: 'All prior reports', outputs: 'Promotion decision', control: 'Explicit pass/fail ownership' },
  { name: 'DEPLOYMENT', purpose: 'Publish the reviewed immutable artifact to a controlled environment.', inputs: 'Approved artifact', outputs: 'Environment revision', control: 'Protected environment and rollback path' },
  { name: 'HEALTH VERIFICATION', purpose: 'Validate public health, errors, latency, and dependency recovery.', inputs: 'Deployed revision', outputs: 'Release health result', control: 'Synthetic checks and SLO evidence' },
] as const;

export const demonstrationDataset: PipelineDataset = {
  state: 'DEMONSTRATION DATA',
  repository: 'example/platform',
  runs: [
    {
      id: 1042,
      name: 'CI / Quality',
      status: 'completed',
      conclusion: 'success',
      branch: 'main',
      sha: '8ad71c4',
      event: 'push',
      createdAt: '2027-01-01T04:10:00Z',
      updatedAt: '2027-01-01T04:12:18Z',
      htmlUrl: 'https://github.com/example/platform/actions/runs/1042',
      jobs: [
        { id: 1, name: 'quality', status: 'completed', conclusion: 'success', startedAt: '2027-01-01T04:10:10Z', completedAt: '2027-01-01T04:12:18Z', htmlUrl: 'https://github.com/example/platform/actions/runs/1042', steps: [{ name: 'Lint', status: 'completed', conclusion: 'success' }, { name: 'Type check', status: 'completed', conclusion: 'success' }, { name: 'Build', status: 'completed', conclusion: 'success' }] },
      ],
    },
    {
      id: 1041,
      name: 'CI / Quality',
      status: 'completed',
      conclusion: 'failure',
      branch: 'feature/rate-limit',
      sha: '3bc92ef',
      event: 'pull_request',
      createdAt: '2027-01-01T03:20:00Z',
      updatedAt: '2027-01-01T03:21:42Z',
      htmlUrl: 'https://github.com/example/platform/actions/runs/1041',
      jobs: [
        { id: 2, name: 'quality', status: 'completed', conclusion: 'failure', startedAt: '2027-01-01T03:20:10Z', completedAt: '2027-01-01T03:21:42Z', htmlUrl: 'https://github.com/example/platform/actions/runs/1041', steps: [{ name: 'Lint', status: 'completed', conclusion: 'success' }, { name: 'Unit tests', status: 'completed', conclusion: 'failure' }, { name: 'Build', status: 'completed', conclusion: 'skipped' }] },
      ],
    },
  ],
  releases: [{ tag: 'v1.18.4', name: 'Reliability release', publishedAt: '2027-01-01T04:13:00Z', url: 'https://github.com/example/platform/releases/v1.18.4', commit: '8ad71c4' }],
};

function parseRun(run: Record<string, unknown>, jobs: WorkflowJob[]): WorkflowRun {
  return {
    id: Number(run.id),
    name: String(run.name ?? run.display_title ?? 'Workflow'),
    status: String(run.status ?? 'unknown'),
    conclusion: (['success', 'failure', 'cancelled', 'skipped'].includes(String(run.conclusion)) ? run.conclusion : 'unknown') as Conclusion,
    branch: String(run.head_branch ?? 'unknown'),
    sha: String(run.head_sha ?? 'unknown'),
    event: String(run.event ?? 'unknown'),
    createdAt: String(run.created_at ?? ''),
    updatedAt: String(run.updated_at ?? ''),
    htmlUrl: String(run.html_url ?? ''),
    jobs,
  };
}

export async function fetchPublicRepository(owner: string, repo: string, fetchImpl: typeof fetch = fetch): Promise<PipelineDataset> {
  const normalizedOwner = owner.trim();
  const normalizedRepo = repo.trim();
  if (!/^[A-Za-z0-9_.-]+$/.test(normalizedOwner) || !/^[A-Za-z0-9_.-]+$/.test(normalizedRepo)) throw new Error('Repository owner and name must use GitHub identifier characters.');
  const cacheKey = `${normalizedOwner}/${normalizedRepo}`;
  const cached = repositoryCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.value;
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Pipeline-Control-Portfolio' };
  const request = async (url: string) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    try {
      return await fetchImpl(url, { headers, signal: controller.signal });
    } finally {
      clearTimeout(timeout);
    }
  };
  const runsResponse = await request(`https://api.github.com/repos/${normalizedOwner}/${normalizedRepo}/actions/runs?per_page=10`);
  if (runsResponse.status === 429) throw new Error('GitHub API rate limit reached. Retry after the indicated reset time or use demonstration data.');
  if (runsResponse.status === 403) throw new Error('GitHub API denied the request. Check repository visibility and rate-limit state.');
  if (!runsResponse.ok) throw new Error(`GitHub workflow request failed (${runsResponse.status}).`);
  const runsPayload = await runsResponse.json() as { workflow_runs?: Record<string, unknown>[] };
  const runs = await Promise.all((runsPayload.workflow_runs ?? []).slice(0, 5).map(async (run) => {
    const runId = Number(run.id);
    const jobsResponse = await request(`https://api.github.com/repos/${normalizedOwner}/${normalizedRepo}/actions/runs/${runId}/jobs?per_page=50`);
    if (jobsResponse.status === 429) throw new Error('GitHub API rate limit reached while retrieving jobs.');
    if (jobsResponse.status === 403) throw new Error('GitHub API denied the jobs request.');
    if (!jobsResponse.ok) throw new Error(`GitHub jobs request failed (${jobsResponse.status}).`);
    const jobsPayload = await jobsResponse.json() as { jobs?: Array<Record<string, unknown>> };
    const jobs: WorkflowJob[] = (jobsPayload.jobs ?? []).map((job) => ({
      id: Number(job.id),
      name: String(job.name ?? 'Job'),
      status: String(job.status ?? 'unknown'),
      conclusion: (['success', 'failure', 'cancelled', 'skipped'].includes(String(job.conclusion)) ? job.conclusion : 'unknown') as Conclusion,
      startedAt: String(job.started_at ?? ''),
      completedAt: String(job.completed_at ?? ''),
      htmlUrl: String(job.html_url ?? ''),
      steps: Array.isArray(job.steps) ? job.steps.map((step) => {
        const item = step as Record<string, unknown>;
        return { name: String(item.name ?? 'Step'), status: String(item.status ?? 'unknown'), conclusion: (['success', 'failure', 'cancelled', 'skipped'].includes(String(item.conclusion)) ? item.conclusion : 'unknown') as Conclusion };
      }) : [],
    }));
    return parseRun(run, jobs);
  }));
  const releasesResponse = await request(`https://api.github.com/repos/${normalizedOwner}/${normalizedRepo}/releases?per_page=10`);
  if (releasesResponse.status === 429) throw new Error('GitHub API rate limit reached while retrieving releases.');
  if (releasesResponse.status === 403) throw new Error('GitHub API denied the releases request.');
  if (!releasesResponse.ok) throw new Error(`GitHub releases request failed (${releasesResponse.status}).`);
  const releasesPayload = await releasesResponse.json() as Array<Record<string, unknown>>;
  const releases: ReleaseRecord[] = releasesPayload.map((release) => ({
    tag: String(release.tag_name ?? 'unknown'),
    name: String(release.name ?? release.tag_name ?? 'Release'),
    publishedAt: String(release.published_at ?? ''),
    url: String(release.html_url ?? ''),
    commit: String(release.target_commitish ?? 'unknown'),
  }));
  const result = { state: 'LIVE DATA', repository: `${normalizedOwner}/${normalizedRepo}`, runs, releases } as PipelineDataset;
  repositoryCache.set(cacheKey, { expiresAt: Date.now() + 60_000, value: result });
  return result;
}
