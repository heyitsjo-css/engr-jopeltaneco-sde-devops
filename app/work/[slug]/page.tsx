import Link from 'next/link';
import { notFound } from 'next/navigation';

const projects = {
  storesync: {
    label: 'PERSONAL PROJECT · SYNTHETIC DATA',
    title: 'StoreSync',
    subtitle: 'POS reconciliation before settlement.',
    problem: 'A chain of convenience stores needs sales in its ERP and card settlement at the bank every morning, across newer signed API tills and older XML/CSV stores.',
    architecture: ['Signed POS intake', 'Validation and deduplication', 'Independent C# cross-check', 'SQL Server settlement', 'ERP / bank export'],
    decisions: ['HMAC-SHA256 request signatures and timestamps.', 'Set-based SQL settlement plus an independent C# recomputation.', 'Exceptions held for review instead of posted blindly.', 'Full card numbers rejected; tokens and masked values only.'],
    evidence: ['57 automated tests', '897 demo transactions', 'Five stores reconciled'],
    limitations: 'The Oracle exporter compiled but was not tested against a live Oracle database. The demo uses CSV export.',
  },
  reroute: {
    label: 'AI PROTOTYPE · FICTIONAL CARRIER',
    title: 'Reroute',
    subtitle: 'Constrained airline disruption rebooking.',
    problem: 'A cancelled flight requires rapid rebooking while preserving family groups, special-service constraints, connection limits, and human approval boundaries.',
    architecture: ['Typed tool boundary', 'Policy engine', 'Seat inventory', 'Human approval queue', 'Append-only audit'],
    decisions: ['The model can recommend but cannot bypass policy.', 'Sensitive cases remain held for duty-manager approval.', 'Every action is recorded in an append-only, hash-chained audit log.', 'Independent evaluation checks final state.'],
    evidence: ['16 evaluation scenarios', '71 automated tests', '0 hard-rule violations'],
    limitations: 'Prototype with fictional carriers and synthetic data; not connected to an airline system.',
  },
  'support-portal': {
    label: 'EMPLOYER WORK · ANONYMIZED',
    title: 'Production Support Portal',
    subtitle: 'One operational workspace for incident triage.',
    problem: 'Support engineers repeatedly opened independent monitoring and ticketing tools and retyped the same customer, time-window, and incident context.',
    architecture: ['Server-rendered investigation workspace', 'Tool registry', 'Live-signal pollers', 'Admin controls', 'Change history'],
    decisions: ['Deep links are rendered server-side against a host allow-list.', 'Failed sources retain last-good data rather than mock data.', 'Company sign-in and admin-limited configuration changes.', 'Strict CSP and container-internal API boundary.'],
    evidence: ['Daily internal use', '183 backend tests', '88 frontend tests'],
    limitations: 'Employer source, customer data, internal systems, URLs, and identifiers are omitted.',
  },
  'ndc-studio': {
    label: 'EMPLOYER WORK · ANONYMIZED',
    title: 'NDC Test Setup Studio',
    subtitle: 'Test setup and execution without Visual Studio.',
    problem: 'QA engineers needed to inspect test data, adjust scenarios, run allowed tests, and export xUnit code without opening Visual Studio.',
    architecture: ['Roslyn source catalog', 'Generated scenario forms', 'Worker process', 'C# export', 'Team/shared library'],
    decisions: ['Roslyn indexes source without modifying it.', 'A fresh worker process handles static framework configuration.', 'Only allow-listed test environments are available.', 'Credentials are secret names, never values.'],
    evidence: ['930 QA tests indexed', '53 unit test methods', 'Team and local versions'],
    limitations: 'The public view uses anonymized mock-ups and sample data; employer source and identifiers remain private.',
  },
} as const;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];
  if (!project) notFound();
  return (
    <main className="studio-page project-page">
      <div className="project-masthead">
        <p className="section-label">{project.label}</p>
        <h1>{project.title}</h1>
        <p>{project.subtitle}</p>
      </div>
      <section className="project-context">
        <div><span>PROBLEM</span><h2>{project.problem}</h2></div>
        <div className="project-evidence">{project.evidence.map((item) => <strong key={item}>{item}</strong>)}</div>
      </section>
      <section className="project-grid">
        <article><span>ARCHITECTURE</span><ol>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ol></article>
        <article><span>TECHNICAL DECISIONS</span><ul>{project.decisions.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </section>
      <section className="project-limitations"><span>LIMITATIONS</span><p>{project.limitations}</p></section>
      <Link className="back-link" href="/#work">← Return to selected work</Link>
    </main>
  );
}
