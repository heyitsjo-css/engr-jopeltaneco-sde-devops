import { concepts } from '../content';

export default function ConceptsPage() {
  return (
    <main className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">ENGINEERING CONCEPTS</p>
        <h1>Principles,<br /><em>applied.</em></h1>
        <p>Definitions are paired with project applications, design decisions, trade-offs, verification methods, and limits.</p>
      </div>
      <div className="concept-library">
        {concepts.map((concept) => (
          <article key={concept.name}>
            <p className="section-label">{concept.category}</p>
            <h2>{concept.name}</h2>
            <dl>
              <dt>DEFINITION</dt><dd>{concept.definition}</dd>
              <dt>PRACTICAL APPLICATION</dt><dd>{concept.application}</dd>
              <dt>MECHANISM / DECISION</dt><dd>{concept.mechanism}</dd>
              <dt>TRADE-OFF</dt><dd>{concept.tradeoff}</dd>
              <dt>VERIFICATION</dt><dd>{concept.verification}</dd>
            </dl>
          </article>
        ))}
      </div>
    </main>
  );
}
