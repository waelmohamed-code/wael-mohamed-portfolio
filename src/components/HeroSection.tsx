import { ArrowDownRight, ArrowUpRight, MonitorCheck } from 'lucide-react';
import { useState } from 'react';
import { KEY_FACTS, PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="scroll-mt-0 border-b border-slate-200/80 bg-slate-50 py-14 sm:py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-cyan-800 dark:text-cyan-300">
                <span>{PROFILE.location}</span>
                <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600 dark:text-slate-400">{PROFILE.targetRoles}</span>
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-slate-50">
                {PROFILE.displayName}
              </h1>

              <p className="mt-4 font-display text-lg font-semibold leading-snug text-slate-700 sm:text-xl dark:text-slate-200">
                {PROFILE.headline}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.valueProposition}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111C31] dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
              >
                Contact Me
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-cyan-800 underline decoration-cyan-700/40 underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-cyan-950 hover:decoration-cyan-900 dark:text-cyan-300 dark:decoration-cyan-400/40 dark:hover:text-cyan-200"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Editorial QA workspace photo */}
          <div className="lg:col-span-5">
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 sm:h-80 lg:h-full lg:min-h-[340px] dark:border-slate-800">
              {imageError ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-800 via-slate-900 to-cyan-950 p-8 text-center">
                  <MonitorCheck className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-slate-100">
                    Structured Software Quality Assurance
                  </p>
                  <p className="text-sm text-slate-300">Manual Testing · API Checks · Defect Lifecycle</p>
                </div>
              ) : (
                <img
                  src={PROFILE.heroImageUrl}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>
          </div>
        </div>

        {/* Full-width verified key facts strip below the split */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4 lg:gap-8 dark:border-slate-800">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">{fact.label}</dt>
              <dd className="font-display text-xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-2xl dark:text-slate-100">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
