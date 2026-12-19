import { ArrowUpRight, ClipboardCheck, Cpu } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { filterProjects, type ProjectCategory, type ProjectItem } from '../utils/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'qa-testing', label: 'QA & Testing' },
  { id: 'hardware-iot', label: 'Hardware & IoT' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Projects Showcase
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Selected software quality assurance documentation and engineering systems work.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111C31]"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                    isSelected
                      ? 'bg-slate-900 text-white dark:bg-cyan-500 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
          Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
        </p>

        <div
          className={`mt-6 grid grid-cols-1 gap-8 ${
            visibleProjects.length > 1 ? 'lg:grid-cols-2' : 'lg:max-w-3xl'
          }`}
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              data-testid={`project-card-${project.id}`}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-900 dark:border-slate-800">
                {failedImages[project.id] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-800 via-slate-900 to-cyan-950 p-6 text-center">
                    {project.category === 'qa-testing' ? (
                      <ClipboardCheck className="h-9 w-9 text-cyan-400" aria-hidden="true" />
                    ) : (
                      <Cpu className="h-9 w-9 text-cyan-400" aria-hidden="true" />
                    )}
                    <p className="font-display text-sm font-semibold text-slate-100">{project.categoryLabel}</p>
                  </div>
                ) : (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(project.id)}
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="text-cyan-800 dark:text-cyan-300">{project.categoryLabel}</span>
                  <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                  <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>{project.roleOrNote}</span>
                </p>

                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem] dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-auto pt-5">
                  <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Key Scope</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {project.deliverables.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      View Case Details
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 px-2 text-sm font-semibold text-cyan-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-cyan-950 hover:underline hover:underline-offset-4 dark:text-cyan-300 dark:hover:text-cyan-200"
                      >
                        GitHub Repository
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
