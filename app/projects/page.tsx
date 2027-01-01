import ProjectExplorer from './ProjectExplorer';

export default function ProjectsPage() {
  return (
    <main className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">INDEPENDENT + PROFESSIONAL WORK</p>
        <h1>Project<br /><em>record.</em></h1>
        <p>Eight projects, each with a documented problem, architecture, implementation decision, evidence, status, and limitation.</p>
      </div>
      <ProjectExplorer />
    </main>
  );
}
