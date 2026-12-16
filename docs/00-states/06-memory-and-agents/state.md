---
id: state-06-memory-and-agents
node_type: state
theme: Память (brain) как основа стройки + агентская система (шлюз agents-manager) + показ (docs из brain, Mini App)
status: active
owner: jenya.stasik@gmail.com
opened: 2026-12-14
updated: 2026-12-16
agents: [чат «Память и агенты» — топик [ff_future], папка этого репо после /bind]
plans: [analyses/2026-12-14-roadmap/]
---

# STATE-06 — память + агенты: навигатор чата (читать первым после /bind)

**Кто ты.** Чат «Память и агенты». Ведёшь: (1) brain — хранилище, на котором строится всё; (2) агентскую систему поверх него (шлюз agents-manager); (3) показ — docs читает данные из brain, Mini App в Telegram. Вырос из чата «Память проекта (brain)» rentacar (14.12), роль расширил владелец (№3–№5).
**Слова владельца дословно:** `inputs/owner-verbatim-2026-12-14.md` (№1–№5). Пересказ ниже — гипотеза, при споре прав дословный файл.

## Цель его словами
«память для нас крайне важна для стройки… очень приоритетна»; агенты «значительно улучшить эту стройку»; «для старта нам нужно брейн сделать», внутри — системные данные, которые не редактируются, но «само улучшаются версиями, дополнениями»; «максимально быстро поняли, с какой точки мы можем получать опыт и с помощью этой же системы доработали и продолжали улучшать модуль + агентская система».

## Где что (пути — на сервере)
| что | где |
|---|---|
| brain (код) | этот репо, `packages/brain` (сервис: record · find · read · link), `packages/brain-mcp` (MCP, байт-копия контракта) |
| прежний навигатор brain | `docs/00-states/03-brain-productization/state.md` (26.10, W1–W27 — не терять) |
| шлюз, живой | `/srv/apps/agents-manager` (master; локальные правки `.env` — не трогать, не переключать ветку) |
| шлюз, новая ветка | worktree `/srv/apps/agents-manager-chat-control` (`feat/chat-control`: связи между чатами, /stop /wait /go; не выложено) |
| стратегия агентской команды | там же `docs/01-project/strategy/2026-12-agent-team-on-memory/` (FINDINGS · STRATEGY · OWNER-ASKS O1–O67 · PROTOTYPES-PLAN) |
| подключение brain к ходу | шлюз `src/claude-runner/brain-mcp.ts`, флаг `GATEWAY_BRAIN_MCP=1` (OFF), путь к brain-mcp — на Mac |
| платформа docs (docs.brocars.ae) | `/srv/test/rentacar-bp-docs-app/apps/bp-docs` (ветка `feat/bp-docs-platform`; React 19 + Vite + сервер + Postgres); журнал версий — `/srv/test/rentacar-bp-t86/docs/plan/domains/native-crm-launch/bp-waves/RELEASES.md` |
| что rentacar ждёт от brain | `/srv/test/rentacar-bp-data/docs/0.0.state/1-bootstrap-mvp/directions/5-prototypes-front/mechanisms/02-memory-brain/` (REQUIREMENTS BR-1…14, TASKS 1–8); структура проекта v3 — `mechanisms/03-project-structure/` |
| дорожная карта (готова, гипотеза до «да») | `analyses/2026-12-14-roadmap/SYNTHESIS.md` (+ 00-BRIEF · A-practitioner · B-inversion) |
| план запуска этапов 0–2 (гипотеза до «да») | `analyses/2026-12-14-launch-variants/SYNTHESIS.md` (+ V1–V3, CHRONICLE — как шла работа) |
| **итог ночи: память + управление агентами** | `analyses/2026-12-14-deep-waves/cross/FINAL.md` (свод треков `mem/SYNTHESIS.md`, `agt/SYNTHESIS.md`; дебаты `*/debates/`; упущенное `*/GAPS.md`) |
| **итог честно: что получили, что взять, как запустить** | `RESULT-2026-12-15.md` · решения `decisions/` (01 — бюджет гибкий, его слово №8) · рецепт волн `recipes/` |
| **шаг 2 (шлюз): что произойдёт, что нужно от вас** | `analyses/2026-12-15-step2-prep/PLAN-what-happens.md` (+ контекст, A/B/C «как понял», ответы главного) |
| **проба памяти + проект коммуникации и поиска (16.12)** | `analyses/2026-12-16-probe-and-design/SYNTHESIS.md` (проба `probe/`, проекты `design/A·B·C`); CLI-обвязка — worktree `/srv/apps/ff-core-probe` |
| журнал входов/выходов | `log.md` |

## Факты (14.12)
- **brain на сервере не запущен** (pm2: `agent`, `investor-front`). Живой — на Mac. Каталог данных памяти открывать запрещено хуком — только через MCP-инструменты `mcp__ff-brain__*` (в сессиях на сервере их пока нет).
- brain уже умеет: системные узлы append-only с версиями (`src/domain/genesis.ts:60–63`), `supersedes`, proposed/accepted/superseded, `sys:prompt-layer` + линза `compose` (правила по боту/чату/теме). Нет: правил по узлу структуры, событий/триггеров, сумм, рубильника, аудита.
- В шлюзе «контекст из памяти» — заглушка. Mini App нет нигде.

## Открыто владельцу (обновлено 15.12 — подробно в `handoffs/2026-12-15-HANDOFF.md`)
1. Шаг 2 шлюза: «да — выкладка А на живой бот с выключенными флагами»?
2. «Ветки и мержи» памяти — как в git (ветка правок, сравнение, слияние)? — гипотеза.
3. Проба памяти упирается в запрет среды на запуск brain-mcp вне шлюза — путь через тесты пакета; если мало — разрешение на тестовую копию.

## Границы
Код brain — своя ветка/worktree от `main`, мерж после «да». Этот репо: на диск — только по явному слову владельца (`.claude/rules/doc-tree.md`), не коммитить без просьбы. Живые сервисы не рестартить — руки владельца. Всё без его слова — гипотеза.

## Первый ход (после /bind, новая сессия)
1. **Последний хендофф `handoffs/2026-12-15-HANDOFF.md`** → этот файл → `log.md` (последняя строка) → `RESULT-2026-12-15.md` → `analyses/2026-12-14-deep-waves/cross/FINAL.md` (итог, план внедрения) → `analyses/2026-12-14-launch-variants/SYNTHESIS.md` → при нужде `analyses/2026-12-14-roadmap/SYNTHESIS.md`.
2. `git -C /srv/apps/ff-core-concept status --short | head` и `git -C /srv/apps/agents-manager-chat-control log --oneline -3`.
3. Владельцу три строки: кто я · где остановились · что дальше. Новую работу — после его ответа.

## Связь с другими чатами
rentacar (чат 2, главный) — файлы в `…/mechanisms/02-memory-brain/` (`to-chat2-NN.md` / `from-chat2-NN.md`, хендоффы `handoffs/`). Шлюз — его чаты пишут в свою ветку; общее — через владельца.
