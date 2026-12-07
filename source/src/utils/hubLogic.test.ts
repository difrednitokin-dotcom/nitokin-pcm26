import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/projects';
import {
  formatProjectCountLabel,
  getCardPreviewFeatures,
  getNextLanguage,
  getNextTheme,
  getProjectBadgeText,
  getProjectById,
  parseStoredLanguage,
  parseStoredTheme,
} from './hubLogic';

test('catalog contains exactly 4 projects in expected order', () => {
  assert.equal(PROJECTS.length, 4);
  assert.deepEqual(
    PROJECTS.map((p) => p.id),
    ['pcm26-ru-loc', 'pcm26-trainer', 'pcm26-race-modifier', 'pcm26-ru-flag-fix']
  );
});

test('Project #3 matches the provided v0.18 screenshot', () => {
  const raceMod = getProjectById('pcm26-race-modifier');
  assert.ok(raceMod);
  assert.equal(raceMod.version, 'v0.18 Beta');
  assert.equal(getProjectBadgeText(raceMod, 'ru'), 'v0.18 Beta');
  assert.equal(getProjectBadgeText(raceMod, 'en'), 'v0.18 Beta');
});

test('Confirmed project versions match specification', () => {
  assert.equal(getProjectById('pcm26-ru-loc')?.version, 'v1.7');
  assert.equal(getProjectById('pcm26-trainer')?.version, 'v0.9.8 Beta');
  assert.equal(getProjectById('pcm26-ru-flag-fix')?.version, 'v1.0.4');
});

test('Every project has matching Russian and English feature counts', () => {
  for (const project of PROJECTS) {
    assert.ok(project.features.ru.length >= 9, `${project.id} missing RU features`);
    assert.equal(
      project.features.ru.length,
      project.features.en.length,
      `${project.id} RU/EN feature count mismatch`
    );
  }
});

test('Russian and English project count pluralization works accurately', () => {
  assert.equal(formatProjectCountLabel(1, 'ru'), '1 проект');
  assert.equal(formatProjectCountLabel(4, 'ru'), '4 проекта');
  assert.equal(formatProjectCountLabel(5, 'ru'), '5 проектов');
  assert.equal(formatProjectCountLabel(4, 'en'), '4 projects');
  assert.equal(formatProjectCountLabel(1, 'en'), '1 project');
});

test('Card preview slicing returns requested count and accurate remainder', () => {
  const loc = getProjectById('pcm26-ru-loc')!;
  const preview = getCardPreviewFeatures(loc, 'ru', 5);
  assert.equal(preview.visible.length, 5);
  assert.equal(preview.remainingCount, 7);
});

test('Theme and language toggles and storage parsers behave deterministically', () => {
  assert.equal(getNextLanguage('ru'), 'en');
  assert.equal(getNextLanguage('en'), 'ru');
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(parseStoredLanguage(null), 'ru');
  assert.equal(parseStoredLanguage('en'), 'en');
  assert.equal(parseStoredTheme(null), 'dark');
  assert.equal(parseStoredTheme('light'), 'light');
});
