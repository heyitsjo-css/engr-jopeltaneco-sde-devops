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

        <footer className="relative z-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <span>Frontend · Backend · SRE · DevSecOps</span>
          <span>Architecture-first · Evidence-led · Human-owned</span>
        </footer>
      </section>
    </main>
  );
}
