import Link from 'next/link';

const appBase = '/engr-jopeltaneco-sde-devops';

const systems = [
  { code: '01', label: 'TRACEFORGE', type: 'Observability', href: `${appBase}/apps/traceforge/`, status: 'Browser product' },
  { code: '02', label: 'VULNSCOPE', type: 'Security intelligence', href: `${appBase}/apps/vulnscope/`, status: 'Browser product' },
  { code: '03', label: 'PIPELINE CONTROL', type: 'Release engineering', href: `${appBase}/apps/pipeline-control/`, status: 'Public API + demo' },
  { code: '04', label: 'POLYGLOT LAB', type: 'Programming systems', href: `${appBase}/apps/polyglot-lab/`, status: 'Browser experiments' },
];

const work = [
  { number: '01', name: 'StoreSync', classification: 'PERSONAL PROJECT · SYNTHETIC DATA', summary: 'POS intake, deterministic reconciliation, SQL settlement, and exception-first posting.', stack: 'C# / .NET 8 · SQL Server · HMAC-SHA256', href: '/work/storesync' },
  { number: '02', name: 'Reroute', classification: 'AI PROTOTYPE · FICTIONAL CARRIER', summary: 'Permissioned rebooking with policy gates, human approval, and append-only audit behavior.', stack: 'Python · FastAPI · Pydantic · evaluation suite', href: '/work/reroute' },
  { number: '03', name: 'Production Support Portal', classification: 'EMPLOYER WORK · ANONYMIZED', summary: 'Centralized incident triage across operational tools, with server-rendered deep links and live-health handling.', stack: 'Next.js · .NET 9 · EF Core · SignalR · Azure', href: '/work/support-portal' },
  { number: '04', name: 'NDC Test Setup Studio', classification: 'EMPLOYER WORK · ANONYMIZED', summary: 'Roslyn-powered test catalog and scenario builder for airline-distribution QA teams.', stack: '.NET 10 · Blazor · Roslyn · Azure', href: '/work/ndc-studio' },
  { number: '05', name: 'Journi', classification: 'PERSONAL PROJECT · NOT DEPLOYED', summary: 'Constraint-aware trip planning with deterministic rules and validated assistant actions.', stack: 'React 19 · TypeScript · Zustand · Leaflet', href: '/work/journi' },
  { number: '06', name: 'Codebase Onboarding Agent', classification: 'PERSONAL PROJECT · LOCAL-FIRST', summary: 'Cited repository answers, dependency graph, and role-based first-contribution missions.', stack: 'Node.js 22 · TypeScript · SQLite · Zod', href: '/work/codebase-onboarding' },
  { number: '07', name: 'RAG Documentation Assistant', classification: 'PERSONAL PROJECT · BACKEND COMPLETE', summary: 'Cited document answers or explicit not-found behavior with prompt-injection boundaries.', stack: 'Python · FastAPI · ChromaDB · React', href: '/work/rag-documentation' },
  { number: '08', name: 'PraxisGraph', classification: 'PERSONAL RESEARCH · PRE-ALPHA', summary: 'Repository evidence modeled separately as fact, inference, and recommendation.', stack: 'Python 3.12 · static analysis · bounded AI synthesis', href: '/work/praxisgraph' },
];

export default function Home() {
  return (
    <main>
      <section className="hero-editorial">
        <div className="hero-index" aria-hidden="true">
          <span>ENGINEERING CONTROL</span>
          <span>PORTFOLIO 2027</span>
        </div>
        <div className="hero-title">
          <p className="eyebrow">Software Development Engineer · Engineering / Security / Reliability</p>
          <h1>
            Jopel
            <br />
            <span>Taneco.</span>
          </h1>
          <p className="hero-deck">
            I design and operate software systems where correctness, security, and recovery are
            part of the implementation—not a later handoff.
          </p>
        </div>
        <div className="hero-flow" aria-label="Engineering lifecycle">
          {['DISCOVER', 'RESEARCH', 'ARCHITECT', 'BUILD', 'VERIFY', 'RELEASE', 'OPERATE'].map((stage, index) => (
            <div className="flow-node" key={stage} style={{ '--flow-index': index } as React.CSSProperties}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{stage}</strong>
              <i aria-hidden="true" />
            </div>
          ))}
        </div>
        <div className="hero-foot">
          <span>Based in the Philippines · Available for ambitious engineering work</span>
          <Link href="/architecture">Enter architecture studio <b>↘</b></Link>
        </div>
      </section>

      <section className="statement-band">
        <p className="section-label">ENGINEERING POSITION</p>
        <h2>
          The strongest software is not merely shipped.
          <br />
          <em>It is understood, verified, and operable.</em>
        </h2>
        <p>
          My work spans C#/.NET airline distribution, application security, internal developer tools,
          observability, CI/CD, and constrained AI systems. The portfolio documents the decisions and
          boundaries behind that work.
        </p>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading editorial-heading">
          <p className="section-label">01 / SELECTED ENGINEERING WORK</p>
          <h2>Systems built around<br /><em>real constraints.</em></h2>
          <p>Case studies are evidence-led. Employer work is anonymized; personal prototypes are labelled rather than presented as production systems.</p>
        </div>
        <div className="case-ledger">
          {work.map((item) => (
            <Link className="case-row" href={item.href} key={item.name}>
              <span className="case-number">{item.number}</span>
              <div className="case-main">
                <span>{item.classification}</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
              <div className="case-stack">{item.stack}</div>
              <span className="case-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="process-preview">
        <div className="process-intro">
          <p className="section-label light">02 / ENGINEERING PROCESS</p>
          <h2>Make the reasoning<br /><em>inspectable.</em></h2>
          <p>Requirements, constraints, ADRs, tests, threat models, release checks, and retrospectives are part of the engineering record.</p>
          <Link href="/process">Explore the process <span>↗</span></Link>
        </div>
        <div className="process-map">
          {['DISCOVER', 'DEFINE', 'RESEARCH', 'PLAN', 'DESIGN', 'IMPLEMENT', 'VERIFY', 'RELEASE', 'OPERATE'].map((stage, index) => (
            <div key={stage}><span>{String(index + 1).padStart(2, '0')}</span><b>{stage}</b><i /></div>
          ))}
        </div>
      </section>

      <section className="experience-section">
        <div className="section-heading">
          <p className="section-label">03 / PROFESSIONAL EXPERIENCE</p>
          <h2>Production responsibility,<br /><em>with evidence.</em></h2>
        </div>
        <div className="experience-layout">
          <article>
            <span>2024 — PRESENT</span>
            <h3>Software Development Engineer</h3>
            <p>Navitaire, an Amadeus Company</p>
            <ul>
              <li>Delivered 40+ features, enhancements, and defect fixes across airline distribution services.</li>
              <li>Led solution design for newer reservation flows including disruption and re-accommodation scenarios.</li>
              <li>Investigated production issues, performance behavior, resiliency, and high-traffic shopping services.</li>
            </ul>
          </article>
          <article>
            <span>CONCURRENT ROLE</span>
            <h3>Team Security Champion</h3>
            <p>Secure Development Lifecycle</p>
            <ul>
              <li>Owned vulnerability remediation, secure logging, dependency security, and SDL reviews.</li>
              <li>Rebuilt dependency automation across 300 projects and 7 solutions into a weekly pipeline.</li>
              <li>Reduced scoped open dependency vulnerabilities from 17 to 0 in the first pipeline run.</li>
            </ul>
          </article>
          <div className="evidence-column">
            <div><strong>40+</strong><span>features, enhancements, and defect fixes</span></div>
            <div><strong>100%</strong><span>coverage on newly created components</span></div>
            <div><strong>17 → 0</strong><span>scoped dependency vulnerabilities in first pipeline run</span></div>
          </div>
        </div>
      </section>

      <section className="workbench-section" id="workbench">
        <div className="section-heading">
          <p className="section-label">04 / ENGINEERING WORKBENCH</p>
          <h2>Independent products.<br /><em>One engineering standard.</em></h2>
          <p>These applications have separate entry points, builds, tests, documentation, and deployment artifacts.</p>
        </div>
        <div className="workbench-grid">
          {systems.map((system) => (
            <a href={system.href} key={system.code} className="workbench-item">
              <span>{system.code}</span>
              <div><small>{system.type}</small><h3>{system.label}</h3><p>{system.status}</p></div>
              <b>OPEN PRODUCT ↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="architecture-callout">
        <div>
          <p className="section-label light">05 / ARCHITECTURE STUDIO</p>
          <h2>Inspect the system,<br /><em>not just the screen.</em></h2>
        </div>
        <p>Interactive C4, container, sequence, security, and deployment views reveal responsibilities, interfaces, dependencies, and failure behavior.</p>
        <Link href="/architecture">Enter architecture studio <span>↗</span></Link>
      </section>
    </main>
  );
}
