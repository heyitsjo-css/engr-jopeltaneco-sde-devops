const systems = [
  {
    label: 'Telemetry',
    detail: 'Signals, SLOs, deploy traces',
    href: './apps/traceforge/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 12h4l2.5-7 5 14 2.5-7H21" />
      </svg>
    ),
  },
  {
    label: 'Vulnerabilities',
    detail: 'Severity, policy, remediation',
    href: './apps/vulnscope/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 21 7v5c0 5-3.8 8-9 9-5.2-1-9-4-9-9V7l9-4Z" />
        <path d="m8.5 12 2 2 5-5" />
      </svg>
    ),
  },
  {
    label: 'CI/CD',
    detail: 'Build, verify, release',
    href: './apps/pipeline-control/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="5" cy="12" r="2" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="M7 12h4c4 0 4-7 6-7M7 12h4c4 0 4 7 6 7" />
      </svg>
    ),
  },
  {
    label: 'Polyglot Lab',
    detail: 'Algorithms, systems, runtimes',
    href: './apps/polyglot-lab/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </svg>
    ),
  },
];

const evidence = [
  { value: '40+', label: 'features, enhancements & defect fixes' },
  { value: '100%', label: 'coverage on newly created components' },
  { value: '17 → 0', label: 'open dependency vulnerabilities in scoped first pipeline run' },
];

const experience = [
  {
    period: 'NOV 2024 — PRESENT',
    role: 'Software Development Engineer',
    organization: 'Navitaire, an Amadeus Company',
    detail:
      'C#/.NET airline distribution services across shopping, booking, order servicing, notifications, resiliency, performance testing, production diagnosis, and technical documentation.',
  },
  {
    period: 'CONCURRENT',
    role: 'Team Security Champion',
    organization: 'Secure Development Lifecycle',
    detail:
      'SDL compliance, vulnerability remediation, secure logging, dependency security, risk assessment, and a custom Azure DevOps pipeline for 300 projects across 7 solutions.',
  },
];

const caseStudies = [
  {
    name: 'TRACEFORGE',
    problem: 'Operational evidence is fragmented across metrics, traces, and logs.',
    decision: 'A typed browser adapter preserves data provenance and keeps the UI useful without a backend.',
    proof: 'Interactive metrics, trace waterfall, structured log search, import, and explicit unavailable states.',
  },
  {
    name: 'VULNSCOPE',
    problem: 'Dependency risk is difficult to interpret without package, severity, and remediation context.',
    decision: 'Bounded SBOM import, typed package findings, and explicit scan-state semantics.',
    proof: 'CycloneDX/SPDX parsing, package inventory, finding presentation, remediation guidance, and 5 MB limits.',
  },
  {
    name: 'PIPELINE CONTROL',
    problem: 'Release engineering evidence is often hidden behind disconnected workflow screens.',
    decision: 'Public GitHub API integration with explicit live/demo states and stage-level execution context.',
    proof: 'Workflow runs, jobs, releases, failure details, 12-stage visualization, and rate-limit-safe states.',
  },
  {
    name: 'POLYGLOT LAB',
    problem: 'Engineering capability is hard to inspect when it is presented only as a technology list.',
    decision: 'Safe browser algorithms, systems simulations, and explicit execution-method labels.',
    proof: 'Sorting, binary search, graph traversal, hash distribution, language comparison, and Blood research status.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07090f] text-[#f5f7fb]">
      <section className="relative flex min-h-screen flex-col px-5 pb-10 pt-6 sm:px-8 lg:px-12">
        <div className="absolute inset-0 -z-0 bg-[linear-gradient(rgba(94,234,212,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(94,234,212,.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <header className="relative z-10 flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid h-9 w-9 place-items-center border border-teal-300/40 bg-teal-300/10 text-xs text-teal-200">
              JT
            </span>
            Jopel Taneco
          </div>
          <span className="hidden text-xs tracking-[0.16em] text-slate-400 sm:block">
            ENGINEERING PORTFOLIO
          </span>
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center py-16">
          <div className="w-full">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] text-teal-300">
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_0_5px_rgba(52,211,153,.12)]" />
              SOFTWARE ENGINEER — DEVSECOPS
            </div>
            <h1 className="max-w-5xl text-[clamp(3.4rem,8vw,7.8rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
              Systems that survive
              <span className="block bg-gradient-to-r from-white via-teal-200 to-blue-400 bg-clip-text text-transparent">
                production.
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
              Secure delivery, observable operations, and resilient software—built with explicit
              boundaries and measurable outcomes.
            </p>

            <div className="mt-12 grid max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {systems.map((system) => (
                <a
                  key={system.label}
                  href={system.href}
                  className="group min-h-44 border border-white/10 bg-white/[0.025] p-5 transition hover:border-teal-300/40 hover:bg-teal-300/[0.045]"
                >
                  <div className="mb-8 h-11 w-11 text-teal-300 [&>svg]:h-full [&>svg]:w-full [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.4]">
                    {system.icon}
                  </div>
                  <h2 className="text-xl font-semibold">{system.label}</h2>
                  <p className="mt-2 text-sm text-slate-400">{system.detail}</p>
                  <span className="mt-5 block text-[10px] tracking-[0.14em] text-slate-500">
                    OPERATING SYSTEM
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <section className="relative z-10 mx-auto w-full max-w-[1440px] border-t border-white/10 py-20">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <span className="text-[10px] font-bold tracking-[0.16em] text-teal-300">
                PROFESSIONAL EVIDENCE
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Engineering with
                <span className="block text-slate-500">operational context.</span>
              </h2>
            </div>
            <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
              {evidence.map((item) => (
                <div key={item.label} className="bg-[#07090f] p-6">
                  <strong className="block text-3xl font-semibold">{item.value}</strong>
                  <span className="mt-3 block text-xs leading-6 text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {experience.map((item) => (
              <article key={item.role} className="border-l border-teal-300/40 pl-6">
                <span className="text-[9px] tracking-[0.14em] text-slate-500">{item.period}</span>
                <h3 className="mt-3 text-2xl font-semibold">{item.role}</h3>
                <p className="mt-1 text-sm text-teal-200">{item.organization}</p>
                <p className="mt-5 text-sm leading-7 text-slate-400">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative z-10 mx-auto w-full max-w-[1440px] border-t border-white/10 py-20">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.16em] text-teal-300">
                ENGINEERING CASE STUDIES
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                What the products prove.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Each product is independent, documented, tested, and linked to a real application entry
              point. Evidence and limitations are separated deliberately.
            </p>
          </div>
          <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article key={study.name} className="bg-[#07090f] p-7">
                <span className="text-[9px] tracking-[0.14em] text-teal-300">{study.name}</span>
                <h3 className="mt-4 text-xl font-semibold">Problem</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{study.problem}</p>
                <h3 className="mt-5 text-xl font-semibold">Engineering decision</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{study.decision}</p>
                <h3 className="mt-5 text-xl font-semibold">Implemented evidence</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{study.proof}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="relative z-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <span>Frontend · Backend · SRE · DevSecOps</span>
          <span>Architecture-first · Evidence-led · Human-owned</span>
        </footer>
      </section>
    </main>
  );
}
