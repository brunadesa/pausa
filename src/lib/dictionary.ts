/**
 * Dicionário embutido (funciona sem internet depois de baixado uma vez).
 *
 * Fontes: o vocabulário das próprias lições (pares “X” = tradução das explicações)
 * e public/dict/en-pt.json, gerado a partir do pacote @langle/en-pt (Wikcionário e
 * Wiktionary, CC BY-SA 4.0). Inglês → português pelo verbete; português → inglês
 * por um índice invertido montado das traduções.
 */
import { DICT_VERSION } from '../data/dictVersion';
import { pathLessons } from './content';
import { pairsFromLesson } from './games';

type Sense = [number, string, string?];
interface DictData {
  pos: string[];
  w: Record<string, Sense[]>;
  r: Record<string, string[]>;
}

export interface DictSense {
  pos?: string;
  /** Palavra em inglês (no sentido português → inglês). */
  en?: string;
  text: string;
}
export interface DictEntry {
  /** Palavra encontrada (pode ser a forma básica: “went” → “go”). */
  head: string;
  /** Ex.: “passado de go”. */
  note?: string;
  /** Tradução usada nas lições do app, quando houver. */
  lesson?: string;
  senses: DictSense[];
}

const URL_DICT = `./dict/en-pt.json?v=${DICT_VERSION}`;
let dictPromise: Promise<DictData | null> | null = null;

export function loadDictionary(): Promise<DictData | null> {
  dictPromise ??= fetch(URL_DICT)
    .then((r) => (r.ok ? (r.json() as Promise<DictData>) : null))
    .catch(() => null)
    .then((d) => {
      if (!d) dictPromise = null; // tenta de novo na próxima vez
      return d;
    });
  return dictPromise;
}

/** Baixa o dicionário em segundo plano para que fique guardado no aparelho. */
export function warmDictionary() {
  const run = () => void loadDictionary();
  const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void };
  if (w.requestIdleCallback) w.requestIdleCallback(run, { timeout: 8000 });
  else setTimeout(run, 4000);
}

export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' -]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const cleanEn = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/^[\s.,!?;:"“”()]+|[\s.,!?;:"“”()]+$/g, '')
    .replace(/\s+/g, ' ');

// ---------- vocabulário das lições ----------

let lessonIdx: { en: Map<string, string>; pt: Map<string, string[]> } | null = null;

function lessonIndex() {
  if (lessonIdx) return lessonIdx;
  const en = new Map<string, string>();
  const pt = new Map<string, string[]>();
  for (const ref of pathLessons(true)) {
    for (const p of pairsFromLesson(ref)) {
      const e = cleanEn(p.en);
      if (!e || !p.pt) continue;
      if (!en.has(e)) en.set(e, p.pt.trim());
      for (const part of p.pt.split(/[,;/]/)) {
        const k = fold(part.replace(/\([^)]*\)/g, ''));
        if (!k || k.length > 30) continue;
        const list = pt.get(k) ?? [];
        if (!list.includes(p.en.trim())) list.push(p.en.trim());
        pt.set(k, list);
      }
    }
  }
  lessonIdx = { en, pt };
  return lessonIdx;
}

// ---------- inglês → português ----------

function candidates(w: string): string[] {
  const out = [w];
  const add = (x: string) => x.length > 1 && !out.includes(x) && out.push(x);
  if (w.endsWith('ies')) add(w.slice(0, -3) + 'y');
  if (w.endsWith('es')) add(w.slice(0, -2));
  if (w.endsWith('s') && !w.endsWith('ss')) add(w.slice(0, -1));
  if (w.endsWith('ied')) add(w.slice(0, -3) + 'y');
  if (w.endsWith('ed')) {
    add(w.slice(0, -2));
    add(w.slice(0, -1));
    if (/(.)\1ed$/.test(w)) add(w.slice(0, -3));
  }
  if (w.endsWith('ing')) {
    const b = w.slice(0, -3);
    add(b);
    add(b + 'e');
    if (/(.)\1$/.test(b)) add(b.slice(0, -1));
  }
  if (w.endsWith('ier')) add(w.slice(0, -3) + 'y');
  if (w.endsWith('iest')) add(w.slice(0, -4) + 'y');
  if (w.endsWith('er')) add(w.slice(0, -2));
  if (w.endsWith('est')) add(w.slice(0, -3));
  if (w.endsWith("'s")) add(w.slice(0, -2));
  return out;
}

function keyIn(d: DictData, key: string): string | undefined {
  if (d.w[key]) return key;
  const cap = key.charAt(0).toUpperCase() + key.slice(1);
  if (d.w[cap]) return cap;
  if (key === 'i' && d.w.I) return 'I';
  return undefined;
}

function entryOf(d: DictData, key: string): Sense[] | undefined {
  const k = keyIn(d, key);
  return k ? d.w[k] : undefined;
}

const toSenses = (d: DictData, ss: Sense[]): DictSense[] => ss.map(([p, t]) => ({ pos: d.pos[p], text: t }));

function lookupEn(d: DictData | null, q: string): DictEntry | null {
  const w = cleanEn(q);
  if (!w) return null;
  const lesson = lessonIndex().en.get(w);
  if (!d) return lesson ? { head: w, lesson, senses: [] } : null;
  for (const k of candidates(w)) {
    const ss = entryOf(d, k);
    if (!ss) continue;
    const head = keyIn(d, k) ?? k;
    const lemma = ss.find((s) => s[2])?.[2];
    if (lemma && entryOf(d, lemma)) {
      const base = entryOf(d, lemma)!;
      const note = ss[0][1].replace(/[:.]$/, '');
      return { head: keyIn(d, lemma) ?? lemma, note: `${head}: ${note}`, lesson: lesson ?? lessonIndex().en.get(lemma), senses: toSenses(d, base) };
    }
    return { head, lesson: lesson ?? lessonIndex().en.get(k), senses: toSenses(d, ss) };
  }
  return lesson ? { head: w, lesson, senses: [] } : null;
}

// ---------- português → inglês ----------

function lookupPt(d: DictData | null, q: string): DictEntry | null {
  let k = fold(q);
  if (!k) return null;
  const tries = [k, k.replace(/^(o|a|os|as|um|uma) /, '')];
  if (/s$/.test(k)) tries.push(k.replace(/s$/, ''));
  const words: string[] = [];
  const tidy = (e: string) => {
    const x = e.replace(/[.!?]+$/, '').trim();
    const low = x.charAt(0).toLowerCase() + x.slice(1);
    return x !== 'I' && !x.startsWith('I ') && !x.startsWith("I'") && (!d || d.w[low.toLowerCase()]) ? low : x;
  };
  for (const t of tries) {
    for (const e0 of lessonIndex().pt.get(t) ?? []) {
      const e = tidy(e0);
      if (!words.some((x) => x.toLowerCase() === e.toLowerCase())) words.push(e);
    }
    for (const e of d?.r[t] ?? []) if (!words.some((x) => x.toLowerCase() === e.toLowerCase())) words.push(e);
    if (words.length) {
      k = t;
      break;
    }
  }
  if (!words.length) return null;
  const senses = words.slice(0, 6).map((en) => {
    const ss = d ? entryOf(d, en.toLowerCase()) : undefined;
    const gloss = ss?.[0]?.[1];
    return { en, text: gloss && gloss.length <= 60 ? gloss : '' };
  });
  return { head: q.trim(), senses };
}

export async function lookup(q: string, dir: 'en-pt' | 'pt-en'): Promise<DictEntry | null> {
  if (q.trim().split(/\s+/).length > 6) return null;
  const d = await loadDictionary();
  return dir === 'en-pt' ? lookupEn(d, q) : lookupPt(d, q);
}
