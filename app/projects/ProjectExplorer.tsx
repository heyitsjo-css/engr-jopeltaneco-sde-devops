'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { allProjects } from '../content';

const domains = ['All domains', 'Backend engineering', 'Frontend engineering', 'Architecture', 'Application security', 'DevOps', 'Cloud engineering', 'AI systems', 'Systems programming', 'Testing'];
const technologies = ['All technologies', 'C#', '.NET', 'Python', 'TypeScript', 'React', 'SQL', 'Azure', 'Docker', 'Kubernetes'];

export default function ProjectExplorer() {
  const [domain, setDomain] = useState(domains[0]);
  const [technology, setTechnology] = useState(technologies[0]);
  const [query, setQuery] = useState('');
  const results = useMemo(() => allProjects.filter((project) => {
    const matchesDomain = domain === domains[0] || project.domains.includes(domain);
    const matchesTechnology = technology === technologies[0] || project.technologies.includes(technology);
    const haystack = `${project.name} ${project.summary} ${project.stack.join(' ')} ${project.concepts.join(' ')}`.toLowerCase();
    return matchesDomain && matchesTechnology && haystack.includes(query.trim().toLowerCase());
  }), [domain, technology, query]);

  return (
    <>
      <div className="project-filters" aria-label="Project filters">
        <label>Search<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search evidence, stack, or concept" /></label>
        <label>Domain<select value={domain} onChange={(event) => setDomain(event.target.value)}>{domains.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Technology<select value={technology} onChange={(event) => setTechnology(event.target.value)}>{technologies.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <p className="filter-count" aria-live="polite">{results.length} project{results.length === 1 ? '' : 's'} shown</p>
      <section className="project-inventory">
        {results.map((project) => (
          <Link className="inventory-row" href={`/work/${project.slug}`} key={project.slug}>
            <strong>{project.name}</strong>
            <span>{project.status}</span>
            <p>{project.summary}</p>
            <b>CASE STUDY ↗</b>
          </Link>
        ))}
      </section>
    </>
  );
}
