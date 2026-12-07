# SST Ξ NITOKIN — Pro Cycling Manager Hub

Сайт: https://difrednitokin-dotcom.github.io/nitokin-pcm26/

Обновлённый дизайн Liquid Glass на основе предоставленного проекта Gemini. Четыре проекта, карусель реальных скриншотов, отдельный раздел предстоящих проектов, RU/EN, две темы, карточки с автоматически обновляемыми датами и ссылками GitHub.

## Сборка

В каталоге исходников выполните `npm install`, `npm test`, `npm run build`. Нужен Node.js 22. При обычной сборке используются React 19, TypeScript, Vite, Tailwind CSS и Lucide React. Не требуются API-ключи, сервер, Python или Gemini. Базовый путь относительный, поэтому сборка совместима с project GitHub Pages.

В архиве `dist/` находится также готовая автономная статическая сборка, созданная локальным резервным компилятором TypeScript/Tailwind на доступном React 16.0; исходники совместимы с React 19. Резервная сборка прошла браузерные проверки с тестовыми ответами GitHub API. Обычная сборка Vite не проверена в данной среде из-за недоступности npm. На GitHub опубликован статический вариант, если публикация выполнена успешно.

## Данные GitHub

`src/utils/releases.ts` — конфигурация репозиториев и получение даты опубликованных релизов. Используется публичный REST API без токена, кэш 5 минут и относительные даты, обновляемые каждые 30 секунд. Если релиз не опубликован, ссылка на скачивание не показывается. При недоступности API используются предыдущий кэш и известные ссылки на опубликованные EXE, без выдуманного времени. Версии на скриншотах могут отличаться от опубликованных.

Все четыре репозитория и релиза опубликованы. Резервные данные проверены через GitHub Releases API: [russian v1.7](https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/tag/v1.7) · [trainer v0.9.8](https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/tag/v0.9.8) · [race-modifier v0.18](https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/tag/v0.18) · [flag-fix v1.0.4](https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/tag/v1.0.4). Предварительные релизы отображаются наряду со стабильными.

## Публикация

GitHub Pages: ветка `main`, корень `/`. Содержимое `dist/` копируется в корень репозитория; исходники отдельно в `source/`. Старые публикации и релизы не перезаписываются. Сайт не связан официально с Cyanide Studio или NACON.
