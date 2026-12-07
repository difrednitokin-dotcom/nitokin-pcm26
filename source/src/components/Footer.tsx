import type { Language } from '../data/projects';
import { UI_COPY } from '../data/translations';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const copy = UI_COPY[lang].footer;

  return (
    <footer className="mt-10 border-t border-slate-900/10 py-6 dark:border-white/10">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-start justify-between gap-2 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <span className="font-display font-semibold text-slate-700 dark:text-slate-300">
          {copy.copyright}
        </span>
        <span>{copy.disclaimer}</span>
      </div>
    </footer>
  );
}
