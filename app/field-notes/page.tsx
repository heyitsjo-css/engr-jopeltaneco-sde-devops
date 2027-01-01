const notes = [
  {
    date: 'RETROSPECTIVE · 2026',
    title: 'Why provenance belongs in the interface',
    copy: 'A dashboard that cannot say whether it is showing live, imported, demonstration, or unavailable data cannot support engineering decisions. State semantics should be visible before the chart is interpreted.',
  },
  {
    date: 'RETROSPECTIVE · 2026',
    title: 'Why security gates need failure semantics',
    copy: 'Missing evidence is not a passing gate. A scan failure, an unavailable scanner, and zero findings are different states with different operational consequences.',
  },
  {
    date: 'RETROSPECTIVE · 2026',
    title: 'Why browser execution needs boundaries',
    copy: 'A Web Worker can improve responsiveness, but it is not a complete security boundary. Safe execution requires input limits, cancellation, no server-side arbitrary code path, and honest labels.',
  },
];

export default function FieldNotesPage() {
  return (
    <main className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">ENGINEERING FIELD NOTES</p>
        <h1>Notes on<br /><em>building systems.</em></h1>
        <p>Retrospective observations about provenance, security, reliability, and execution boundaries. These are design notes, not claims of historical production incidents.</p>
      </div>
      <section className="field-notes">
        {notes.map((note, index) => (
          <article key={note.title}>
            <span>{String(index + 1).padStart(2, '0')} / {note.date}</span>
            <h2>{note.title}</h2>
            <p>{note.copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
