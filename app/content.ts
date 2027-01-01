export type Project = {
  slug: string;
  name: string;
  classification: string;
  status: string;
  summary: string;
  problem: string;
  stack: string[];
  architecture: string[];
  decisions: string[];
  evidence: string[];
  limitations: string;
  concepts: string[];
  domains: string[];
  technologies: string[];
  appHref?: string;
};

export const projects: Project[] = [
  {
    slug: 'storesync',
    name: 'StoreSync',
    classification: 'Personal project',
    status: 'Portfolio project · December 2026 · fictional stores and synthetic data',
    summary: 'A POS integration and financial reconciliation system for signed REST intake, legacy file imports, nightly SQL settlement, and ERP/bank outputs.',
    problem: 'New tills post sales immediately while older stores submit XML or CSV batches. Every store must reconcile against its Z-report before sales are posted to the ERP or settlement reaches the bank.',
    stack: ['C# 12', '.NET 8', 'ASP.NET Core Minimal API', 'SQL Server', 'Dapper', 'xUnit'],
    architecture: ['HMAC-signed REST intake', 'XML/XSD and RFC 4180 CSV validation', 'SHA-256 file deduplication', 'Set-based SQL settlement', 'Independent C# reconciliation', 'ERP journal and bank settlement export'],
    decisions: ['Timestamped HMAC-SHA256 requests reduce replay risk.', 'Idempotency returns a harmless duplicate response while conflicting content is refused.', 'SQL settlement is followed by an independent C# recomputation before posting.', 'Full card numbers are rejected; only tokens and masked values are retained.', 'AES-256-GCM protects authorization codes at rest.'],
    evidence: ['1,689 lines of application code', '615 lines of tests', '185-line SQL schema', '6 commits', '57 automated tests passing'],
    limitations: 'The Oracle exporter compiles but was not verified against a live Oracle database. The demonstration uses the CSV exporter.',
    concepts: ['HMAC authentication', 'Replay protection', 'Idempotency', 'SQL reconciliation', 'AES-256-GCM', 'Failure-path testing'],
    domains: ['Backend engineering', 'Application security', 'Systems programming', 'Testing'],
    technologies: ['C#', '.NET', 'SQL'],
  },
  {
    slug: 'reroute',
    name: 'Reroute',
    classification: 'Personal prototype',
    status: 'Prototype · November 2026 · fictional carriers and synthetic data',
    summary: 'An airline disruption rebooking agent constrained by typed tools, deterministic policy, human approval, and append-only audit.',
    problem: 'Flight disruption rebooking must balance passenger constraints, scarce seats, cost, family groups, special-service codes, connection risk, and the duty manager’s authority.',
    stack: ['Python 3.12', 'FastAPI', 'Pydantic', 'httpx', 'pytest'],
    architecture: ['Domain and seat inventory', 'Deterministic policy engine', 'Permissioned typed tools', 'Model adapters and guardrails', 'Human approval queue', 'Hash-chained audit log'],
    decisions: ['The model recommends; typed tools and policy gates determine whether an action may execute.', 'Sensitive or costly cases remain held for human approval.', 'Audit entries are append-only and hash-chained.', 'Independent evaluation re-checks final state rather than trusting planner output.'],
    evidence: ['1,624 lines of application code', '555 lines of tests', '71 automated tests', '16 evaluation scenarios', '0 hard-rule violations in documented evaluations'],
    limitations: 'Fictional passenger outcomes and percentages describe the demo only. The prototype is not connected to an airline system.',
    concepts: ['Tool calling', 'Human-in-the-loop', 'Deterministic policy gates', 'Bounded autonomy', 'Audit trails', 'Evaluation engineering'],
    domains: ['AI systems', 'Backend engineering', 'Testing'],
    technologies: ['Python'],
  },
  {
    slug: 'journi',
    name: 'Journi',
    classification: 'Personal project',
    status: 'Feature-complete · not yet deployed',
    summary: 'A mobile-first Philippine trip planner combining deterministic itinerary constraints with validated assistant actions.',
    problem: 'A useful trip plan must reconcile geography, opening hours, meals, reservations, flight times, transportation modes, and budget while remaining understandable and reversible.',
    stack: ['React 19', 'TypeScript', 'Zustand', 'Leaflet', 'Google Maps', 'Vite PWA', 'Vitest'],
    architecture: ['Deterministic area grouping', 'Route ordering', 'Constraint scheduling', 'Transport cost comparison', 'Validated action set', 'Local-first planner'],
    decisions: ['The built-in rule parser is the default and sends nothing off-device.', 'Hosted or local models are opt-in.', 'Model output is translated into a fixed validated action set before UI mutation.', 'Undo preserves user control over assistant changes.'],
    evidence: ['36 documented passing tests', 'About 20 validated assistant actions', 'Local-first default execution'],
    limitations: 'The project is feature-complete but not deployed.',
    concepts: ['Local-first AI', 'Validated actions', 'Constraint programming', 'PWA architecture', 'State management'],
    domains: ['Frontend engineering', 'AI systems', 'Systems programming'],
    technologies: ['React', 'TypeScript'],
  },
  {
    slug: 'codebase-onboarding',
    name: 'Codebase Onboarding Agent',
    classification: 'Personal project',
    status: 'Working local tool',
    summary: 'A local-first repository assistant that indexes explicitly selected workspaces, grounds answers in cited excerpts, and builds role-based onboarding missions.',
    problem: 'Developers entering an unfamiliar repository need reliable navigation, cited answers, dependency context, and a safe first-contribution path.',
    stack: ['TypeScript', 'Node.js 22', 'Fastify', 'SQLite', 'Zod', 'TypeScript Compiler API', 'Docker'],
    architecture: ['Explicit workspace index', 'File filtering and chunking', 'Symbol extraction', 'BM25 and optional vectors', 'Citation-grounded answers', 'Import dependency graph', 'Flight Plan missions'],
    decisions: ['Only configured workspaces are indexed.', 'Generated and binary files are skipped.', 'Answers may cite only retrieved excerpts.', 'The graph becomes role-specific onboarding rather than a generic repository dump.', 'Readiness checking is deterministic.'],
    evidence: ['3,108 lines of TypeScript', '23 documented tests', 'Example run: 50 files', '81 searchable chunks', '123 import relationships'],
    limitations: 'Generated answers are disabled without a configured model; indexing, retrieval, graph, and missions remain local.',
    concepts: ['BM25', 'Vector search', 'Cited RAG', 'Dependency graphs', 'Local-first AI', 'Static analysis'],
    domains: ['AI systems', 'Backend engineering', 'Systems programming'],
    technologies: ['TypeScript'],
  },
  {
    slug: 'rag-documentation',
    name: 'RAG Documentation Assistant',
    classification: 'Personal project',
    status: 'Backend complete · frontend and deployment in progress',
    summary: 'A document-grounded question answering system that cites sources or explicitly returns “not found.”',
    problem: 'Answers about uploaded documents must not invent citations or become vulnerable to instructions embedded inside the documents.',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'OpenAI text-embedding-3-small', 'Anthropic Claude', 'React', 'TypeScript', 'pytest'],
    architecture: ['Validated document ingestion', 'Chunking', 'Embedding generation', 'Vector retrieval', 'Similarity threshold', 'Prompt isolation', 'Cited answer or not-found'],
    decisions: ['File type and size are validated before processing.', 'Similarity below threshold returns not found without a model call.', 'Retrieved text is treated as untrusted data.', 'Tests mock model, embeddings, and vector store for offline execution.'],
    evidence: ['Backend complete', 'Offline test suite', 'Cited answer or not-found requirement'],
    limitations: 'Frontend and deployment remain in progress.',
    concepts: ['RAG', 'Embeddings', 'Vector databases', 'Prompt injection defense', 'Similarity thresholds', 'Citation grounding'],
    domains: ['AI systems', 'Backend engineering'],
    technologies: ['Python', 'React', 'TypeScript'],
  },
  {
    slug: 'praxisgraph',
    name: 'PraxisGraph',
    classification: 'Personal research project',
    status: 'Pre-alpha',
    summary: 'A repository analysis tool that separates facts, inferences, and recommendations with evidence and confidence.',
    problem: 'Repository summaries often blur observed facts with model-generated interpretation and recommendations.',
    stack: ['Python 3.12'],
    architecture: ['Safe repository traversal', 'Static parsers', 'Rule-based fact extraction', 'Evidence and confidence labels', 'Technology and architecture inventory', 'Bounded model synthesis'],
    decisions: ['The analysed code is never executed.', 'Sensitive and binary files are excluded.', 'Symlinks fail closed.', 'A model may add only bounded synthesis above parser/rule facts.', 'Claims are labelled fact, inference, or recommendation.'],
    evidence: ['Working inventory slice', 'Strict mypy', 'Ruff', 'Architecture tests', 'Windows/Linux CI'],
    limitations: 'Pre-alpha; the working slice is limited and no claim of full repository understanding is made.',
    concepts: ['Static analysis', 'Evidence modeling', 'Fail-closed traversal', 'Fact versus inference', 'Bounded AI synthesis'],
    domains: ['AI systems', 'Systems programming', 'Architecture'],
    technologies: ['Python'],
  },
];

export const professionalCaseStudies = [
  {
    slug: 'airline-distribution',
    title: 'Airline distribution engineering',
    role: 'Software Development Engineer',
    context: 'C#/.NET airline retailing and distribution across flight shopping, booking, order servicing, payments, and notifications.',
    story: 'The work required both feature delivery and operational reasoning: APIs had to integrate reservation flows, survive partial failure, remain observable, and support disruption/re-accommodation scenarios.',
    evidence: ['40+ features, enhancements, and defect fixes', 'Reservation API migration planning', 'Flight-disruption and re-accommodation scenarios', 'Resiliency and automated tests', '100% coverage on newly created components'],
  },
  {
    slug: 'team-security-champion',
    title: 'Team Security Champion',
    role: 'Concurrent role',
    context: 'Secure Development Lifecycle coordination, vulnerability remediation, dependency security, secure logging, and risk communication.',
    story: 'The default dependency automation was constrained by a one-hour limit, duplicate pull requests, and missed transitive vulnerabilities. A custom Azure DevOps pipeline replaced that path with bounded, authenticated, classified, and reportable dependency work.',
    evidence: ['300 projects across 7 solutions', 'Approximately 12 minutes', 'Weekly execution', 'Private package-feed authentication', '17 open dependency vulnerabilities to 0 in the first pipeline run', '6 security fixes', '29 safe dependency updates'],
  },
  {
    slug: 'aks-reliability',
    title: 'AKS reliability investigation',
    role: 'Production investigation',
    context: 'A suspected pod memory leak required separating application growth from normal runtime reuse.',
    story: 'Observed workload behavior informed HPA and memory request/limit tuning. Normal memory reuse was distinguished from a genuine leak, and capacity settings were changed based on evidence rather than assumption.',
    evidence: ['Observed pod memory: approximately 900–1,000 MB', 'Observed post-tuning range: approximately 500–600 MB', 'HPA and resource settings adjusted'],
  },
];

export const employerProjects: Project[] = [
  {
    slug: 'support-portal',
    name: 'Production Support Portal',
    classification: 'Employer engineering project',
    status: 'In production · used daily',
    summary: 'A centralized incident investigation workspace for operational tools used during airline-distribution support.',
    problem: 'Support engineers repeatedly switched among Splunk, Dynatrace, ServiceNow, Grafana, and Azure and re-entered incident context.',
    stack: ['Next.js 15', 'TypeScript', 'Tailwind', '.NET 9 Web API', 'Clean Architecture', 'EF Core', 'SQLite', 'SignalR', 'Docker', 'Azure Container Apps', 'Azure Pipelines', 'Entra ID'],
    architecture: ['Unified investigation workspace', 'Server-rendered tool registry', 'Context-aware deep links', 'Background polling', 'Last-known-good state', 'Admin configuration history'],
    decisions: ['Every value is encoded and external URLs are checked against a host allow-list.', 'Failed sources retain last-good data rather than mock data.', 'Configuration changes are admin-limited and audited.', 'The API is reachable only from inside its container.'],
    evidence: ['Sole developer and operator', '137 commits', '183 backend tests', '88 frontend tests', '10 architecture decision records', '78 tasks closed with validation notes'],
    limitations: 'Internal code, identifiers, customers, URLs, and employer architecture details are omitted.',
    concepts: ['Last-known-good data', 'Allow-listed deep links', 'Polling and timeouts', 'Clean Architecture', 'CSP', 'Audit history'],
    domains: ['Frontend engineering', 'Backend engineering', 'Architecture', 'Application security', 'DevOps'],
    technologies: ['TypeScript', '.NET', 'Azure', 'Docker'],
  },
  {
    slug: 'ndc-studio',
    name: 'NDC Test Setup Studio',
    classification: 'Employer engineering project',
    status: 'Internal tool · team version on Azure',
    summary: 'A Roslyn-powered test catalog, scenario playground, worker runner, and C# regression-test generator.',
    problem: 'QA teams needed to inspect test data, adjust scenarios, run allowed tests, and export C# tests without editing in Visual Studio.',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'Blazor', 'Roslyn', 'xUnit', 'Azure Container Apps', 'Azure Key Vault', 'Docker', 'PowerShell'],
    architecture: ['Roslyn source catalog', 'Dynamic scenario forms', 'Fresh worker process', 'C# test generation', 'Branch/build integration', 'Team shared library'],
    decisions: ['Roslyn indexes source without modifying it.', 'A fresh process handles static framework configuration.', 'Only allow-listed environments are available.', 'Credentials are secret names rather than values.', 'Production hosts are refused.'],
    evidence: ['Sole developer', 'Approximately 14,400 lines of C#/Razor', '106 files', '53 unit test methods', 'Eight documented commits'],
    limitations: 'Public screenshots are mock-ups with sample data. Employer code and internal identifiers remain private.',
    concepts: ['Roslyn static analysis', 'Worker-process isolation', 'Dynamic forms', 'Environment allow-listing', 'Secure credentials', 'Execution limits'],
    domains: ['Backend engineering', 'Systems programming', 'Architecture', 'Application security', 'Testing'],
    technologies: ['C#', '.NET', 'Azure', 'Docker'],
  },
];

export const concepts = [
  { category: 'APPLICATION SECURITY', name: 'HMAC authentication', definition: 'A keyed message authentication code that proves request integrity and authenticity.', application: 'StoreSync signs timestamped REST requests.', mechanism: 'The sender computes a keyed digest over canonical request data; the receiver recomputes it with the store key.', tradeoff: 'Key distribution and replay-window policy remain operational requirements.', verification: 'Wrong-key, retry, replay, and conflict tests.' },
  { category: 'APPLICATION SECURITY', name: 'Idempotency', definition: 'Repeated execution of the same operation produces the same external outcome.', application: 'StoreSync duplicate-sale handling.', mechanism: 'Stable transaction IDs are checked against stored content and outcome.', tradeoff: 'It requires durable identity and conflict semantics.', verification: 'Duplicate, changed-resend, and conflict tests.' },
  { category: 'DISTRIBUTED SYSTEMS', name: 'Last-known-good data', definition: 'A system retains the last valid observation when a live source becomes unavailable.', application: 'Production Support Portal live-signal handling.', mechanism: 'Polling records health state and retains the latest successful source snapshot.', tradeoff: 'Stale data must remain visibly timestamped and health-labelled.', verification: 'Source-failure and recovery tests.' },
  { category: 'AI SYSTEM ENGINEERING', name: 'Tool calling', definition: 'A model expresses structured requests that are executed only through explicit, typed capabilities.', application: 'Reroute and bounded AI actions.', mechanism: 'Typed schemas and policy gates validate model intent before side effects.', tradeoff: 'The tool surface must remain narrow enough to review.', verification: 'Policy and evaluation suites.' },
  { category: 'DATABASE AND DATA ENGINEERING', name: 'Set-based reconciliation', definition: 'Data is settled with SQL operations over complete sets rather than unsafe per-row partial posting.', application: 'StoreSync nightly settlement.', mechanism: 'Keys, constraints, MERGE, frozen posted periods, and independent C# recomputation.', tradeoff: 'Correctness depends on complete, consistent input and database invariants.', verification: 'SQL integration and cross-check tests.' },
  { category: 'DEVOPS AND PLATFORM ENGINEERING', name: 'Horizontal autoscaling', definition: 'Capacity changes with observed workload demand.', application: 'AKS reliability investigation.', mechanism: 'HPA settings are tuned against workload behaviour and resource requests/limits.', tradeoff: 'CPU and memory signals can lag or misrepresent application saturation.', verification: 'Observed workload behavior and post-change memory range.' },
  { category: 'TESTING AND QUALITY ENGINEERING', name: 'Failure-path testing', definition: 'Tests exercise invalid input, unavailable dependencies, retries, conflicts, and recovery.', application: 'StoreSync, Reroute, and the independent ecosystem.', mechanism: 'Explicit error-state and boundary tests preserve failure semantics.', tradeoff: 'Failure matrices grow with integration surfaces.', verification: 'Automated tests and browser error-path checks.' },
];

export const allProjects = [...projects, ...employerProjects];
