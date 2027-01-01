import Link from 'next/link';

export default function ExperiencePage() {
  return (
    <main className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">PROFESSIONAL EXPERIENCE</p>
        <h1>Engineering<br /><em>responsibility.</em></h1>
        <p>Software Development Engineer · Team Security Champion · airline distribution, application security, reliability, and internal engineering platforms.</p>
      </div>
      <section className="experience-case">
        <p className="section-label">AIRLINE DISTRIBUTION ENGINEERING</p>
        <h2>Shopping, booking, order servicing, and integration under operational pressure</h2>
        <p>Enterprise airline distribution work spans REST and SOAP integrations, reservation API migration, shopping and booking, order servicing and notifications, disruption and re-accommodation, production support, root-cause analysis, performance testing, resiliency testing, and automated testing.</p>
        <div className="evidence-strip"><strong>40+</strong><span>features, enhancements, and defect fixes</span><strong>100%</strong><span>coverage on newly created components</span></div>
        <p>The engineering emphasis is not only feature delivery. New flows are checked for partial failure, external dependency behavior, contract compatibility, recovery, and the operational information required during an incident.</p>
      </section>
      <section className="experience-case">
        <p className="section-label">TEAM SECURITY CHAMPION</p>
        <h2>Replace an unreliable dependency automation path with a reviewable pipeline</h2>
        <p>The default automation reached its one-hour limit, generated duplicate pull requests, and missed transitive vulnerabilities. The custom Azure DevOps pipeline authenticated to private feeds, scanned 300 projects across 7 solutions in approximately 12 minutes, classified dependencies, applied safe updates, surfaced build-breaking changes, and produced weekly security reporting.</p>
        <div className="evidence-strip"><strong>17 → 0</strong><span>scoped open dependency vulnerabilities in the first pipeline run</span><strong>6 + 29</strong><span>security fixes + safe dependency updates</span></div>
        <p>The role also coordinated secure logging, data masking, SDL reviews, CVE triage, dependency risk, and security communication, including remediation across four NDC releases.</p>
      </section>
      <section className="experience-case">
        <p className="section-label">AKS RELIABILITY</p>
        <h2>Separate normal memory reuse from a suspected leak</h2>
        <p>Investigation began from a suspected AKS memory leak. Runtime memory reuse, resource requests and limits, HPA behavior, workload configuration, and capacity were checked before changing production settings. Observed memory utilization moved from approximately 900–1,000 MB to 500–600 MB after tuning.</p>
        <p>This is a documented observed change for a specific workload; it is not represented as a universal performance guarantee.</p>
      </section>
      <section className="experience-case">
        <p className="section-label">ENGINEERING RECOGNITION</p>
        <h2>Ten commendations in 2026</h2>
        <p>Recognition recorded in the 2026 résumé is presented without inventing additional claims or attribution.</p>
      </section>
      <Link className="back-link" href="/projects">Inspect project evidence →</Link>
    </main>
  );
}
