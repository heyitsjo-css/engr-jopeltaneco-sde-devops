import Link from 'next/link';
import { projects as personalProjects, employerProjects } from '../content';

export default function ProjectsPage() {
  return (
    <main className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">INDEPENDENT + PROFESSIONAL WORK</p>
        <h1>Project<br /><em>record.</em></h1>
        <p>Eight projects, each with a documented problem, architecture, implementation decision, evidence, status, and limitation.</p>
      </div>
      <section className="project-inventory">
        <h2>Employer engineering · anonymized</h2>
        {employerProjects.map((project) => <Link className="inventory-row" href={`/work/${project.slug}`} key={project.slug}><strong>{project.name}</strong><span>{project.status}</span><p>{project.summary}</p><b>CASE STUDY ↗</b></Link>)}
      </section>
      <section className="project-inventory">
        <h2>Independent projects</h2>
        {personalProjects.map((project) => <Link className="inventory-row" href={`/work/${project.slug}`} key={project.slug}><strong>{project.name}</strong><span>{project.status}</span><p>{project.summary}</p><b>CASE STUDY ↗</b></Link>)}
      </section>
    </main>
  );
}
