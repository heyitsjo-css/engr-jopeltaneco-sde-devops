import Link from 'next/link';

export default function CredentialsPage() {
  return (
    <main className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">SKILLS · EDUCATION · CERTIFICATIONS</p>
        <h1>Capabilities,<br /><em>connected.</em></h1>
        <p>Technologies are presented with their actual project and professional applications, not arbitrary percentages.</p>
      </div>
      <section className="credential-grid">
        <article><h2>Languages</h2><p>C#, Python, TypeScript, JavaScript, SQL, Java, C++, HTML, CSS</p><small>StoreSync · Reroute · RAG · PraxisGraph · airline distribution</small></article>
        <article><h2>Backend / frontend</h2><p>.NET, ASP.NET Core, Blazor, React, Next.js, Angular, Vue.js, FastAPI, Node.js</p><small>Internal tools · independent products · airline distribution</small></article>
        <article><h2>Cloud and DevOps</h2><p>Azure, Azure DevOps, AKS, Docker, Kubernetes, AWS, Azure Container Apps, Azure Pipelines</p><small>Release engineering · AKS investigation · container deployments</small></article>
        <article><h2>Data and observability</h2><p>SQL Server, PostgreSQL, Redis, SQLite, EF Core, Dapper, OpenTelemetry</p><small>Reconciliation · operational tools · telemetry architecture</small></article>
        <article><h2>Security</h2><p>SDL, CVE remediation, SBOM, dependency management, secure logging, HMAC, encryption, threat modeling</p><small>Team Security Champion · StoreSync · secure internal tooling</small></article>
        <article><h2>AI engineering</h2><p>LangChain, LangGraph, RAG, embeddings, BM25, vector search, agent orchestration, evaluation</p><small>Reroute · Journi · Codebase Onboarding · RAG Assistant</small></article>
      </section>
      <section className="credential-detail">
        <p className="section-label">EDUCATION</p>
        <h2>BS Computer Engineering</h2>
        <p>Bulacan State University — Bustos Campus · 2020–2024</p>
        <p>Academic achievements are recorded in the source résumé and remain separate from professional certification claims.</p>
      </section>
      <section className="credential-detail">
        <p className="section-label">CERTIFICATIONS AND TRAINING</p>
        <p>Certification details are presented only as recorded in the résumé. Courses and additional training remain distinct from certifications.</p>
      </section>
      <section className="credential-detail">
        <p className="section-label">SOURCE DOCUMENT</p>
        <p>
          <a className="document-link" href="/engr-jopeltaneco-sde-devops/docs/Engr_Jopel_Taneco_Resume_2026_SDE.pdf" target="_blank" rel="noreferrer">View the resume PDF ↗</a>
          {' '}·{' '}
          <a className="document-link" href="/engr-jopeltaneco-sde-devops/docs/ProjectAndWorks_Jopel_Taneco.pdf" target="_blank" rel="noreferrer">View the project and works PDF ↗</a>
        </p>
      </section>
      <Link className="back-link" href="/earlier-work">Earlier academic engineering work →</Link>
    </main>
  );
}
