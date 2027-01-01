const artifacts = [
  ['01', 'PROJECT BRIEF', 'Context, outcome, users, constraints, and evidence required.', 'Retrospective'],
  ['02', 'REQUIREMENTS', 'Functional boundaries, failure states, security needs, and acceptance criteria.', 'Current'],
  ['03', 'RESEARCH', 'Language/runtime, API, hosting, and integration feasibility.', 'Retrospective'],
  ['04', 'TECHNICAL SPECIFICATION', 'Interfaces, data contracts, state semantics, and limitations.', 'Current'],
  ['05', 'WORK BREAKDOWN', 'Independent application boundaries and verification milestones.', 'Retrospective'],
  ['06', 'ARCHITECTURE DECISION', 'Static monorepo, browser-only integrations, explicit provenance.', 'Current'],
  ['07', 'THREAT MODEL', 'Input, rendering, API, browser runtime, and availability boundaries.', 'Current'],
  ['08', 'TEST STRATEGY', 'Unit, integration, browser, security, error-path, and responsive checks.', 'Current'],
  ['09', 'RELEASE CHECKLIST', 'Build, test, deploy, deep-link, asset, and rollback verification.', 'Current'],
];

export default function ProcessPage() {
  return (
    <main className="studio-page process-page">
      <div className="studio-page-heading">
        <p className="section-label">ENGINEERING PROCESS</p>
        <h1>From constraint<br /><em>to operating record.</em></h1>
        <p>The process is not presentation theater. It records what was uncertain, what was decided, how evidence was obtained, and what remains limited.</p>
      </div>
      <div className="lifecycle">
        {['DISCOVER', 'DEFINE', 'RESEARCH', 'PLAN', 'DESIGN', 'IMPLEMENT', 'VERIFY', 'RELEASE', 'OPERATE'].map((stage, index) => (
          <div key={stage}><span>{String(index + 1).padStart(2, '0')}</span><strong>{stage}</strong></div>
        ))}
      </div>
      <section className="artifact-ledger">
        <div className="artifact-ledger-head"><span>ENGINEERING ARTIFACT</span><span>PURPOSE</span><span>STATUS</span></div>
        {artifacts.map(([number, name, purpose, status]) => (
          <article key={number}>
            <span>{number}</span><h2>{name}</h2><p>{purpose}</p><em>{status}</em>
          </article>
        ))}
      </section>
      <section className="process-principles">
        <div><span>01</span><h2>Make uncertainty explicit.</h2><p>Unknown, unavailable, imported, and demonstration states are not normalized into misleading success.</p></div>
        <div><span>02</span><h2>Separate evidence from narrative.</h2><p>Claims carry scope, period, source, method, and limitations.</p></div>
        <div><span>03</span><h2>Design for recovery.</h2><p>Rollback, rerun, replay, and restore procedures are part of the system.</p></div>
      </section>
    </main>
  );
}
