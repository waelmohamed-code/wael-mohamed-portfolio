import { CERTIFICATION, EDUCATION, LANGUAGES } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Education, Certification & Languages
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Academic background, active certification preparation, and working language proficiency.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Education */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 md:col-span-6 dark:border-slate-800 dark:bg-[#111C31]">
            <p className="text-xs font-medium text-cyan-800 dark:text-cyan-300">Academic Degree</p>
            <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100">
              {EDUCATION.degree}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              {EDUCATION.institution}
            </p>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              <span>{EDUCATION.location}</span>
              <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="font-mono tabular-nums">Graduated {EDUCATION.graduationYear}</span>
            </p>
          </div>

          {/* Certification */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 md:col-span-3 dark:border-slate-800 dark:bg-[#111C31]">
            <p className="text-xs font-medium text-cyan-800 dark:text-cyan-300">Certification</p>
            <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {CERTIFICATION.name}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {CERTIFICATION.fullTitle}
            </p>
            <p className="mt-4 border-t border-slate-100 pt-3 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
              {CERTIFICATION.status}
            </p>
          </div>

          {/* Languages */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 md:col-span-3 dark:border-slate-800 dark:bg-[#111C31]">
            <p className="text-xs font-medium text-cyan-800 dark:text-cyan-300">Languages</p>
            <dl className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="flex items-baseline justify-between gap-2 py-2.5 first:pt-0">
                  <dt className="text-sm font-semibold text-slate-900 dark:text-slate-100">{lang.name}</dt>
                  <dd className="text-sm text-slate-600 dark:text-slate-300">{lang.proficiency}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
