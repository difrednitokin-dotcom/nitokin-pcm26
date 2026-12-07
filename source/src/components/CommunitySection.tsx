import { ArrowUpRight, Gamepad2, Github, MessageSquare, Send } from 'lucide-react';
import { SOCIAL_LINKS, type Language } from '../data/projects';
import { UI_COPY } from '../data/translations';

interface CommunitySectionProps {
  lang: Language;
}

export function CommunitySection({ lang }: CommunitySectionProps) {
  const copy = UI_COPY[lang].community;

  const links = [
    {
      id: 'github',
      title: copy.githubTitle,
      desc: copy.githubDesc,
      href: SOCIAL_LINKS.githubReleases,
      icon: <Github className="h-[18px] w-[18px]" aria-hidden="true" />,
    },
    {
      id: 'reddit',
      title: copy.redditTitle,
      desc: copy.redditDesc,
      href: SOCIAL_LINKS.reddit,
      icon: <MessageSquare className="h-[18px] w-[18px]" aria-hidden="true" />,
    },
    {
      id: 'telegram',
      title: copy.telegramTitle,
      desc: copy.telegramDesc,
      href: SOCIAL_LINKS.telegram,
      icon: <Send className="h-[17px] w-[17px]" aria-hidden="true" />,
    },
    {
      id: 'community',
      title: copy.communityTitle,
      desc: copy.communityDesc,
      href: SOCIAL_LINKS.community,
      icon: <Gamepad2 className="h-[18px] w-[18px]" aria-hidden="true" />,
    },
  ];

  return (
    <section
      aria-label={lang === 'ru' ? 'Ссылки и сообщество' : 'Links and community'}
      className="mt-8 space-y-5 sm:mt-10"
    >
      {/* Clean full-width glass banner matching Liquid Glass reference */}
      <div className="liquid-glass flex items-start gap-4 rounded-2xl px-5 py-4 sm:items-center sm:px-6 sm:py-5">
        <div className="liquid-glass-control flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-amber-600 dark:text-amber-400">
          <MessageSquare className="h-[18px] w-[18px]" aria-hidden="true" />
        </div>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {copy.feedbackPrompt}
        </p>
      </div>

      {/* Symmetrical 4-column channel links */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass liquid-glass-interactive group flex flex-col justify-between rounded-2xl p-4 sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-800 dark:text-slate-100">{item.icon}</span>
              <ArrowUpRight
                className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-amber-400"
                aria-hidden="true"
              />
            </div>
            <div className="mt-4">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
