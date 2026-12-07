import { Gamepad2, Github, Moon, Send, Sun } from 'lucide-react';
import { SOCIAL_LINKS, type Language, type Theme } from '../data/projects';
import { UI_COPY } from '../data/translations';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  lang: Language;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

function RedditGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
    >
      <circle cx="12" cy="14" r="6" />
      <path d="M12 8l1.6-4.2L17 4.6" />
      <circle cx="18" cy="5" r="1.1" />
      <circle cx="9.8" cy="13.4" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="13.4" r="0.8" fill="currentColor" stroke="none" />
      <path d="M9.7 16.2a3.6 3.6 0 0 0 4.6 0" />
      <path d="M6.3 12.2a1.7 1.7 0 0 0-1.1 3" />
      <path d="M17.7 12.2a1.7 1.7 0 0 1 1.1 3" />
    </svg>
  );
}

export function Header({ lang, theme, onToggleLang, onToggleTheme }: HeaderProps) {
  const copy = UI_COPY[lang].header;

  return (
    <header className="w-full pt-5 pb-3 sm:pt-7 sm:pb-4">
      <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand logo + SST Ξ NITOKIN + subtle caption */}
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          <div className="liquid-glass-control flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-2">
            <BrandMark size="sm" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap dark:text-white sm:text-lg">
              SST Ξ NITOKIN
            </span>
            <span className="text-[11px] font-medium tracking-wide text-slate-600 whitespace-nowrap dark:text-slate-400">
              {copy.subtitle}
            </span>
          </div>
        </a>

        {/* Right: Compact glassmorphic utility & social controls */}
        <nav
          aria-label={lang === 'ru' ? 'Быстрые действия и ссылки' : 'Quick actions and links'}
          className="flex items-center gap-2 shrink-0"
        >
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={copy.langSwitchLabel}
            className="liquid-glass-control flex h-10 min-w-[44px] cursor-pointer items-center justify-center rounded-xl px-3 font-display text-xs font-bold tracking-wider text-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-100"
          >
            {lang === 'ru' ? 'EN' : 'RU'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.themeToLight : copy.themeToDark}
            title={theme === 'dark' ? copy.themeToLight : copy.themeToDark}
            className="liquid-glass-control flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px] text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px] text-slate-700" aria-hidden="true" />
            )}
          </button>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200"
          >
            <Github className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>

          <a
            href={SOCIAL_LINKS.reddit}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reddit"
            title="Reddit"
            className="liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200"
          >
            <RedditGlyph />
          </a>

          <a
            href={SOCIAL_LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            title="Telegram"
            className="liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200"
          >
            <Send className="h-[17px] w-[17px]" aria-hidden="true" />
          </a>

          <a
            href={SOCIAL_LINKS.community}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.communityLabel}
            title={copy.communityLabel}
            className="liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200"
          >
            <Gamepad2 className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
