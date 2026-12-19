import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Experience & Training
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Practical software testing preparation paired with high-volume customer operations and structured problem resolution.
          </p>
        </div>

        <ol className="mt-12 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {EXPERIENCES.map((item, index) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-4 py-8 sm:py-10 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-sm font-medium text-cyan-800 tabular-nums dark:text-cyan-300">
                  {item.period}
                </p>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                  <span>{item.category}</span>
                  <span className="mx-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.location}</span>
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                  <span className="mr-2 font-mono text-sm font-medium text-slate-400 tabular-nums dark:text-slate-500">
                    0{index + 1}.
                  </span>{' '}
                  {item.title}
                </h3>
                <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                  {item.organization}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-700 dark:bg-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
