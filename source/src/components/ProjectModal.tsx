import React from 'react';
import { ArrowUpRight, Check, Download, Github, X } from 'lucide-react';
import {SCREENSHOTS} from '../data/projects';
import {releaseLabel,exeAsset,sourceAsset,type ReleaseInfo} from '../utils/releases';
import type { Language, ProjectItem } from '../data/projects';
import { UI_COPY } from '../data/translations';
import { getProjectBadgeText } from '../utils/hubLogic';
import { BrandMark } from './BrandMark';

interface ProjectModalProps {
  project: ProjectItem | null;
  info?:ReleaseInfo; now:number;
  lang: Language;
  onClose: () => void;
}

export class ProjectModal extends React.Component<ProjectModalProps>{
  private closeButton:HTMLButtonElement|null=null;
  private panel:HTMLDivElement|null=null;
  private previous:HTMLElement|null=null;
  private overflow='';
  private active=false;
  private keyDown=(event:KeyboardEvent)=>{
    if(event.key==='Escape'){event.preventDefault();this.props.onClose()}
    if(event.key==='Tab'&&this.panel){const items=Array.from(this.panel.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),summary,[tabindex="0"]'));const first=items[0],last=items[items.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}}
  };
  private activate(){if(this.active)return;this.active=true;this.previous=document.activeElement as HTMLElement;this.overflow=document.body.style.overflow;document.body.style.overflow='hidden';this.closeButton?.focus();window.addEventListener('keydown',this.keyDown)}
  private deactivate(){if(!this.active)return;this.active=false;document.body.style.overflow=this.overflow;window.removeEventListener('keydown',this.keyDown);this.previous?.focus();}
  componentDidMount(){if(this.props.project)this.activate()}
  componentDidUpdate(prev:ProjectModalProps){if(this.props.project&&!prev.project)this.activate();if(!this.props.project&&prev.project)this.deactivate()}
  componentWillUnmount(){this.deactivate()}
  render(){const {project,lang,onClose,info,now}=this.props;
  if (!project) return null;

  const modalCopy = UI_COPY[lang].modal;
  const sectionCopy = UI_COPY[lang].projectsSection;
  const badgeText = info?.tag || getProjectBadgeText(project, lang);
  const exe=exeAsset(info),source=sourceAsset(info);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity dark:bg-[#04070e]/75"
      />

      {/* Modal Panel */}
      <div ref={el=>{this.panel=el}} className="liquid-glass-modal relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 p-5 dark:border-white/10 sm:p-6">
          <div className="flex items-center gap-3.5">
            <div className="liquid-glass-control flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-2">
              <BrandMark size="md" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-400">
                  {project.category[lang]}
                </span>
                <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                  ·
                </span>
                <span
                  className={`font-mono-tabular font-semibold ${
                    project.version
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {badgeText}
                </span>
              </div>
              <h2
                id="modal-project-title"
                className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
              >
                {project.title}
              </h2>
            </div>
          </div>

          <button
            ref={el=>{this.closeButton=el}}
            type="button"
            onClick={onClose}
            aria-label={modalCopy.closeLabel}
            className="liquid-glass-control flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200"
          >
            <X className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15px]">
            {project.description[lang]}
          </p>

          <a href={SCREENSHOTS[project.id]} target="_blank" rel="noopener noreferrer" className="mt-4 block"><img className="modal-screenshot" src={SCREENSHOTS[project.id]} alt={project.title}/></a>
          <p className="mt-2 project-time" style={{textAlign:'left'}}>{releaseLabel(info,lang,now)}{info?.date?' · '+new Date(info.date).toLocaleString(lang):''}</p>
          {info?.tag&&project.version&&!project.version.startsWith(info.tag)&&<p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{lang==='ru'?'На скриншоте показана версия в разработке: ':'Preview shows development build: '}{project.version}</p>}
          {/* Structured metadata */}
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 border-y border-slate-900/10 py-3.5 text-xs dark:border-white/10">
            <div>
              <dt className="text-slate-500 dark:text-slate-400">
                {sectionCopy.compatibilityLabel}
              </dt>
              <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                {project.compatibility[lang]}
              </dd>
            </div>
            {project.authors && (
              <div>
                <dt className="text-slate-500 dark:text-slate-400">
                  {sectionCopy.authorsLabel}
                </dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {project.authors[lang]}
                </dd>
              </div>
            )}
          </dl>

          {/* Complete feature list */}
          <details className="mt-5 liquid-glass-control rounded-xl p-3">
            <summary className="cursor-pointer font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {modalCopy.allFeaturesTitle}
            </summary>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-[13px] leading-snug text-slate-700 dark:text-slate-200 sm:grid-cols-2">
              {project.features[lang].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </details>
          {!!info?.assets.length&&<details className="mt-3 liquid-glass-control rounded-xl p-3"><summary className="cursor-pointer text-sm font-semibold">{lang==='ru'?'Файлы релиза':'Release assets'}</summary><ul className="mt-3 space-y-2">{info.assets.map(a=><li key={a.name} className="text-xs"><a className="break-all hover:underline" href={a.browser_download_url}>{a.name}</a>{a.size>0?' · '+(a.size/1048576).toFixed(1)+' MB':''}</li>)}</ul></details>}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-900/10 p-5 dark:border-white/10 sm:px-6 sm:py-4">
          {source&&<a href={source.browser_download_url} className="liquid-glass-control rounded-xl px-4 py-3 text-xs font-semibold">{lang==='ru'?'Исходники + сборщик':'Source + builder'}</a>}
          {exe&&<a href={exe.browser_download_url} className="rounded-xl bg-amber-400 px-4 py-3 text-xs font-bold text-slate-950">{lang==='ru'?'Скачать EXE':'Download EXE'}</a>}
          {info?.exists?<><a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-control inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-100"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>{modalCopy.openGithub}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-65" aria-hidden="true" />
          </a>

          <a
            href={project.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{modalCopy.openReleases}</span>
          </a></>:<span className="release-pending text-sm">{lang==='ru'?'Релиз готовится':'Release pending'}</span>}
        </div>
      </div>
    </div>
  );
}
}
