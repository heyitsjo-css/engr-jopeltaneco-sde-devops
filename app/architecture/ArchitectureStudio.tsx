'use client';

import { useState } from 'react';

const nodes = [
  { id: 'portfolio', label: 'PORTFOLIO SHELL', type: 'STATIC EXPERIENCE', detail: 'Owns identity, evidence framing, navigation, and product links.', security: 'No private data or backend credentials.', failure: 'Static shell unavailable: direct app URLs remain independently reachable.' },
  { id: 'traceforge', label: 'TRACEFORGE', type: 'BROWSER WORKBENCH', detail: 'Normalizes metrics, traces, logs, and service-health data for browser inspection.', security: 'Five-megabyte import limit and escaped DOM rendering.', failure: 'Imported source unavailable: retain explicit unavailable state.' },
  { id: 'vulnscope', label: 'VULNSCOPE', type: 'BROWSER ANALYSIS', detail: 'Parses CycloneDX/SPDX and presents package and remediation evidence.', security: 'No arbitrary file execution or filesystem access.', failure: 'Malformed or unsupported SBOM: scan failed, never clean.' },
  { id: 'pipeline', label: 'PIPELINE CONTROL', type: 'PUBLIC API ADAPTER', detail: 'Reads public workflow runs, jobs, steps, commits, and releases.', security: 'No frontend token; public API and rate-limit states are visible.', failure: 'API unavailable: keep the source unavailable state.' },
  { id: 'polyglot', label: 'POLYGLOT LAB', type: 'LOCAL EXECUTION', detail: 'Runs bounded browser algorithms and presents explicit language evidence.', security: 'No public arbitrary code-execution server.', failure: 'Invalid input: reject and preserve the prior valid view.' },
];

export default function ArchitectureStudio() {
  const [active, setActive] = useState(nodes[0]);
  const [view, setView] = useState<'context' | 'container' | 'component' | 'sequence' | 'data-flow' | 'security' | 'trust' | 'failure'>('context');

  return (
    <section className="studio-page">
      <div className="studio-page-heading">
        <p className="section-label">INTERACTIVE SYSTEM MODEL</p>
        <h1>Architecture<br /><em>Studio.</em></h1>
        <p>Select a component to inspect its responsibility, interface, security boundary, and failure behavior. This is a read-only model, not live production telemetry.</p>
      </div>
      <div className="architecture-toolbar" role="tablist" aria-label="Architecture lens">
        {(['context', 'container', 'component', 'sequence', 'data-flow', 'security', 'trust', 'failure'] as const).map((item) => (
          <button key={item} role="tab" aria-selected={view === item} onClick={() => setView(item)}>
            {item.toUpperCase()} VIEW
          </button>
        ))}
      </div>
      <div className="architecture-workspace">
        <div className="architecture-canvas" aria-label="System context diagram">
          {nodes.map((node, index) => (
            <button
              key={node.id}
              className={`architecture-node node-${index} ${active.id === node.id ? 'active' : ''}`}
              onClick={() => setActive(node)}
              aria-pressed={active.id === node.id}
            >
              <span>{node.type}</span>
              <strong>{node.label}</strong>
              <i aria-hidden="true" />
            </button>
          ))}
          <div className="architecture-edge edge-a"><span>STATIC LINKS</span></div>
          <div className="architecture-edge edge-b"><span>PUBLIC API</span></div>
          <div className="architecture-edge edge-c"><span>BROWSER DATA</span></div>
        </div>
        <aside className="architecture-inspector" aria-live="polite">
          <p className="section-label">SELECTED COMPONENT</p>
          <h2>{active.label}</h2>
          <span className="inspector-type">{active.type}</span>
          <dl>
            <dt>{view === 'context' || view === 'container' || view === 'component' ? 'RESPONSIBILITY' : view === 'sequence' || view === 'data-flow' ? 'INTERACTION' : view === 'trust' ? 'SECURITY CONSIDERATION' : 'FAILURE BEHAVIOR'}</dt>
            <dd>{view === 'context' ? active.detail : view === 'container' ? `${active.label} is an independently buildable static/browser container with an explicit public entry point.` : view === 'component' ? `${active.label} owns one bounded responsibility and exposes only the interfaces shown in the project record.` : view === 'sequence' ? 'Input is validated at the boundary, transformed by the owning component, and returned or retained as an explicit state.' : view === 'data-flow' ? 'Data flows from the public entry point into browser or API adapters, then into validated domain logic and explicit evidence output.' : view === 'security' || view === 'trust' ? active.security : active.failure}</dd>
            <dt>BOUNDARY</dt>
            <dd>{active.id === 'portfolio' ? 'Static shell / GitHub Pages' : 'Independent browser application'}</dd>
            <dt>PROVENANCE</dt>
            <dd>Architecture model · implementation reviewed 2027-01-01</dd>
          </dl>
        </aside>
      </div>
      <div className="architecture-text-alternative">
        <h2>Text structure</h2>
        <p>The portfolio shell links to four independent static applications. TRACEFORGE and VULNSCOPE parse demonstration or imported browser data. PIPELINE CONTROL reads public GitHub API information. POLYGLOT LAB executes bounded algorithms locally.</p>
      </div>
    </section>
  );
}
