export type Language = 'ru' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  ru: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  order: number;
  title: string;
  category: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  version: string | null;
  statusNote: LocalizedText | null;
  authors: LocalizedText | null;
  compatibility: LocalizedText;
  features: {
    ru: string[];
    en: string[];
  };
  githubUrl: string;
  releasesUrl: string;
}

export const BRAND_LOGO_URL = './assets/brand.png';
export const HERO_BACKGROUND_URL = './assets/cycling-background.webp';
export const SCREENSHOTS:Record<string,string> = {
  'pcm26-ru-loc':'./assets/screenshots/localization.webp',
  'pcm26-trainer':'./assets/screenshots/trainer.webp',
  'pcm26-race-modifier':'./assets/screenshots/race-modifier.webp',
  'pcm26-ru-flag-fix':'./assets/screenshots/flag-fix.webp',
};
export const SOCIAL_LINKS = {
  github: 'https://github.com/difrednitokin-dotcom',
  githubReleases: 'https://github.com/difrednitokin-dotcom?tab=repositories',
  reddit: 'https://www.reddit.com/r/procyclingmanager/',
  telegram: 'https://t.me/Tinnikos',
  community: 'https://pcm-online.net.ru/',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pcm26-ru-loc',
    order: 1,
    title: 'PCM 26 Russian Localization',
    category: {
      ru: 'Локализация',
      en: 'Localization',
    },
    summary: {
      ru: 'Русификатор Pro Cycling Manager 26.',
      en: 'Russian localization package for Pro Cycling Manager 26.',
    },
    description: {
      ru: 'Полная русскоязычная локализация интерфейса, карьерных режимов, характеристик гонщиков, тренировок, контрактов и внутриигровых событий с безопасной установкой и проверкой целостности.',
      en: 'Complete Russian localization covering menus, career modes, rider attributes, training, contracts, and in-game events with safe installation and SHA-256 verification.',
    },
    version: 'v1.7',
    statusNote: null,
    authors: {
      ru: 'Tin Niko и сообщество PCM USSR',
      en: 'Tin Niko and the PCM USSR community',
    },
    compatibility: {
      ru: 'Steam и автономные версии игры',
      en: 'Steam and standalone game editions',
    },
    features: {
      ru: [
        '5 562 переведённые записи.',
        'Перевод интерфейса и меню.',
        'Перевод режимов карьеры.',
        'Перевод характеристик гонщиков.',
        'Перевод тренировок, контрактов и событий.',
        'Поддержка кириллицы.',
        'Автоматический поиск игры.',
        'Установка, обновление и удаление перевода.',
        'Резервное копирование оригинальных файлов.',
        'Проверка целостности SHA-256.',
        'Светлая и тёмная темы.',
        'Поддержка Steam и автономных версий игры.',
      ],
      en: [
        '5,562 translated entries.',
        'Interface and menu translation.',
        'Career modes translation.',
        'Rider attributes translation.',
        'Training, contracts, and events translation.',
        'Full Cyrillic character support.',
        'Automatic game folder detection.',
        'Install, update, and uninstall localization.',
        'Automatic backup of original files.',
        'SHA-256 integrity verification.',
        'Light and dark UI themes.',
        'Support for Steam and standalone game versions.',
      ],
    },
    githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian',
    releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases',
  },
  {
    id: 'pcm26-trainer',
    order: 2,
    title: 'PCM 26 Trainer',
    category: {
      ru: 'Трейнер и редактор',
      en: 'Trainer & Editor',
    },
    summary: {
      ru: 'Многофункциональный трейнер и расширенный редактор карьеры.',
      en: 'Multifunctional trainer and extended career database editor.',
    },
    description: {
      ru: 'Инструмент для тонкого управления состоянием гонщиков и редактирования баз данных CDB в командной карьере и режиме Pro Cyclist с готовыми пресетами и резервным копированием сохранений.',
      en: 'Comprehensive utility for managing rider condition and editing CDB career databases across Team Career and Pro Cyclist modes with presets and save backups.',
    },
    version: 'v0.9.8 Beta',
    statusNote: null,
    authors: null,
    compatibility: {
      ru: 'Pro Cyclist и командная карьера',
      en: 'Pro Cyclist and Team Career modes',
    },
    features: {
      ru: [
        'Управление физическим состоянием гонщиков.',
        'Управление формой, усталостью и свежестью.',
        'Управление выносливостью и запасом сил.',
        'Управление опытом и развитием гонщиков.',
        'Управление потенциалом.',
        'Поддержка Pro Cyclist.',
        'Поддержка командной карьеры.',
        'Управление всей командой.',
        'Готовые пресеты.',
        'Расширенный редактор базы данных CDB.',
        'Редактирование гонщиков, команд и контрактов.',
        'Резервное копирование сохранений.',
        'Автоматическое определение игры.',
        'Многоязычный интерфейс.',
        'Светлая и тёмная темы.',
        'Компактный режим.',
      ],
      en: [
        'Rider physical condition management.',
        'Form, fatigue, and freshness control.',
        'Stamina and energy reserve control.',
        'Experience and rider progression control.',
        'Potential rating management.',
        'Pro Cyclist mode support.',
        'Team Career mode support.',
        'Full team management.',
        'Built-in ready-to-use presets.',
        'Extended CDB database editor.',
        'Edit riders, teams, and contracts.',
        'Save file backup utility.',
        'Automatic game detection.',
        'Multilingual user interface.',
        'Light and dark UI themes.',
        'Compact window mode.',
      ],
    },
    githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer',
    releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases',
  },
  {
    id: 'pcm26-race-modifier',
    order: 3,
    title: 'PCM 26 Race Modifier',
    category: {
      ru: 'Модификатор гонки',
      en: 'Race Modifier',
    },
    summary: {
      ru: 'Отдельный модификатор механики гонки.',
      en: 'Dedicated standalone race mechanics modifier.',
    },
    description: {
      ru: 'Основная функция — расширение доступности команды «Сесть на колесо» за пределами стандартной дистанции активации. Предназначен для одиночной игры.',
      en: 'Primary function — extending the availability of the "Follow" / drafting command beyond its standard activation distance. Designed strictly for single-player.',
    },
    version: 'v0.18 Beta',
    statusNote: {
      ru: 'Только одиночная игра',
      en: 'Single-player only',
    },
    authors: null,
    compatibility: {
      ru: 'Одиночный режим гонки',
      en: 'Single-player race mode',
    },
    features: {
      ru: [
        'Ранняя активация следования за гонщиком.',
        'Настраиваемый множитель дистанции.',
        'Режим работы на всей дистанции.',
        'Управление модификацией во время гонки.',
        'Автоматическое определение игры.',
        'Компактный интерфейс.',
        'Закрепление окна поверх игры.',
        'Светлая и тёмная темы.',
        'Техническая диагностика.',
      ],
      en: [
        'Early activation of rider following.',
        'Configurable distance multiplier.',
        'Full-stage distance mode.',
        'Live modifier control during the race.',
        'Automatic game detection.',
        'Compact interface layout.',
        'Always-on-top window pinning.',
        'Light and dark UI themes.',
        'Technical diagnostics panel.',
      ],
    },
    githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier',
    releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases',
  },
  {
    id: 'pcm26-ru-flag-fix',
    order: 4,
    title: 'PCM 26 Russian Flag Fix',
    category: {
      ru: 'Утилита текстур',
      en: 'Texture Utility',
    },
    summary: {
      ru: 'Утилита восстановления национального флага российских гонщиков.',
      en: 'Utility for restoring the national flag of Russian riders.',
    },
    description: {
      ru: 'Автоматизированная утилита для замены белого флага на российский триколор через отдельный PAK-модуль с автоматической подготовкой декодера Oodle и проверкой целостности файлов.',
      en: 'Automated utility that replaces the blank white flag with the Russian tricolor via an isolated PAK package, handling Oodle decoding and file integrity checks automatically.',
    },
    version: 'v1.0.4',
    statusNote: null,
    authors: null,
    compatibility: {
      ru: 'Установка через отдельный PAK',
      en: 'Installed via isolated PAK package',
    },
    features: {
      ru: [
        'Замена белого флага на российский триколор.',
        'Автоматическое определение папки игры.',
        'Определение версии игры.',
        'Определение Steam Build ID при наличии.',
        'Обработка четырёх атласов игровых текстур.',
        'Установка через отдельный PAK.',
        'Автоматическая подготовка декодера Oodle.',
        'Проверка целостности файлов.',
        'Без перезаписи базовых архивов игры.',
      ],
      en: [
        'Replaces the blank white flag with the Russian tricolor.',
        'Automatic game directory detection.',
        'Automatic game version detection.',
        'Steam Build ID detection when available.',
        'Processes four in-game texture atlases.',
        'Clean installation via an isolated PAK.',
        'Automatic Oodle decoder preparation.',
        'File integrity verification.',
        'Without overwriting original base game archives.',
      ],
    },
    githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix',
    releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases',
  },
];
