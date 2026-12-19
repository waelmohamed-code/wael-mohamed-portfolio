import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Skills Matrix
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Organized across manual testing practices, QA tooling, lifecycle methodologies, and technical foundations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111C31]"
            >
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {group.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {group.description}
              </p>

              <ul className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-slate-800 dark:border-slate-800">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
