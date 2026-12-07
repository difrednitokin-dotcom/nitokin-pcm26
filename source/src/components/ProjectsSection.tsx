import { PROJECTS, type Language } from '../data/projects';
import { UI_COPY } from '../data/translations';
import type {ReleaseMap} from '../utils/releases';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  lang: Language;
  releases:ReleaseMap; now:number;
  onSelectProject: (projectId: string) => void;
}

export function ProjectsSection({ lang, onSelectProject, releases, now }: ProjectsSectionProps) {
  const copy = UI_COPY[lang].projectsSection;

  return (
    <section aria-labelledby="projects-heading" className="py-2 sm:py-4">
      {/* Section header with small counter and neat horizontal divider */}
      <div className="mb-6 flex items-center gap-4">
        <div className="flex items-baseline gap-2.5 shrink-0">
          <h2
            id="projects-heading"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl"
          >
            {copy.title}
          </h2>
          <span
            aria-label={`${copy.countLabel}: ${PROJECTS.length}`}
            className="font-mono-tabular text-xs font-semibold text-amber-600 dark:text-amber-400"
          >
            {String(PROJECTS.length).padStart(2, '0')}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="h-px flex-1 bg-slate-900/12 dark:bg-white/12"
        />
      </div>

      {/* Symmetric 2x2 grid on wide screens, vertical list on mobile */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            info={releases[project.id]} now={now}
            lang={lang}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
