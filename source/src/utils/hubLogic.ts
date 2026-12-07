import { PROJECTS, type Language, type ProjectItem, type Theme } from '../data/projects';

export function formatProjectCountLabel(count: number, lang: Language): string {
  if (lang === 'en') {
    return `${count} ${count === 1 ? 'project' : 'projects'}`;
  }
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return `${count} проект`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} проекта`;
  }
  return `${count} проектов`;
}

export function getNextLanguage(current: Language): Language {
  return current === 'ru' ? 'en' : 'ru';
}

export function getNextTheme(current: Theme): Theme {
  return current === 'dark' ? 'light' : 'dark';
}

export function getProjectById(id: string | null): ProjectItem | null {
  if (!id) return null;
  return PROJECTS.find((p) => p.id === id) ?? null;
}

export function getProjectBadgeText(project: ProjectItem, lang: Language): string {
  if (project.version) {
    return project.version;
  }
  if (project.statusNote) {
    return project.statusNote[lang];
  }
  return project.category[lang];
}

export function getCardPreviewFeatures(
  project: ProjectItem,
  lang: Language,
  limit = 5
): { visible: string[]; remainingCount: number } {
  const list = project.features[lang];
  const visible = list.slice(0, limit);
  const remainingCount = Math.max(0, list.length - visible.length);
  return { visible, remainingCount };
}

export function parseStoredLanguage(value: string | null): Language {
  return value === 'en' ? 'en' : 'ru';
}

export function parseStoredTheme(value: string | null): Theme {
  return value === 'light' ? 'light' : 'dark';
}
