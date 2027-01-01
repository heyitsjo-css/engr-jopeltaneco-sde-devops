import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allProjects } from '../../content';

const appBase = '/engr-jopeltaneco-sde-devops';

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = allProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <main className="studio-page project-page">
      <div className="project-masthead">
        <p className="section-label">{project.classification}</p>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        <div className="project-status">{project.status}</div>
      </div>
      <section className="project-context">
        <div><span>PROBLEM</span><h2>{project.problem}</h2></div>
        <div className="project-evidence">{project.evidence.map((item) => <strong key={item}>{item}</strong>)}</div>
      </section>
      <section className="project-context">
        <div><span>TECHNOLOGY STACK</span><h2>{project.stack.join(' · ')}</h2></div>
      </section>
      <section className="project-grid">
        <article><span>ARCHITECTURE</span><ol>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ol></article>
        <article><span>TECHNICAL DECISIONS</span><ul>{project.decisions.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </section>
      <section className="evidence-viewer">
        <p className="section-label">CLAIM → IMPLEMENTATION → EVIDENCE → VERIFICATION → LIMITATION</p>
        <div>
          <article><span>CLAIM</span><h2>{project.summary}</h2></article>
          <article><span>IMPLEMENTATION</span><p>{project.architecture.join(' · ')}</p></article>
          <article><span>EVIDENCE</span><p>{project.evidence.join(' · ')}</p></article>
          <article><span>VERIFICATION</span><p>Automated tests, build checks, source review, and explicit status labels are preserved in this portfolio record.</p></article>
          <article><span>LIMITATION</span><p>{project.limitations}</p></article>
        </div>
      </section>
      <section className="source-evidence">
        <p className="section-label">SOURCE ARTIFACTS</p>
        <p>
          Primary evidence: <a href={`${appBase}/docs/ProjectAndWorks_Jopel_Taneco.pdf`} target="_blank" rel="noreferrer"><b>ProjectAndWorks_Jopel_Taneco.pdf</b></a> and <a href={`${appBase}/docs/Engr_Jopel_Taneco_Resume_2026_SDE.pdf`} target="_blank" rel="noreferrer"><b>Engr_Jopel_Taneco_Resume_2026_SDE.pdf</b></a>.
          The documents are published because the project record contains anonymized employer work and synthetic or mock-up examples. Private employer source, credentials, customer data, and internal identifiers are not included.
        </p>
        <Link href="/walkthroughs">Explore implementation walkthroughs ↗</Link>
      </section>
      <section className="project-limitations"><span>LIMITATIONS</span><p>{project.limitations}</p></section>
      <section className="concept-links"><span>RELATED ENGINEERING CONCEPTS</span><div>{project.concepts.map((item) => <Link href="/concepts" key={item}>{item}</Link>)}</div></section>
      <Link className="back-link" href="/#work">← Return to selected work</Link>
    </main>
  );
}
