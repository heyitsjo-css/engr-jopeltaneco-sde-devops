import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allProjects } from '../../content';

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
      <section className="project-limitations"><span>LIMITATIONS</span><p>{project.limitations}</p></section>
      <section className="concept-links"><span>RELATED ENGINEERING CONCEPTS</span><div>{project.concepts.map((item) => <Link href="/concepts" key={item}>{item}</Link>)}</div></section>
      <Link className="back-link" href="/#work">← Return to selected work</Link>
    </main>
  );
}
