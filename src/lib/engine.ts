/**
 * Motor do app: funções puras AppState → AppState.
 * Toda mudança relevante (iniciar sessão, responder, avançar, concluir) passa por aqui
 * e é gravada no dispositivo logo em seguida.
 */
import { UNITS } from '../data/units';
import type { AppState, Exercise, Level, ReviewItem, Session, SessionItem, SessionKind, SessionResult } from '../types';
import { ALL_UNITS, getExercise, getLesson, isPro, pathLessons, type LessonRef } from './content';
import { dayKey, daysBetween } from './dates';
import { shuffle } from './rng';
import { dueItems, pendingItems, recordReviewCorrect, recordWrong } from './srs';

export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2'];
export const QUICK_SIZES: Record<number, number> = { 3: 4, 5: 7, 10: 12 };
export const XP = { lessonBase: 10, quickBase: 5, reviewBase: 5, perCorrect: 1, perfectBonus: 5 };

export function defaultState(): AppState {
  return {
    version: 1,
    onboarded: false,
    startLevel: 'A1',
    prefs: { sound: true, motion: 'system', dailyGoal: 20, workTheme: true, audioExercises: true, speaking: true },
    xp: 0,
    completedLessons: {},
    rewardedSessions: [],
    daily: {},
    streak: { count: 0, lastDay: null, best: 0 },
    errors: {},
    achievements: {},
    activeSession: null,
    lastResult: null,
    view: { name: 'home' },
    stats: { answered: 0, correct: 0, fixedInReview: 0, sessions: 0 },
    games: { best: { truefalse: 0, pairs: 0, category: 0, opposites: 0 }, played: 0 },
    cards: {},
    exams: { stages: {}, history: [] },
  };
}

// ---------------------------------------------------------------- níveis de XP
/** XP total necessário para atingir o nível n (n ≥ 1): 0, 50, 125, 225, 350… */
export const xpForLevel = (n: number) => (25 * (n - 1) * (n + 2)) / 2;

export function levelInfo(xp: number) {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return { level, intoLevel: xp - base, needed: next - base, toNext: next - xp, progress: (xp - base) / (next - base) };
}

// ---------------------------------------------------------------- trilha
function coreLessons(): LessonRef[] {
  return pathLessons(false);
}

function startCoreIndex(s: AppState): number {
  const unitIdx = Math.max(0, UNITS.findIndex((u) => u.level === s.startLevel));
  return coreLessons().findIndex((r) => r.unitIndex === unitIdx);
}

export const isDone = (s: AppState, lessonId: string) => !!s.completedLessons[lessonId];

export function isUnlocked(s: AppState, lessonId: string): boolean {
  const ref = getLesson(lessonId);
  if (!ref) return false;
  // Trilha profissional: cada unidade abre sozinha; dentro dela, as fases liberam em sequência.
  if (isPro(ref.unit)) {
    const ls = ref.unit.lessons;
    return ref.lessonIndex === 0 || isDone(s, ls[ref.lessonIndex - 1].id) || ls.slice(ref.lessonIndex).some((l) => isDone(s, l.id));
  }
  const core = coreLessons();
  const start = startCoreIndex(s);
  if (ref.lesson.kind === 'core') {
    const k = core.findIndex((r) => r.lesson.id === lessonId);
    if (k <= start || isDone(s, core[k - 1].lesson.id)) return true;
    // Quem já avançou além desta fase (ex.: fase nova inserida antes) não perde o acesso.
    return core.slice(k).some((r) => isDone(s, r.lesson.id));
  }
  // Bônus de trabalho: libera junto com a conclusão da fase principal anterior da unidade.
  const prev = ref.unit.lessons.slice(0, ref.lessonIndex).reverse().find((l) => l.kind === 'core');
  if (!prev) return true;
  const k = core.findIndex((r) => r.lesson.id === prev.id);
  return isDone(s, prev.id) || k < start;
}

export type LessonStatus = 'done' | 'next' | 'open' | 'locked';

export function nextLesson(s: AppState): LessonRef | null {
  const path = pathLessons(s.prefs.workTheme);
  const startId = coreLessons()[startCoreIndex(s)]?.lesson.id;
  const startPos = Math.max(0, path.findIndex((r) => r.lesson.id === startId));
  // Fundamentos: quem começa do A1 passa primeiro pelo básico que ainda falta.
  if (s.startLevel === 'A1') {
    const basic = path.find((r) => r.unit.section === 'basics' && !isDone(s, r.lesson.id) && isUnlocked(s, r.lesson.id));
    if (basic) return basic;
  }
  // Continua de onde parou: depois da última fase concluída da trilha principal.
  // Fases novas inseridas antes desse ponto ficam abertas no mapa, sem puxar a pessoa de volta.
  let from = startPos;
  for (let i = path.length - 1; i >= startPos; i--) {
    const r = path[i];
    if (!isPro(r.unit) && r.lesson.kind === 'core' && isDone(s, r.lesson.id)) {
      from = i + 1;
      break;
    }
  }
  for (let i = from; i < path.length; i++) {
    const r = path[i];
    if (!isDone(s, r.lesson.id) && isUnlocked(s, r.lesson.id)) return r;
  }
  // Tudo depois do ponto de partida concluído: procura algo pendente antes.
  return path.find((r) => !isDone(s, r.lesson.id) && isUnlocked(s, r.lesson.id)) ?? null;
}

export function lessonStatus(s: AppState, lessonId: string): LessonStatus {
  if (isDone(s, lessonId)) return 'done';
  if (!isUnlocked(s, lessonId)) return 'locked';
  return nextLesson(s)?.lesson.id === lessonId ? 'next' : 'open';
}

export function unitProgress(s: AppState, unitId: string) {
  const unit = ALL_UNITS.find((u) => u.id === unitId)!;
  const core = unit.lessons.filter((l) => l.kind === 'core');
  return { done: core.filter((l) => isDone(s, l.id)).length, total: core.length };
}

// ---------------------------------------------------------------- sequência / dia
export function today(now: number) {
  return dayKey(now);
}

export function effectiveStreak(s: AppState, now: number): number {
  if (!s.streak.lastDay) return 0;
  return daysBetween(s.streak.lastDay, dayKey(now)) <= 1 ? s.streak.count : 0;
}

/** Dias desde a última prática, quando houve uma pausa (≥ 2 dias). */
export function welcomeBackDays(s: AppState, now: number): number | null {
  if (!s.streak.lastDay) return null;
  const d = daysBetween(s.streak.lastDay, dayKey(now));
  return d >= 2 ? d : null;
}

export const xpToday = (s: AppState, now: number) => s.daily[dayKey(now)] ?? 0;

// ---------------------------------------------------------------- sessões
let counter = 0;
const newId = (now: number) => `s${now.toString(36)}${(counter++).toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;

function reviewItemFor(item: ReviewItem): SessionItem {
  const base = getExercise(item.baseId);
  // Alterna entre a variante e o original para trazer outra frase/contexto.
  const useAlt = !!base?.alt && item.reviews % 2 === 0;
  return { exId: useAlt ? base!.alt!.id : item.baseId, baseId: item.baseId, source: 'review' };
}

function makeSession(kind: SessionKind, items: SessionItem[], now: number, extra: Partial<Session> = {}): Session {
  return { id: newId(now), kind, items, index: 0, results: [], pending: null, startedAt: now, ...extra };
}

function withSession(s: AppState, session: Session): AppState {
  return { ...s, activeSession: session, view: { name: 'session' } };
}

export function startLesson(s: AppState, lessonId: string, now: number): AppState {
  const ref = getLesson(lessonId);
  if (!ref || !isUnlocked(s, lessonId)) return s;
  const items: SessionItem[] = ref.lesson.exercises.map((e) => ({ exId: e.id, baseId: e.id, source: 'lesson' }));
  // Até 2 erros antigos (de outras fases) entram no meio da lição.
  const reviews = dueItems(s.errors, now)
    .filter((i) => !ref.lesson.exercises.some((e) => e.id === i.baseId))
    .slice(0, 2)
    .map(reviewItemFor);
  reviews.forEach((r, i) => items.splice(Math.min(items.length, 2 + i * 3), 0, r));
  return withSession(s, makeSession('lesson', items, now, { lessonId }));
}

export function startQuick(s: AppState, minutes: number, now: number): AppState {
  const count = QUICK_SIZES[minutes] ?? 7;
  const reviews = dueItems(s.errors, now).slice(0, Math.ceil(count * 0.4)).map(reviewItemFor);
  const used = new Set(reviews.map((r) => r.baseId));
  const next = nextLesson(s)?.lesson.id;
  // Fases profissionais só entram na prática rápida depois de feitas (ou se forem a próxima).
  const unlocked = pathLessons(s.prefs.workTheme).filter(
    (r) => isUnlocked(s, r.lesson.id) && (!isPro(r.unit) || isDone(s, r.lesson.id) || r.lesson.id === next),
  );
  // Prioriza fases já concluídas e a próxima fase; depois o restante liberado.
  const preferred = unlocked.filter((r) => isDone(s, r.lesson.id) || r.lesson.id === next);
  const seed = `${now}`;
  const pick = (refs: LessonRef[]) =>
    shuffle(refs.flatMap((r) => r.lesson.exercises.map((e) => ({ e, done: isDone(s, r.lesson.id) }))), seed);
  const pool = [...pick(preferred), ...pick(unlocked.filter((r) => !preferred.includes(r)))];
  const items: SessionItem[] = [...reviews];
  for (const { e, done } of pool) {
    if (items.length >= count) break;
    if (used.has(e.id)) continue;
    used.add(e.id);
    const useAlt = done && !!e.alt && (items.length + now) % 2 === 0;
    items.push({ exId: useAlt ? e.alt!.id : e.id, baseId: e.id, source: 'lesson' });
  }
  return withSession(s, makeSession('quick', shuffle(items, seed + 'mix'), now, { minutes }));
}

export const SPEAK_SIZE = 5;

/** Treino de fala: só exercícios de fala, das fases já feitas (e da próxima). */
export function speakPool(s: AppState): { e: Exercise; done: boolean }[] {
  const next = nextLesson(s)?.lesson.id;
  return pathLessons(s.prefs.workTheme)
    .filter((r) => isUnlocked(s, r.lesson.id) && (isDone(s, r.lesson.id) || r.lesson.id === next))
    .flatMap((r) => r.lesson.exercises.filter((e) => e.type === 'speak').map((e) => ({ e, done: isDone(s, r.lesson.id) })));
}

export function startSpeaking(s: AppState, now: number): AppState {
  const pool = shuffle(speakPool(s), `${now}`);
  if (pool.length === 0) return s;
  const items: SessionItem[] = pool.slice(0, SPEAK_SIZE).map(({ e, done }, i) => {
    const useAlt = done && !!e.alt && (i + now) % 2 === 0;
    return { exId: useAlt ? e.alt!.id : e.id, baseId: e.id, source: 'lesson' };
  });
  return withSession(s, makeSession('speak', items, now));
}

export function startReview(s: AppState, now: number): AppState {
  let list = dueItems(s.errors, now).slice(0, 10);
  if (list.length === 0) {
    list = pendingItems(s.errors).sort((a, b) => a.due - b.due).slice(0, 8);
  }
  if (list.length === 0) return s;
  return withSession(s, makeSession('review', list.map(reviewItemFor), now));
}

export function abandonSession(s: AppState): AppState {
  return { ...s, activeSession: null, view: { name: 'home' } };
}

// ---------------------------------------------------------------- responder
export interface Response {
  correct: boolean;
  given: string;
  matched?: string;
  /** Exercício de escuta respondido com áudio (e não pela alternativa de leitura). */
  usedAudio?: boolean;
  /** Exercício de fala respondido pelo microfone. */
  usedMic?: boolean;
}

export function grant(achievements: Record<string, number>, id: string, now: number) {
  if (!achievements[id]) achievements[id] = now;
}

export function answer(s: AppState, res: Response, now: number): AppState {
  const session = s.activeSession;
  if (!session || session.pending || session.index >= session.items.length) return s;
  const item = session.items[session.index];
  const ex = getExercise(item.exId) as Exercise;
  const errors = { ...s.errors };
  const achievements = { ...s.achievements };
  const stats = { ...s.stats, answered: s.stats.answered + 1, correct: s.stats.correct + (res.correct ? 1 : 0) };
  const items = session.items.slice();

  const existing = errors[item.baseId];
  if (!res.correct) {
    errors[item.baseId] = recordWrong(existing, item.baseId, now);
    if (item.source !== 'retry') items.push({ ...item, source: 'retry' });
  } else if (existing && !existing.mastered && item.source !== 'retry' && existing.lastWrongAt < session.startedAt) {
    const wasDue = existing.due <= now;
    errors[item.baseId] = recordReviewCorrect(existing, now);
    if (wasDue) {
      stats.fixedInReview++;
      grant(achievements, 'comeback', now);
    }
  }
  if (res.correct && ex.type === 'dialogue') grant(achievements, 'first_dialogue', now);
  if (res.correct && ex.type === 'listen' && res.usedAudio) grant(achievements, 'good_ear', now);
  if (res.correct && ex.type === 'speak' && res.usedMic) grant(achievements, 'good_voice', now);

  const next: Session = {
    ...session,
    items,
    results: [...session.results, { exId: item.exId, baseId: item.baseId, source: item.source, correct: res.correct }],
    pending: { correct: res.correct, given: res.given, matched: res.matched },
  };
  return { ...s, errors, achievements, stats, activeSession: next };
}

export function advance(s: AppState, now: number): AppState {
  const session = s.activeSession;
  if (!session || !session.pending) return s;
  const next = { ...session, pending: null, index: session.index + 1 };
  if (next.index >= next.items.length) return finish({ ...s, activeSession: next }, now);
  return { ...s, activeSession: next };
}

// ---------------------------------------------------------------- concluir
/** Soma o XP ao dia e atualiza a sequência (usado por sessões e jogos). */
export function creditDay(s: AppState, xpEarned: number, now: number) {
  const day = dayKey(now);
  const beforeToday = s.daily[day] ?? 0;
  const daily = { ...s.daily, [day]: beforeToday + xpEarned };
  const goalReachedNow = beforeToday < s.prefs.dailyGoal && daily[day] >= s.prefs.dailyGoal;
  const streak = { ...s.streak };
  if (streak.lastDay !== day) {
    streak.count = streak.lastDay && daysBetween(streak.lastDay, day) === 1 ? streak.count + 1 : 1;
    streak.lastDay = day;
    streak.best = Math.max(streak.best, streak.count);
  }
  return { day, daily, streak, goalReachedNow };
}

export function finish(s: AppState, now: number): AppState {
  const session = s.activeSession;
  if (!session) return s;
  // Proteção contra recompensa duplicada.
  if (s.rewardedSessions.includes(session.id)) {
    return { ...s, activeSession: null, view: { name: 'result' } };
  }
  const first = session.results.filter((r) => r.source !== 'retry');
  const correct = first.filter((r) => r.correct).length;
  const total = first.length;
  const perfect = total > 0 && correct === total;
  const base = session.kind === 'lesson' ? XP.lessonBase : session.kind === 'quick' || session.kind === 'speak' ? XP.quickBase : XP.reviewBase;
  const xpEarned = base + correct * XP.perCorrect + (perfect && session.kind === 'lesson' ? XP.perfectBonus : 0);
  const toReview = [...new Set(session.results.filter((r) => !r.correct).map((r) => r.baseId))];

  const { day, daily, streak, goalReachedNow } = creditDay(s, xpEarned, now);

  const achievements = { ...s.achievements };
  const completedLessons = { ...s.completedLessons };
  if (session.kind === 'lesson' && session.lessonId) {
    const prev = completedLessons[session.lessonId];
    completedLessons[session.lessonId] = { times: (prev?.times ?? 0) + 1, lastAt: now, perfect: (prev?.perfect ?? false) || perfect };
    grant(achievements, 'first_lesson', now);
    if (perfect) grant(achievements, 'perfect', now);
    const unit = getLesson(session.lessonId)!.unit;
    if (unit.lessons.filter((l) => l.kind === 'core').every((l) => completedLessons[l.id])) grant(achievements, 'unit_done', now);
  }
  if (session.kind === 'quick') grant(achievements, 'coffee_break', now);
  if (session.kind === 'review') grant(achievements, 'review_done', now);
  if (daily[day] >= s.prefs.dailyGoal) grant(achievements, 'daily_goal', now);
  if (streak.count >= 3) grant(achievements, 'streak_3', now);

  const xp = s.xp + xpEarned;
  const result: SessionResult = {
    sessionId: session.id,
    kind: session.kind,
    lessonId: session.lessonId,
    xpEarned,
    correct,
    total,
    perfect,
    toReview,
    newAchievements: Object.keys(achievements).filter((k) => achievements[k] >= session.startedAt && !(s.achievements[k] < session.startedAt)),
    goalReachedNow,
    leveledUp: levelInfo(xp).level > levelInfo(s.xp).level,
    finishedAt: now,
  };

  return {
    ...s,
    xp,
    daily,
    streak,
    achievements,
    completedLessons,
    rewardedSessions: [...s.rewardedSessions, session.id].slice(-100),
    stats: { ...s.stats, sessions: s.stats.sessions + 1 },
    activeSession: null,
    lastResult: result,
    // Fase: antes do resumo, o jogo bônus (que pode ser pulado).
    view: session.kind === 'lesson' ? { name: 'bonus' } : { name: 'result' },
  };
}
