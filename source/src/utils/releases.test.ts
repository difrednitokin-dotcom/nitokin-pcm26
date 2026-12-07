import test from 'node:test';import assert from 'node:assert/strict';import {formatRelative,releaseLabel,dateFromRelease,releaseMarker,emptyRelease,baseline,exeAsset,sourceAsset} from './releases';
const now=Date.parse('2026-12-07T18:00:00Z');
test('relative time RU and EN',()=>{assert.match(formatRelative('2026-12-07T17:55:00Z','ru',now),/5.*мин/);assert.match(formatRelative('2026-12-06T18:00:00Z','en',now),/1 day/);assert.match(formatRelative('2026-12-02T18:00:00Z','ru',now),/5.*дн/)});
test('no invented dates',()=>{assert.equal(releaseLabel(emptyRelease,'ru',now),'Релиз готовится');assert.match(releaseLabel(baseline['pcm26-trainer'],'ru',now),/^Обновлено /);assert.equal(baseline['pcm26-trainer'].tag,'v0.9.8')});
test('published versus updated release',()=>{assert.equal(dateFromRelease({published_at:'2026-12-01T12:00:00Z',updated_at:'2026-12-01T12:00:10Z'}).kind,'published');assert.equal(dateFromRelease({published_at:'2026-12-01T12:00:00Z',assets:[{updated_at:'2026-12-02T12:00:00Z'}]}).kind,'updated')});
test('real known downloads only',()=>{assert.ok(exeAsset(baseline['pcm26-trainer']));assert.ok(sourceAsset(baseline['pcm26-ru-loc']));assert.equal(exeAsset(emptyRelease),undefined)});

test('subsequent version counts as update even with unchanged release timestamps',()=>{assert.equal(dateFromRelease({published_at:'2026-12-01T12:00:00Z',updated_at:'2026-12-01T12:00:00Z'},true).kind,'updated')});
test('release markers expire after seven days',()=>{const t=Date.parse('2026-12-08T00:00:00Z');assert.equal(releaseMarker(baseline['pcm26-trainer'],t),'UPD');assert.equal(releaseMarker(baseline['pcm26-race-modifier'],t),'NEW');assert.equal(releaseMarker(baseline['pcm26-ru-flag-fix'],t+7*86400000),null);assert.equal(releaseMarker(emptyRelease,t),null)});
