import { PROJECTS, type Language } from '../data/projects';
import { UI_COPY } from '../data/translations';
import { formatProjectCountLabel } from '../utils/hubLogic';

interface HeroProps {
  lang: Language;
}

export function Hero({ lang }: HeroProps) {
  const copy = UI_COPY[lang].hero;
  const projectCountText = formatProjectCountLabel(PROJECTS.length, lang);

  return (
    <section id="top" className="pt-8 pb-8 sm:pt-12 sm:pb-10">
      <div className="max-w-3xl">
        {/* Minimal yellow accent bar */}
        <div
          aria-hidden="true"
          className="mb-4 h-[3px] w-9 rounded-full bg-amber-500 dark:bg-amber-400"
        />

        <h1
          className="font-display font-extrabold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.15rem)', lineHeight: 1.08 }}
        >
          {copy.title}
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
          {copy.subtitle}
        </p>

        {/* Compact unboxed indicators (no fake stats, no pill clutter) */}
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
          <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">
            {projectCountText}
          </span>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            ·
          </span>
          <span className="whitespace-nowrap">{copy.indicators.free}</span>
          <span
            aria-hidden="true"
            className="hidden text-slate-400 sm:inline dark:text-slate-600"
          >
            ·
          </span>
          <span className="w-full whitespace-nowrap sm:w-auto">{copy.indicators.openSource}</span>
        </div>
      </div>
    </section>
  );
}
