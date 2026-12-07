import type { Language } from './projects';

export interface UiCopy {
  header: {
    subtitle: string;
    communityLabel: string;
    themeToLight: string;
    themeToDark: string;
    langSwitchLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    indicators: {
      free: string;
      openSource: string;
    };
  };
  projectsSection: {
    title: string;
    countLabel: string;
    detailsButton: string;
    githubButton: string;
    releasesButton: string;
    authorsLabel: string;
    compatibilityLabel: string;
    featuresLabel: string;
    moreFeatures: (count: number) => string;
    versionUnlisted: string;
  };
  modal: {
    closeLabel: string;
    allFeaturesTitle: string;
    openGithub: string;
    openReleases: string;
  };
  community: {
    feedbackPrompt: string;
    githubTitle: string;
    githubDesc: string;
    redditTitle: string;
    redditDesc: string;
    telegramTitle: string;
    telegramDesc: string;
    communityTitle: string;
    communityDesc: string;
  };
  footer: {
    copyright: string;
    disclaimer: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  ru: {
    header: {
      subtitle: 'Pro Cycling Manager Hub',
      communityLabel: 'Игровое сообщество',
      themeToLight: 'Включить светлую тему',
      themeToDark: 'Включить тёмную тему',
      langSwitchLabel: 'Переключить язык на английский',
    },
    hero: {
      title: 'Pro Cycling Manager Hub',
      subtitle: 'Русификаторы, трейнеры, модификации и инструменты для Pro Cycling Manager.',
      indicators: {
        free: 'Бесплатное распространение',
        openSource: 'Проекты на GitHub',
      },
    },
    projectsSection: {
      title: 'Готовые проекты',
      countLabel: 'Всего проектов',
      detailsButton: 'Подробнее',
      githubButton: 'GitHub',
      releasesButton: 'Скачать релиз',
      authorsLabel: 'Авторы',
      compatibilityLabel: 'Совместимость',
      featuresLabel: 'Ключевые особенности',
      moreFeatures: (count: number) => `И ещё ${count} в описании`,
      versionUnlisted: 'Релиз на GitHub',
    },
    modal: {
      closeLabel: 'Закрыть окно проекта',
      allFeaturesTitle: 'Полный список возможностей',
      openGithub: 'Репозиторий GitHub',
      openReleases: 'Релизы и загрузка',
    },
    community: {
      feedbackPrompt:
        'Независимые фанатские инструменты для серии Pro Cycling Manager. Исходный код, релизы и обсуждения доступны на официальных площадках.',
      githubTitle: 'GitHub Releases',
      githubDesc: 'Все релизы, исходный код и история изменений',
      redditTitle: 'Reddit',
      redditDesc: 'Обсуждение и обратная связь',
      telegramTitle: 'Telegram',
      telegramDesc: 'Новости обновлений и связь с автором',
      communityTitle: 'Игровое сообщество',
      communityDesc: 'Обсуждения, руководства и поддержка игроков',
    },
    footer: {
      copyright: '© 2026 SST Ξ NITOKIN',
      disclaimer: 'Независимый фанатский проект · Только одиночная игра',
    },
  },
  en: {
    header: {
      subtitle: 'Pro Cycling Manager Hub',
      communityLabel: 'Gaming community',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      langSwitchLabel: 'Switch language to Russian',
    },
    hero: {
      title: 'Pro Cycling Manager Hub',
      subtitle: 'Localizations, trainers, gameplay modifiers, and utilities for Pro Cycling Manager.',
      indicators: {
        free: 'Free distribution',
        openSource: 'Projects on GitHub',
      },
    },
    projectsSection: {
      title: 'Released Projects',
      countLabel: 'Total projects',
      detailsButton: 'Details',
      githubButton: 'GitHub',
      releasesButton: 'Download release',
      authorsLabel: 'Authors',
      compatibilityLabel: 'Compatibility',
      featuresLabel: 'Key features',
      moreFeatures: (count: number) => `+${count} more inside`,
      versionUnlisted: 'Available on GitHub',
    },
    modal: {
      closeLabel: 'Close project modal',
      allFeaturesTitle: 'Complete feature list',
      openGithub: 'GitHub Repository',
      openReleases: 'Releases & Downloads',
    },
    community: {
      feedbackPrompt:
        'Independent fan-made tools for the Pro Cycling Manager series. Source code, releases, and community discussions are available across our official channels.',
      githubTitle: 'GitHub Releases',
      githubDesc: 'All releases, source code, and changelogs',
      redditTitle: 'Reddit',
      redditDesc: 'Community threads and feedback',
      telegramTitle: 'Telegram',
      telegramDesc: 'Release updates and direct contact',
      communityTitle: 'Gaming Community',
      communityDesc: 'Player guides, discussions, and support',
    },
    footer: {
      copyright: '© 2026 SST Ξ NITOKIN',
      disclaimer: 'Independent fan project · Single-player only',
    },
  },
};
