'use client';

import { useState } from 'react';

const walkthroughs = [
  {
    id: 'storesync',
    title: 'StoreSync transaction lifecycle',
    label: 'FICTIONAL STORES · SYNTHETIC DATA',
    stages: [
      ['POS CLIENT', 'A signed sale request carries a stable transaction ID, timestamp, canonical payload, and store key.'],
      ['HMAC VERIFICATION', 'The receiver recomputes HMAC-SHA256 and rejects missing, stale, malformed, or incorrect signatures.'],
      ['INPUT VALIDATION', 'XML/XSD or RFC 4180 CSV data is validated before parsing; full card data is rejected.'],
      ['IDEMPOTENCY CHECK', 'The same ID returns the same outcome. A changed resend with an existing ID is refused.'],
      ['SQL PERSISTENCE', 'Validated transactions are persisted with constraints and only the expected settlement state is advanced.'],
      ['BATCH SETTLEMENT', 'Set-based SQL MERGE performs deterministic settlement; exceptions are retained instead of posted blindly.'],
      ['RECONCILIATION', 'Independent C# recomputation compares source and posted totals before output.'],
      ['ERP/BANK OUTPUT', 'ERP journal and bank settlement exports are emitted only after reconciliation succeeds.'],
    ],
  },
  {
    id: 'reroute',
    title: 'Reroute AI decision governance',
    label: 'FICTIONAL CARRIER · SYNTHETIC DATA',
    stages: [
      ['DISRUPTION INPUT', 'The system receives flight, passenger, family-group, and special-service facts.'],
      ['CONSTRAINTS', 'Typed domain rules and seat inventory establish a bounded problem.'],
      ['REBOOKING PLANNER', 'The model proposes options but never directly executes side effects.'],
      ['POLICY EVALUATION', 'Deterministic code evaluates hard rules and rejects forbidden outcomes.'],
      ['TOOL AUTHORIZATION', 'Only allow-listed typed tools can run, and parameters are revalidated.'],
      ['HUMAN APPROVAL', 'Sensitive or high-cost cases remain queued for duty-manager approval.'],
      ['ACTION EXECUTION', 'Approved, policy-valid actions execute through narrow interfaces.'],
      ['AUDIT LOG', 'Each decision and action is append-only and hash-chained; evaluation checks final state.'],
    ],
  },
  {
    id: 'security',
    title: 'Dependency security pipeline',
    label: 'HISTORICAL SCOPE · ANONYMIZED',
    stages: [
      ['REPOSITORY INVENTORY', 'The Azure DevOps pipeline enumerates 300 projects across 7 solutions.'],
      ['PACKAGE DISCOVERY', 'Private-feed authentication enables package and transitive dependency discovery.'],
      ['VULNERABILITY SCAN', 'Classified findings separate direct and transitive dependency risk.'],
      ['UPDATE CLASSIFICATION', 'Safe updates are distinguished from changes that can break builds or contracts.'],
      ['SECURITY FIXES', 'The first reported run reduced 17 open scoped vulnerabilities to 0 and recorded 6 fixes.'],
      ['SAFE UPDATES', 'The same run documented 29 safe dependency updates.'],
      ['BUILD VALIDATION', 'Updates are reviewed and build-breaking changes are surfaced rather than silently accepted.'],
      ['REPORTING', 'Weekly pipeline output communicates findings, decisions, and remaining risk.'],
    ],
  },
  {
    id: 'support',
    title: 'Production support investigation',
    label: 'ANONYMIZED EMPLOYER ARCHITECTURE',
    stages: [
      ['INCIDENT CONTEXT', 'A support engineer begins with incident, customer-safe, time-window, and service context.'],
      ['CONTEXT REUSE', 'The workspace preserves incident parameters to reduce repeated entry.'],
      ['CONTEXT-AWARE LINKS', 'Server-rendered links are encoded and checked against an allow-list.'],
      ['SOURCE HEALTH', 'External tool pollers expose unavailable and degraded sources separately.'],
      ['TIMEOUTS', 'Slow sources are bounded; the investigation does not wait indefinitely.'],
      ['LAST-KNOWN-GOOD', 'The latest valid source state remains visible with its age and source-health label.'],
      ['SECURITY VALIDATION', 'Authentication, authorization, CSP, and URL validation constrain access and navigation.'],
      ['INVESTIGATION NOTES', 'Configuration history and operational runbooks preserve a reviewable support trail.'],
    ],
  },
] as const;

export default function WalkthroughsPage() {
  const [active, setActive] = useState(0);
  const [stage, setStage] = useState(0);
  const item = walkthroughs[active];
  return (
    <main className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">INTERACTIVE ENGINEERING STORYTELLING</p>
        <h1>Follow the<br /><em>decision.</em></h1>
        <p>Walk from input to evidence. Each stage explains purpose, enforcement, failure behavior, and the engineering principle behind it.</p>
      </div>
      <div className="walkthrough-tabs" role="tablist" aria-label="Engineering walkthrough">
        {walkthroughs.map((item, index) => <button key={item.id} role="tab" aria-selected={active === index} onClick={() => { setActive(index); setStage(0); }}>{item.title}</button>)}
      </div>
      <div className="walkthrough-layout">
        <div className="walkthrough-stages">
          <p className="section-label">{item.label}</p>
          {item.stages.map(([label], index) => <button key={label} className={stage === index ? 'active' : ''} onClick={() => setStage(index)} aria-pressed={stage === index}><span>{String(index + 1).padStart(2, '0')}</span>{label}</button>)}
        </div>
        <aside className="walkthrough-detail" aria-live="polite">
          <p className="section-label">SELECTED STAGE</p>
          <h2>{item.stages[stage][0]}</h2>
          <p>{item.stages[stage][1]}</p>
          <dl><dt>FAILURE BEHAVIOR</dt><dd>{stage === item.stages.length - 1 ? 'Preserve explicit evidence and do not report a clean outcome from an unavailable or failed source.' : 'Reject, bound, retain, or hold the operation according to the stage control; never silently continue.'}</dd></dl>
        </aside>
      </div>
    </main>
  );
}
