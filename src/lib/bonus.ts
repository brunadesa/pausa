/**
 * Jogo bônus no fim de cada fase: usa o vocabulário da própria fase (pares “X” = tradução
 * das explicações) e reveza seis jogos ao longo da trilha. Pode ser pulado; quem joga até
 * o fim ganha XP extra (uma vez por sessão).
 */
import type { AppState } from '../types';
import { ALL_UNITS, getLesson } from './content';
import { creditDay, grant } from './engine';
import { pairsFromLesson, type Pair } from './games';
import { seeded, shuffle } from './rng';

export type BonusKind = 'memory' | 'wordsearch' | 'match' | 'scramble' | 'hangman' | 'listen';

export const BONUS_XP = 5;
export const BONUS_ORDER: BonusKind[] = ['memory', 'wordsearch', 'match', 'scramble', 'hangman', 'listen'];

export const BONUS_INFO: Record<BonusKind, { title: string; ask: string }> = {
  memory: { title: 'Jogo da memória', ask: 'Vire duas cartas por vez e encontre cada palavra com a sua tradução.' },
  wordsearch: { title: 'Caça-palavras', ask: 'Ache as palavras em inglês: toque na primeira letra e depois na última.' },
  match: { title: 'Ligar pares', ask: 'Toque numa palavra em inglês e depois na tradução.' },
  scramble: { title: 'Letras embaralhadas', ask: 'Monte a palavra em inglês tocando nas letras na ordem certa.' },
  hangman: { title: 'Forca', ask: 'Descubra a palavra em inglês, letra por letra. Você tem 6 chances por palavra.' },
  listen: { title: 'Ouça e toque', ask: 'Ouça a palavra em inglês e toque na tradução certa.' },
};

export interface Word {
  key: string;
  /** Inglês como aparece na fase. */
  en: string;
  /** Tradução curta (primeira opção). */
  pt: string;
}

/** Palavras de uma letra só (sem espaço), boas para grade, forca e letras embaralhadas. */
export const isSingle = (w: Word, max = 8) => new RegExp(`^[A-Za-z]{3,${max}}$`).test(w.en);
/** Letras da palavra, em maiúsculas. */
export const letters = (w: Word) => w.en.toUpperCase();

const shortPt = (pt: string) => pt.split(',')[0].trim();

/** Palavras soltas demais para um jogo de vocabulário (dependem da frase). */
const STOP = new Set(['the', 'an', 'a', 'for', 'from', 'on', 'in', 'at', 'of', 'to', 'was', 'were', 'is', 'some', 'off', 'is from', 'met her']);

function toWords(ps: Pair[]): Word[] {
  return ps
    .map((p) => ({ key: p.key, en: p.en, pt: shortPt(p.pt) }))
    .filter((w) => !STOP.has(w.key) && !w.pt.includes('=') && w.pt.length <= 28);
}

/** Lista plana de fases na ordem da trilha (para o rodízio e para completar vocabulário). */
const ALL_LESSONS = ALL_UNITS.flatMap((u) => u.lessons.map((l) => l.id));

/** Vocabulário da fase sem repetir palavra nem tradução; completa com a unidade e as fases anteriores. */
export function lessonVocab(lessonId: string, min = 8): Word[] {
  const ref = getLesson(lessonId);
  if (!ref) return [];
  const out: Word[] = [];
  const keys = new Set<string>();
  const pts = new Set<string>();
  const add = (ws: Word[]) => {
    for (const w of ws) {
      const pt = w.pt.toLowerCase();
      if (keys.has(w.key) || pts.has(pt)) continue;
      keys.add(w.key);
      pts.add(pt);
      out.push(w);
    }
  };
  add(toWords(pairsFromLesson(ref)));
  if (out.length < min) for (const l of ref.unit.lessons) if (l.id !== lessonId) add(toWords(pairsFromLesson(getLesson(l.id)!)));
  for (let i = ALL_LESSONS.indexOf(lessonId) - 1; out.length < min && i >= 0; i--) add(toWords(pairsFromLesson(getLesson(ALL_LESSONS[i])!)));
  return out;
}

export interface Bonus {
  kind: BonusKind;
  /** Palavras usadas no jogo (já sorteadas e na quantidade certa). */
  words: Word[];
  /** Traduções extras para as alternativas do "Ouça e toque". */
  extra: Word[];
}

const NEED: Record<BonusKind, number> = { memory: 4, wordsearch: 5, match: 5, scramble: 4, hangman: 3, listen: 5 };

/** Jogo da fase. Determinístico (o mesmo jogo e as mesmas palavras para a mesma fase e semente). */
export function bonusFor(lessonId: string, seed = lessonId): Bonus | null {
  const idx = ALL_LESSONS.indexOf(lessonId);
  if (idx < 0) return null;
  const vocab = lessonVocab(lessonId);
  // Palavras soltas: primeiro as da própria fase.
  const singles = lessonVocab(lessonId, 12).filter((w) => isSingle(w));
  let kind = BONUS_ORDER[idx % BONUS_ORDER.length];
  if ((kind === 'wordsearch' || kind === 'scramble' || kind === 'hangman') && singles.length < NEED[kind]) kind = idx % 2 ? 'match' : 'memory';
  const pool = kind === 'wordsearch' || kind === 'scramble' || kind === 'hangman' ? singles : vocab;
  if (pool.length < NEED[kind]) return null;
  // Para o "Ouça e toque", prefira expressões curtas (áudio mais claro).
  const base = kind === 'listen' ? pool.filter((w) => w.en.split(' ').length <= 4) : pool;
  const pick = (base.length >= NEED[kind] ? base : pool).slice(0, Math.max(NEED[kind], 8));
  const words = shuffle(pick, seed + ':w').slice(0, NEED[kind]);
  const extra = kind === 'listen' ? shuffle(vocab.filter((w) => !words.includes(w)), seed + ':x') : [];
  return { kind, words, extra };
}

/** Textos em inglês que o "Ouça e toque" pode tocar (para gerar as gravações embutidas). */
export function bonusAudioTexts(): string[] {
  const out = new Set<string>();
  for (const id of ALL_LESSONS) {
    const b = bonusFor(id);
    if (b?.kind === 'listen') for (const w of lessonVocab(id).filter((x) => x.en.split(' ').length <= 4).slice(0, 8)) out.add(w.en);
  }
  return [...out];
}

// ---------------------------------------------------------------- caça-palavras
export interface Placed {
  word: Word;
  /** Células ocupadas, em ordem (linha, coluna). */
  cells: [number, number][];
}

export interface Grid {
  size: number;
  letters: string[][];
  placed: Placed[];
}

const ABC = 'ABCDEFGHIJKLMNOPRSTUVWY';

/** Grade quadrada com as palavras na horizontal (→) e na vertical (↓); o resto, letras aleatórias. */
export function makeGrid(words: Word[], seed: string): Grid {
  const size = Math.max(7, ...words.map((w) => w.en.length));
  for (let attempt = 0; attempt < 60; attempt++) {
    const rand = seeded(`${seed}:${attempt}`);
    const g: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
    const placed: Placed[] = [];
    let ok = true;
    // Palavras maiores primeiro.
    for (const w of [...words].sort((a, b) => b.en.length - a.en.length)) {
      const L = letters(w);
      let done = false;
      for (let t = 0; t < 120 && !done; t++) {
        const down = rand() < 0.5;
        const r = Math.floor(rand() * (down ? size - L.length + 1 : size));
        const c = Math.floor(rand() * (down ? size : size - L.length + 1));
        const cells: [number, number][] = [...L].map((_, i) => (down ? [r + i, c] : [r, c + i]));
        if (cells.every(([y, x], i) => g[y][x] === '' || g[y][x] === L[i])) {
          cells.forEach(([y, x], i) => (g[y][x] = L[i]));
          placed.push({ word: w, cells });
          done = true;
        }
      }
      if (!done) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    for (const row of g) for (let x = 0; x < size; x++) if (!row[x]) row[x] = ABC[Math.floor(rand() * ABC.length)];
    return { size, letters: g, placed: words.map((w) => placed.find((p) => p.word === w)!) };
  }
  throw new Error('grade impossível');
}

/** Células entre duas pontas (só em linha reta horizontal ou vertical), ou null. */
export function lineBetween(a: [number, number], b: [number, number]): [number, number][] | null {
  const [ay, ax] = a;
  const [by, bx] = b;
  if (ay !== by && ax !== bx) return null;
  const n = Math.max(Math.abs(by - ay), Math.abs(bx - ax));
  const dy = Math.sign(by - ay);
  const dx = Math.sign(bx - ax);
  return Array.from({ length: n + 1 }, (_, i) => [ay + dy * i, ax + dx * i] as [number, number]);
}

// ---------------------------------------------------------------- recompensa
export function finishBonus(s: AppState, played: boolean, now: number): AppState {
  const r = s.lastResult;
  const view = { name: 'result' as const };
  if (!r || !played) return { ...s, view };
  const id = r.sessionId + ':bonus';
  if (s.rewardedSessions.includes(id)) return { ...s, view };
  const { day, daily, streak } = creditDay(s, BONUS_XP, now);
  const achievements = { ...s.achievements };
  if (daily[day] >= s.prefs.dailyGoal) grant(achievements, 'daily_goal', now);
  if (streak.count >= 3) grant(achievements, 'streak_3', now);
  return {
    ...s,
    xp: s.xp + BONUS_XP,
    daily,
    streak,
    achievements,
    lastResult: { ...r, bonusXp: BONUS_XP },
    rewardedSessions: [...s.rewardedSessions, id].slice(-100),
    view,
  };
}
