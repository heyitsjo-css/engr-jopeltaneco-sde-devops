import './style.css';

document.documentElement.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollProgress = document.querySelector('.scroll-progress span');
const cursorAura = document.querySelector('.cursor-aura');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

updateScrollProgress();
window.addEventListener('scroll', updateScrollProgress, { passive: true });

if (!reducedMotion.matches && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    cursorAura.style.setProperty('--x', `${event.clientX}px`);
    cursorAura.style.setProperty('--y', `${event.clientY}px`);
  }, { passive: true });
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  mobileMenu.hidden = open;
  document.body.classList.toggle('menu-open', !open);
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mobileMenu.hidden = true;
    document.body.classList.remove('menu-open');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

document.querySelectorAll('.section-heading, .feature-card, .project-card, .experience-card, .about-copy, .skill-universe').forEach((element) => {
  element.classList.add('reveal');
  observer.observe(element);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-25% 0px -65% 0px' });

    document.querySelectorAll('#work, #systems, #devops, #about').forEach((section) => navObserver.observe(section));

    const caseStudies = {
      storesync: {
        kicker: 'PERSONAL PROJECT · DECEMBER 2026 · SYNTHETIC DATA',
        title: 'StoreSync',
        summary: 'A POS settlement system for an unreliable, partially automated retail chain: older stores submit XML/CSV files, newer tills post signed API requests, and every day must reconcile before money reaches ERP or bank.',
        decision: 'I separated ingestion, validation, settlement, and export. Settlement is set-based in SQL Server, then independently recomputed in C# before posting. Duplicate and conflicting submissions are handled deterministically.',
        proof: '57 automated tests passing; demo reconciliation covered 897 transactions across five stores. Two exception paths were held for review rather than posted.',
        stack: ['C# / .NET 8', 'ASP.NET Core', 'SQL Server', 'HMAC-SHA256', 'Dapper', 'xUnit']
      },
      reroute: {
        kicker: 'AI ENGINEERING PROTOTYPE · NOVEMBER 2026 · FICTIONAL CARRIER',
        title: 'Reroute',
        summary: 'An airline disruption rebooking agent constrained to typed tools, policy checks, human approval, and an append-only audit trail.',
        decision: 'The model can recommend, but not bypass policy. A separate policy engine and tool gate decide what may execute, and every approval or rejection is recorded.',
        proof: 'All 16 evaluation scenarios passed with zero hard-rule violations; 71 automated tests passed. The demo rebooked 63.4% within policy and held sensitive cases for human decision.',
        stack: ['Python 3.12', 'FastAPI', 'Pydantic', 'pytest', 'Typed tools', 'Audit logging']
      },
      journi: {
        kicker: 'FEATURE-COMPLETE PWA · NOT YET DEPLOYED',
        title: 'Journi',
        summary: 'A Philippines trip planner that combines deterministic route optimization with constrained AI actions and local-first privacy.',
        decision: 'The built-in rule parser is the default. Hosted or local models are opt-in, and model output is validated against a fixed action set before the UI can apply it.',
        proof: '36 tests passing, with deterministic day grouping, opening-hours handling, route loops, cost estimates, flight-time constraints, undo, and a no-model local mode.',
        stack: ['React 19', 'TypeScript', 'Zustand', 'Leaflet', 'Vite PWA', 'Vitest']
      },
      codebase: {
        kicker: 'WORKING LOCAL-FIRST DEVELOPER TOOL',
        title: 'Codebase Onboarding Agent',
        summary: 'A repository understanding tool that indexes only an explicitly configured workspace and answers from cited local excerpts.',
        decision: 'Retrieval combines lexical and optional vector search; generated answers can only cite retrieved excerpts. Import relationships become role-specific onboarding missions.',
        proof: '23 tests passing and 3,108 lines of TypeScript. The working slice indexes files, symbols, chunks, and import relationships locally.',
        stack: ['TypeScript', 'Node.js', 'Fastify', 'SQLite', 'Zod', 'Docker']
      }
    };

    const dialog = document.querySelector('.case-dialog');
    const dialogClose = document.querySelector('.dialog-close');

    document.querySelectorAll('[data-project]').forEach((button) => {
      button.addEventListener('click', () => {
        const study = caseStudies[button.dataset.project];
        if (!study) return;
        document.querySelector('#case-kicker').textContent = study.kicker;
        document.querySelector('#case-title').textContent = study.title;
        document.querySelector('#case-summary').textContent = study.summary;
        document.querySelector('#case-decision').textContent = study.decision;
        document.querySelector('#case-proof').textContent = study.proof;
        document.querySelector('#case-stack').replaceChildren(...study.stack.map((item) => {
          const tag = document.createElement('span');
          tag.textContent = item;
          return tag;
        }));
        dialog.showModal();
        document.body.classList.add('dialog-open');
      });
    });

    dialogClose.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

const terminal = document.querySelector('.hero-terminal');
if (!reducedMotion.matches && terminal) {
  terminal.addEventListener('pointermove', (event) => {
    const rect = terminal.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    terminal.style.transform = `perspective(1000px) rotateY(${x * 7 - 4}deg) rotateX(${y * -5 + 2}deg)`;
  });
  terminal.addEventListener('pointerleave', () => {
    terminal.style.transform = '';
  });
}

const opsTabs = document.querySelectorAll('[data-opstab]');
const opsPanels = document.querySelectorAll('.ops-panel');

opsTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    opsTabs.forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
    opsPanels.forEach((panel) => {
      const active = panel.id === `ops-${tab.dataset.opstab}`;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
  });

  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...opsTabs];
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    tabs[(tabs.indexOf(tab) + offset + tabs.length) % tabs.length].focus();
  });
});

const pipelineDetails = {
  Source: ['SOURCE CONTROL', 'Reviewed change linked to commit and branch. Success: required checks pass and production deploy remains blocked until review. Failure: no artifact promotion.'],
  Build: ['REPRODUCIBLE BUILD', 'npm ci restores the lockfile and npm run build produces dist. Success: deterministic, auditable artifact. Failure: build logs retain the exact failing stage.'],
  Verify: ['QUALITY & SECURITY GATES', 'Tests, static analysis, dependency review, secret checks, and policy checks precede release. Success: no blocking finding. Failure: artifact does not advance.'],
  Release: ['IMMUTABLE RELEASE', 'The generated dist artifact is uploaded once and deployed through a Pages environment. Success: artifact digest and source commit remain correlated. Failure: environment receives no partial deploy.'],
  Observe: ['POST-DEPLOY HEALTH', 'Public HTTP health, synthetic checks, error rate, and latency validate the release. Success: traffic and health remain within target. Failure: freeze promotion and execute rollback.']
};

document.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-step]').forEach((item) => item.classList.toggle('selected', item === button));
    const [label, copy] = pipelineDetails[button.dataset.step];
    document.querySelector('#pipeline-detail').replaceChildren();
    const title = document.createElement('span');
    title.textContent = label;
    const detail = document.createElement('p');
    detail.textContent = copy;
    document.querySelector('#pipeline-detail').append(title, detail);
  });
});

const labTabs = document.querySelectorAll('[data-lab]');
const labPanels = document.querySelectorAll('.lab-panel');

labTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    labTabs.forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
    labPanels.forEach((panel) => {
      const active = panel.id === `lab-${tab.dataset.lab}`;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
  });
});

document.querySelector('#contract-run').addEventListener('click', () => {
  const output = document.querySelector('#contract-output');
  try {
    const request = JSON.parse(document.querySelector('#contract-input').value);
    const errors = [];
    if (typeof request.orderId !== 'string' || !request.orderId.trim()) errors.push('orderId must be a non-empty string');
    if (typeof request.amount !== 'number' || !Number.isFinite(request.amount) || request.amount <= 0) errors.push('amount must be a positive number');
    if (typeof request.currency !== 'string' || !/^PHP|USD|EUR$/.test(request.currency)) errors.push('currency must be PHP, USD, or EUR');
    output.textContent = errors.length ? `REJECTED · ${errors.join('; ')}` : 'ACCEPTED · orderId, amount, and currency satisfy the contract.';
    output.dataset.state = errors.length ? 'rejected' : 'accepted';
  } catch {
    output.textContent = 'REJECTED · Invalid JSON. Correct the request and validate again.';
    output.dataset.state = 'rejected';
  }
});

document.querySelector('#risk-run').addEventListener('click', () => {
  const critical = Number(document.querySelector('#risk-critical').value) || 0;
  const high = Number(document.querySelector('#risk-high').value) || 0;
  const medium = Number(document.querySelector('#risk-medium').value) || 0;
  const output = document.querySelector('#risk-output');
  const blocked = critical > 0 || high > 0;
  output.textContent = blocked
    ? `BLOCKED · ${critical} Critical + ${high} High finding(s); remediation required before release.`
    : `PASS · No Critical or High findings. ${medium} Medium finding(s) remain tracked.`;
  output.dataset.state = blocked ? 'rejected' : 'accepted';
});

document.querySelector('#budget-run').addEventListener('click', () => {
  const target = Number(document.querySelector('#slo-target').value);
  const period = Number(document.querySelector('#slo-period').value);
  const allowedMinutes = period * 24 * 60 * (1 - target / 100);
  const output = document.querySelector('#budget-output');
  output.textContent = `${target}% over ${period} days permits ${allowedMinutes.toFixed(1)} minutes of downtime (${(allowedMinutes / 60).toFixed(2)} hours).`;
  output.dataset.state = 'accepted';
});

