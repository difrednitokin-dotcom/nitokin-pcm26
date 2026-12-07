import { ArrowUpRight, Check, ChevronRight, Github } from 'lucide-react';
import type { Language, ProjectItem } from '../data/projects';
import { UI_COPY } from '../data/translations';
import { getCardPreviewFeatures, getProjectBadgeText } from '../utils/hubLogic';
import {releaseLabel,releaseMarker,exeAsset,type ReleaseInfo} from '../utils/releases';
import { BrandMark } from './BrandMark';

interface ProjectCardProps {
  project: ProjectItem;
  info?:ReleaseInfo; now:number;
  lang: Language;
  onSelect: (projectId: string) => void;
}

export function ProjectCard({ project, lang, onSelect, info, now }: ProjectCardProps) {
  const copy = UI_COPY[lang].projectsSection;
  const badgeText = info?.tag || getProjectBadgeText(project, lang);
  const exe=exeAsset(info);
  const marker=releaseMarker(info,now);
  const { visible, remainingCount } = getCardPreviewFeatures(project, lang, 5);

  return (
    <article
      data-testid={`project-card-${project.id}`}
      onClick={e=>{if(!(e.target as HTMLElement).closest('a,button'))onSelect(project.id)}}
      className="liquid-glass liquid-glass-interactive cursor-pointer flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6"
    >
      <div>
        {/* Top row: Brand logo + clean unboxed metadata */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="liquid-glass-control flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-2">
              <BrandMark size="sm" />
            </div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{project.category[lang]}</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 min-w-0"><div className="release-version-row">{marker&&<span className={`release-marker release-marker-${marker.toLowerCase()}`} title={marker==='NEW'?(lang==='ru'?'Новый проект':'New project'):(lang==='ru'?'Обновление':'Update')}>{marker}</span>}<span
            className={`font-mono-tabular text-xs font-semibold whitespace-nowrap ${
              project.version
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {badgeText}
          </span></div><time className="project-time" dateTime={info?.date||undefined} title={info?.date?new Date(info.date).toLocaleString(lang):undefined}>{releaseLabel(info,lang,now)}</time></div>
        </div>

        {/* Title & concise summary */}
        <div className="mt-4">
          <h3 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
            <button
              type="button"
              onClick={() => onSelect(project.id)}
              className="cursor-pointer text-left transition-colors hover:text-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:hover:text-amber-400"
            >
              {project.title}
            </button>
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"><span className={'inline-block h-1.5 w-1.5 rounded-full '+(info?.tag?'bg-emerald-500':'bg-amber-400')}/>{info?.tag?(info.kind==='updated'?(lang==='ru'?'Обновлено':'Updated'):(lang==='ru'?'Опубликовано' : 'Published')):(lang==='ru'?'Готовится публикация':'Preparing release')}{info?.tag&&project.version&&!project.version.startsWith(info.tag)&&<span>· {lang==='ru'?'Новая версия: ':'Preview: '}{project.version}</span>}</div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {project.summary[lang]}
          </p>
        </div>

        {/* Highlighted feature list */}
        <ul className="mt-4 space-y-1.5 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
          {visible.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {remainingCount > 0 && (
          <p className="mt-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            {copy.moreFeatures(remainingCount)}
          </p>
        )}

        {project.authors && (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {copy.authorsLabel}:
            </span>{' '}
            {project.authors[lang]}
          </p>
        )}
      </div>

      {/* Footer actions */}
      <div className="mt-5 flex items-center justify-between flex-wrap gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10">
        <button
          type="button"
          onClick={() => onSelect(project.id)}
          aria-label={`${copy.detailsButton}: ${project.title}`}
          className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
        >
          <span>{copy.detailsButton}</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          {exe && <a className="liquid-glass-control inline-flex min-h-10 items-center rounded-xl px-3 text-xs font-medium" href={exe.browser_download_url}>{lang==='ru'?'Скачать':'Download'}</a>}
          {info?.exists?<a
            href={project.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy.releasesButton}: ${project.title}`}
            className="liquid-glass-control inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.githubButton}</span>
            <ArrowUpRight className="h-3 w-3 opacity-65" aria-hidden="true" />
          </a>:<span className="release-pending text-xs">{lang==='ru'?'Скоро на GitHub':'Coming to GitHub'}</span>}
        </div>
      </div>
    </article>
  );
}
