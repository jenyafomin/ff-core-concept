export const meta = {
  name: 'deep-waves-A',
  description: 'Память + управление агентами: разбор до базы → 9 независимых вариантов на трек → 3 критика на трек',
  phases: [
    { title: 'Decompose', detail: 'ведущий трека разбирает вопрос до базы, выбирает 3 линзы' },
    { title: 'Variants', detail: '3 линзы × Sonnet/Opus/Fable = 9 независимых вариантов на трек' },
    { title: 'Critique', detail: '3 критика читают все 9 и пишут правила для новой серии' },
  ],
}

const R = '/srv/apps/ff-core-concept/docs/00-states/06-memory-and-agents'
const W = R + '/analyses/2026-12-14-deep-waves'
const COMMON = 'Сначала прочитай общий контекст ' + W + '/00-CONTEXT.md и дословные слова владельца ' + R + '/inputs/owner-verbatim-2026-12-14.md (главное №7, затем №6, №4). Границы из контекста обязательны: только чтение, кроме своего файла; ничего не запускать, не коммитить; каталог данных памяти в домашней папке не открывать; секреты не писать.'

const TRACKS = [
  { key: 'mem', title: 'Память во время стройки',
    q: 'Что такое память для нас во время стройки и как её описывать так, чтобы она помогала понимать вещи и нюансы: типы (и свои типы), правила, словари, группировки и перегруппировка, «элемент в двух местах», связи, версии системных данных, отчёты агентов графом, показ той же структурой (папки, части файла), Postgres. Универсально для всей системы и на будущее (память, модуль rentacar, агенты), а не под один случай.' },
  { key: 'agt', title: 'Динамическое управление агентами',
    q: 'Как агенты на памяти динамически управляют своей работой: в группе чата сами создают активности, свои правила, топики и темы, подключают владельца к вопросам, помогают ему общаться, ставят кроны; как каждому запуску готовится правильный контекст, чтобы не переделывать; где риск и нужна строгая перепроверка (неправильный вектор), а где лишние проверки вредят; как «правильный вопрос намекает на правильное действие»; как система сама себя дополняет. Опора — память (brain) и шлюз agents-manager (ветка feat/chat-control).' },
]

const PLAN_SCHEMA = { type: 'object', properties: {
  lenses: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, name: { type: 'string' }, angle: { type: 'string' } }, required: ['key','name','angle'] } },
  base_questions: { type: 'array', items: { type: 'string' } },
  examples: { type: 'array', items: { type: 'string' } },
  escalations: { type: 'array', items: { type: 'string' } },
}, required: ['lenses','base_questions','examples','escalations'] }

const VAR_SCHEMA = { type: 'object', properties: {
  file: { type: 'string' }, core_idea: { type: 'string' },
  key_decisions: { type: 'array', items: { type: 'string' } },
  open_questions: { type: 'array', items: { type: 'string' } },
}, required: ['file','core_idea','key_decisions'] }

const CRIT_SCHEMA = { type: 'object', properties: {
  file: { type: 'string' },
  strongest: { type: 'array', items: { type: 'string' } },
  wrong_or_weak: { type: 'array', items: { type: 'string' } },
  missing_in_all_nine: { type: 'array', items: { type: 'string' } },
  rules_for_next_series: { type: 'array', items: { type: 'string' } },
  forks_for_debate: { type: 'array', items: { type: 'string' } },
}, required: ['file','strongest','wrong_or_weak','missing_in_all_nine','rules_for_next_series','forks_for_debate'] }

const MODELS = ['sonnet', 'opus', 'fable']
const CRITICS = [
  { key: 'level', model: 'opus', angle: 'уровень абстракции и верность словам владельца: на том ли уровне, не подменён ли предмет примером, не сжато ли до перечня его слов, не раздуто ли; какая наша профессиональная привычка спорит с его словом' },
  { key: 'universal', model: 'fable', angle: 'универсальность и будущее: выдержит ли решение всю систему — память, модуль rentacar (рекурсивные справочники), агентов, новые типы через год; где частный случай выдан за общий механизм; инверсия «а если деление неверно»' },
  { key: 'practice', model: 'opus', angle: 'практик-внедрение и цена ошибки: что реально строится на сегодняшнем brain и шлюзе (проверь 2–3 утверждения по коду), что сейчас, что потом, где ошибка дорогая и нужна строгая проверка, где лишнее' },
]

phase('Decompose')
const results = await pipeline(TRACKS,
  async (t) => {
    const plan = await agent(COMMON + '\n\nТы — ведущий оркестратор трека «' + t.title + '». Вопрос трека: ' + t.q + '\n\nТвоя работа сейчас — подготовка, не ответ. (1) Своя картина по словам владельца (5–8 строк). (2) Разбери общий вопрос до самой базы: дерево вопросов «общий → под-вопросы → базовые» (базовый — такой, на который можно ответить примером и проверкой). (3) Подбери 6–10 живых примеров из контекста для проверки универсальности (rentacar-справочники, ход этой работы, правило топика, отчёт агента, кроны и т. п.). (4) Выбери 3 линзы — три разных типа мышления, которые дадут действительно разные варианты (не «ещё один ревьюер»); у каждой — угол в 2–3 строки. (5) Что хочешь спросить у главного оркестратора (только то, что меняет работу; если нечего — пусто). Не больше ~15 вызовов инструментов. Запиши ' + W + '/' + t.key + '/00-TRACK-PLAN.md (≤ 120 строк).', { label: 'lead:' + t.key, phase: 'Decompose', model: 'opus', schema: PLAN_SCHEMA })
    return { t, plan }
  },
  async ({ t, plan }) => {
    const jobs = []
    plan.lenses.slice(0, 3).forEach((l, li) => {
      MODELS.forEach((m) => {
        const name = 'V' + (li + 1) + '-' + l.key + '-' + m
        jobs.push(() => agent(COMMON + '\n\nТрек «' + t.title + '». Вопрос: ' + t.q + '\nПлан трека с деревом вопросов и примерами: ' + W + '/' + t.key + '/00-TRACK-PLAN.md (прочитай).\nТвоя линза: «' + l.name + '» — ' + l.angle + '\nТы работаешь независимо: других вариантов не видишь и не ищешь (не открывай другие файлы V* в папке трека).\nДай полный вариант ответа на вопрос трека в своей линзе: (1) своя картина 5 строк; (2) ответы на базовые вопросы плана — коротко, с примерами из плана; (3) механизм целиком (сущности, связи, правила, как живёт и меняется, как система дополняет себя) — что уже есть в brain/шлюзе (путь:строка), что добавить; (4) как этим пользуются владелец и агенты в обычный день; (5) где цена ошибки высока и как проверять, где проверки лишние; (6) что это даёт сейчас и первый шаг внедрения; (7) не проверял сам. Не больше ~20 вызовов инструментов. Запиши ' + W + '/' + t.key + '/' + name + '.md (≤ 140 строк).', { label: t.key + ':' + name, phase: 'Variants', model: m, schema: VAR_SCHEMA }))
      })
    })
    const variants = (await parallel(jobs)).filter(Boolean)
    return { t, plan, variants }
  },
  async ({ t, plan, variants }) => {
    const crit = (await parallel(CRITICS.map((c) => () => agent(COMMON + '\n\nТы — критик трека «' + t.title + '» с углом: ' + c.angle + '.\nСначала по словам владельца и вопросу трека (' + t.q + ') построй СВОЮ абстракцию с нуля (5–10 строк) — до чтения вариантов. Потом прочитай план ' + W + '/' + t.key + '/00-TRACK-PLAN.md и все варианты V*.md в ' + W + '/' + t.key + '/ (их ' + variants.length + '). Вердикт по уровню и структуре — до замечаний к тексту. Дай: самые сильные идеи (с id варианта), неверное/слабое, что упущено во всех девяти, правила и новый образ для следующей независимой серии (которая НЕ увидит варианты, только твои правила), развилки, которые стоит решать дебатами. Не больше ~20 вызовов. Запиши ' + W + '/' + t.key + '/CRIT-' + c.key + '.md (≤ 120 строк).', { label: t.key + ':crit-' + c.key, phase: 'Critique', model: c.model, schema: CRIT_SCHEMA })))).filter(Boolean)
    return { track: t.key, lenses: plan.lenses.map((l) => l.name), escalations: plan.escalations, variants: variants.map((v) => ({ file: v.file, core: v.core_idea })), critics: crit.map((c) => ({ file: c.file, missing: c.missing_in_all_nine.slice(0, 5), rules: c.rules_for_next_series.slice(0, 6), forks: c.forks_for_debate.slice(0, 4) })) }
  },
)
return results.filter(Boolean)