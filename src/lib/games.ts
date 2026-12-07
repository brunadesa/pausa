/**
 * Jogos de 60 segundos, montados com o conteúdo das fases:
 * - Certo ou errado: respostas dos diálogos (a certa e as erradas de propósito);
 * - Pares relâmpago: expressões tiradas das explicações (“X” = tradução);
 * - Caça-categoria: palavras dos Fundamentos caem e você toca as da categoria;
 * - Opostos em dupla: liga cada adjetivo, verbo ou advérbio ao seu oposto.
 * Usam as fases já concluídas; se forem poucas, completam com as próximas da trilha.
 */
import type { AppState, DialogueExercise, Exercise, GameId } from '../types';
import { isPro, pathLessons, type LessonRef } from './content';
import { creditDay, grant, isDone, nextLesson } from './engine';
import { seeded, shuffle } from './rng';
import { recordWrong } from './srs';

export const GAME_SECONDS = 60;

export const GAME_INFO: Record<GameId, { title: string; kicker: string; rules: string[]; unit: [string, string]; note?: string }> = {
  truefalse: {
    title: 'Certo ou errado',
    kicker: 'Precisão',
    rules: [
      'Alguém diz uma frase e aparece uma resposta. Decida rápido: está certa ou errada?',
      'As erradas trazem deslizes comuns de quem fala português.',
      'Cada erro custa 3 segundos. Enquanto você lê a correção, o relógio fica pausado.',
    ],
    unit: ['acerto', 'acertos'],
  },
  pairs: {
    title: 'Pares relâmpago',
    kicker: 'Vocabulário',
    rules: [
      'Ligue cada expressão em inglês à tradução: toque em uma e depois na outra.',
      'A cada par certo, entra um novo. Cada par errado custa 2 segundos.',
      'Quanto mais pares em 60 segundos, maior a pontuação.',
    ],
    unit: ['par', 'pares'],
  },
  category: {
    title: 'Caça-categoria',
    kicker: 'Reflexo',
    rules: [
      'Aparece uma categoria (frutas, roupas, profissões, clima…) e as palavras começam a cair.',
      'Toque só nas que pertencem à categoria. Tocar numa errada custa 2 segundos; deixar passar uma certa custa 1.',
      'A cada seis palavras certas, a categoria muda e as palavras caem um pouco mais rápido.',
    ],
    unit: ['acerto', 'acertos'],
    note: 'Usa o vocabulário das unidades dos Fundamentos: comidas, roupas, família, profissões, clima, cidade e outras.',
  },
  opposites: {
    title: 'Opostos em dupla',
    kicker: 'Raciocínio',
    rules: [
      'Ligue cada palavra ao seu oposto: toque em uma e depois na outra (big e small, cheap e expensive).',
      'Tudo em inglês: aqui não há tradução, só o contrário.',
      'A cada dupla certa, entra uma nova. Cada dupla errada custa 2 segundos.',
    ],
    unit: ['dupla', 'duplas'],
    note: 'Usa os opostos da unidade Opostos e de outras fases dos Fundamentos.',
  },
};

/** XP de uma partida: 3 por jogar + 1 a cada 2 acertos, até 15. */
export const GAME_XP_MAX = 15;
export const gameXp = (score: number, answered: number) => (answered > 0 ? Math.min(GAME_XP_MAX, 3 + Math.floor(score / 2)) : 0);
/** Segundos descontados a cada erro. */
export const PENALTY: Record<GameId, number> = { truefalse: 3, pairs: 2, category: 2, opposites: 2 };
/** Segundos descontados quando uma palavra certa cai sem ser tocada (Caça-categoria). */
export const CATEGORY_PASS_PENALTY = 1;
/** Máximo de itens que uma partida manda para a revisão. */
export const GAME_REVIEW_MAX = 10;

// ---------------------------------------------------------------- fases usadas
export interface GameSource {
  refs: LessonRef[];
  /** true quando tudo vem de fases já concluídas. */
  onlyDone: boolean;
}

function gameLessons(s: AppState, minItems: number, count: (r: LessonRef) => number): GameSource {
  // Trilha profissional só entra depois de feita.
  const path = pathLessons(s.prefs.workTheme).filter((r) => !isPro(r.unit) || isDone(s, r.lesson.id));
  const refs = path.filter((r) => isDone(s, r.lesson.id));
  let n = refs.reduce((a, r) => a + count(r), 0);
  if (n >= minItems) return { refs, onlyDone: true };
  const next = nextLesson(s);
  const from = Math.max(0, next ? path.findIndex((r) => r.lesson.id === next.lesson.id) : 0);
  for (let k = 0; k < path.length && n < minItems; k++) {
    const r = path[(from + k) % path.length];
    if (refs.includes(r)) continue;
    refs.push(r);
    n += count(r);
  }
  return { refs, onlyDone: false };
}

/** Exercícios da fase com as variantes, cada um ligado ao id-base (chave da revisão). */
function withAlts(r: LessonRef): { ex: Exercise; baseId: string }[] {
  return r.lesson.exercises.flatMap((e) => [{ ex: e, baseId: e.id }, ...(e.alt ? [{ ex: e.alt, baseId: e.id }] : [])]);
}

// ---------------------------------------------------------------- Certo ou errado
export interface TFItem {
  key: string;
  baseId: string;
  scene: string;
  who: string;
  line: string;
  /** Resposta mostrada. */
  text: string;
  correct: boolean;
  /** Resposta certa do diálogo. */
  fix: string;
  explain: string;
}

function dialogues(r: LessonRef) {
  return withAlts(r).filter((x): x is { ex: DialogueExercise; baseId: string } => x.ex.type === 'dialogue');
}

export const TF_MIN_DIALOGUES = 20;

/**
 * Baralho: cada diálogo aparece uma vez por rodada, com a resposta certa ou
 * uma das erradas (meio a meio). Rodadas se repetem até dar tamanho de sobra.
 */
export function truefalseDeck(s: AppState, seed: string, size = 120): { deck: TFItem[]; source: GameSource } {
  const source = gameLessons(s, TF_MIN_DIALOGUES, (r) => dialogues(r).length);
  const all = source.refs.flatMap(dialogues);
  const rand = seeded(seed);
  const deck: TFItem[] = [];
  for (let round = 0; all.length && deck.length < size; round++) {
    for (const { ex, baseId } of shuffle(all, `${seed}:${round}`)) {
      const wrongs = ex.options.map((_, i) => i).filter((i) => i !== ex.answer);
      const showRight = rand() < 0.5 || wrongs.length === 0;
      const i = showRight ? ex.answer : wrongs[Math.floor(rand() * wrongs.length)];
      const last = ex.lines[ex.lines.length - 1];
      deck.push({
        key: `${ex.id}:${i}`,
        baseId,
        scene: ex.scene,
        who: last.who,
        line: last.text,
        text: ex.options[i],
        correct: i === ex.answer,
        fix: ex.options[ex.answer],
        explain: ex.explain,
      });
    }
  }
  return { deck, source };
}

// ---------------------------------------------------------------- Pares relâmpago
export interface Pair {
  key: string;
  en: string;
  pt: string;
  baseId: string;
}

/** Expressões que não funcionam soltas (dependem do contexto ou são descrições, não traduções). */
const BLOCK = new Set(
  [
    "i'll", 'to', 'is', 'turn', 'getting', 'life', 'trip', 'receipt', 'not seven', "don't tell me the ending", "why don't you",
    'i was wondering if', 'it sounds', 'the negative ones', "didn't travel", 'stayed home', 'moved', 'hung', 'needs',
    "my husband's name", 'our daughter is six', 'big blue building', 'will be replaced', 'were needed', 'had planned',
    'next to the fridge', "i've got one", 'one bathroom', 'platform four', 'half past seven', 'six thirty', 'seven fifteen',
    'twelve fifty', 'eight forty', 'change to english', 'until you finish the pack', 'anytime before eleven', 'finish the milk',
    'it might be under', 'what did you do for', 'daily from 9 to 5', 'itinerary', 'never', 'i see your point, but', 'like',
    'gone', "can't fly", 'swimmers', "didn't send", 'no time has passed', 'the same', 'more', 'so', 'by', 'over', 'about',
    'may', 'up to', 'just', 'light', 'live', 'left', 'charge', 'report', 'join', 'too', 'much', 'a lot', 'waste', 'check-in', 'could', 'by the time',
  ].map((k) => k.toLowerCase()),
);

const keyOf = (en: string) => en.toLowerCase().replace(/[?!…]/g, '').replace(/\s+/g, ' ').trim();

/** Limpa um par “inglês” = português; devolve null quando não serve para o jogo. */
export function cleanPair(enRaw: string, ptRaw: string): { en: string; pt: string } | null {
  let en = enRaw.replace(/\s*\([^)]*\)/g, '').trim();
  if (!/^[A-Za-z][A-Za-z '’?!…-]*$/.test(en) || BLOCK.has(keyOf(en))) return null;
  let pt = ptRaw
    .replace(/\s*\([^)]*\)?/g, '')
    .split(/(?<=[?!])\s/)[0]
    .split(':')[0]
    .replace(/,\s*sem\b.*$/i, '')
    .replace(/,?\s+(sem|Sem|Responda com)$/, '')
    .replace(/[\s,]+$/, '')
    .trim();
  const fits = (t: string) => t.length >= 2 && t.length <= 34 && t.split(/\s+/).length <= 6;
  if (!fits(pt)) {
    const head = pt.split(',')[0].trim();
    if (!fits(head)) return null;
    pt = head;
  }
  if (/[“”"]/.test(pt) || /\b(sugestão|pedido|famoso|ou seja|geralmente com)\b/i.test(pt) || /I will/.test(pt)) return null;
  en = en[0].toUpperCase() + en.slice(1);
  return { en, pt };
}

const PAIR_RE = /“([^”]{2,32})”\s*=\s*([^.;“]+)/g;

export function pairsFromLesson(r: LessonRef): Pair[] {
  const out: Pair[] = [];
  for (const { ex, baseId } of withAlts(r)) {
    for (const m of ex.explain.matchAll(PAIR_RE)) {
      const p = cleanPair(m[1], m[2]);
      if (p) out.push({ key: keyOf(p.en), en: p.en, pt: p.pt, baseId });
    }
  }
  return out;
}

export const PAIRS_MIN = 24;

/** Baralho de pares sem repetir expressões, embaralhado. */
export function pairsDeck(s: AppState, seed: string): { deck: Pair[]; source: GameSource } {
  const source = gameLessons(s, PAIRS_MIN, (r) => pairsFromLesson(r).length);
  const seen = new Set<string>();
  const deck: Pair[] = [];
  for (const p of source.refs.flatMap(pairsFromLesson)) {
    if (seen.has(p.key)) continue;
    seen.add(p.key);
    deck.push(p);
  }
  return { deck: shuffle(deck, seed), source };
}

// ---------------------------------------------------------------- Caça-categoria
export interface Category {
  id: string;
  /** Nome em português. */
  label: string;
  /** Nome em inglês. */
  en: string;
  words: string[];
}

/** Uma palavra nunca aparece em duas categorias (o teste confere). */
export const CATEGORIES: Category[] = [
  { id: 'fruits', label: 'Frutas', en: 'fruits', words: ['apple', 'banana', 'grape', 'lemon', 'strawberry', 'pear', 'mango', 'watermelon', 'pineapple', 'cherry', 'peach'] },
  { id: 'drinks', label: 'Bebidas', en: 'drinks', words: ['water', 'juice', 'coffee', 'tea', 'milk', 'soda', 'beer', 'wine'] },
  { id: 'food', label: 'Comidas', en: 'food', words: ['bread', 'rice', 'beans', 'cheese', 'egg', 'meat', 'chicken', 'salad', 'soup', 'cake'] },
  { id: 'clothes', label: 'Roupas', en: 'clothes', words: ['shirt', 'pants', 'dress', 'skirt', 'jacket', 'shoes', 'socks', 'hat', 'coat', 'sweater', 'shorts'] },
  { id: 'colors', label: 'Cores', en: 'colors', words: ['red', 'blue', 'green', 'yellow', 'black', 'white', 'pink', 'purple', 'brown', 'gray'] },
  { id: 'animals', label: 'Animais', en: 'animals', words: ['dog', 'cat', 'bird', 'horse', 'cow', 'fish', 'rabbit', 'duck', 'pig', 'sheep', 'mouse'] },
  { id: 'body', label: 'Partes do corpo', en: 'body', words: ['head', 'hand', 'foot', 'arm', 'leg', 'eye', 'nose', 'mouth', 'ear', 'knee', 'shoulder'] },
  { id: 'family', label: 'Família', en: 'family', words: ['mother', 'father', 'sister', 'brother', 'aunt', 'uncle', 'cousin', 'grandma', 'son', 'daughter'] },
  { id: 'jobs', label: 'Profissões', en: 'jobs', words: ['doctor', 'teacher', 'nurse', 'lawyer', 'cook', 'driver', 'engineer', 'waiter', 'farmer', 'dentist'] },
  { id: 'weather', label: 'Clima', en: 'weather', words: ['sunny', 'rainy', 'windy', 'cloudy', 'snowy', 'foggy', 'stormy', 'warm', 'chilly'] },
  { id: 'city', label: 'Lugares da cidade', en: 'places in town', words: ['bank', 'hospital', 'bakery', 'pharmacy', 'park', 'museum', 'supermarket', 'library', 'post office', 'church'] },
  { id: 'transport', label: 'Transporte', en: 'transport', words: ['bus', 'train', 'car', 'bike', 'plane', 'subway', 'taxi', 'boat', 'motorcycle', 'truck'] },
  { id: 'feelings', label: 'Sentimentos', en: 'feelings', words: ['happy', 'sad', 'angry', 'tired', 'scared', 'bored', 'excited', 'worried', 'nervous', 'proud'] },
  { id: 'home', label: 'Casa', en: 'home', words: ['kitchen', 'bedroom', 'bathroom', 'sofa', 'bed', 'table', 'chair', 'fridge', 'window', 'door'] },
  { id: 'school', label: 'Material escolar', en: 'school supplies', words: ['pen', 'pencil', 'notebook', 'eraser', 'ruler', 'backpack', 'book', 'scissors', 'glue'] },
  { id: 'sports', label: 'Esportes', en: 'sports', words: ['soccer', 'tennis', 'swimming', 'volleyball', 'basketball', 'cycling', 'surfing', 'boxing', 'golf'] },
  { id: 'nature', label: 'Natureza', en: 'nature', words: ['tree', 'river', 'mountain', 'flower', 'beach', 'forest', 'lake', 'sea', 'island', 'waterfall'] },
  { id: 'days', label: 'Dias da semana', en: 'days of the week', words: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
  { id: 'months', label: 'Meses', en: 'months', words: ['January', 'February', 'March', 'April', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] },
  { id: 'numbers', label: 'Números', en: 'numbers', words: ['seven', 'twelve', 'twenty', 'fifteen', 'eight', 'hundred', 'thirty', 'nine', 'eleven', 'forty'] },
];

/** Palavras certas por rodada antes de mudar de categoria. */
export const CATEGORY_ROUND = 6;

export interface Drop {
  key: string;
  word: string;
  /** Categoria a que a palavra pertence. */
  cat: string;
  target: boolean;
}

export interface CategoryRound {
  cat: Category;
  /** Palavras na ordem em que caem: alvos misturados a palavras de outras categorias. */
  drops: Drop[];
}

/** Rodadas em sequência: categorias embaralhadas; em cada uma, ~55% das palavras são alvos. */
export function categoryDeck(seed: string, rounds = 20): CategoryRound[] {
  const rand = seeded(seed);
  const order = shuffle(CATEGORIES, seed + ':c');
  const out: CategoryRound[] = [];
  for (let r = 0; r < rounds; r++) {
    const cat = order[r % order.length];
    const targets = shuffle(cat.words, `${seed}:t${r}`);
    const others = CATEGORIES.filter((c) => c.id !== cat.id);
    const drops: Drop[] = [];
    let t = 0;
    // Margem de alvos para cobrir os que caírem sem ser tocados.
    while (t < targets.length && drops.length < 40) {
      if (rand() < 0.55) {
        drops.push({ key: `${r}:${drops.length}`, word: targets[t++], cat: cat.id, target: true });
      } else {
        const o = others[Math.floor(rand() * others.length)];
        drops.push({ key: `${r}:${drops.length}`, word: o.words[Math.floor(rand() * o.words.length)], cat: o.id, target: false });
      }
    }
    out.push({ cat, drops });
  }
  return out;
}

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)!;

// ---------------------------------------------------------------- Opostos em dupla
/** Pares de opostos. Palavras repetidas (old, short, light…) nunca ficam juntas no tabuleiro. */
export const OPPOSITES: [string, string][] = [
  ['big', 'small'], ['cheap', 'expensive'], ['full', 'empty'], ['new', 'old'], ['young', 'old'], ['hot', 'cold'],
  ['tall', 'short'], ['long', 'short'], ['fast', 'slow'], ['easy', 'difficult'], ['happy', 'sad'], ['open', 'closed'],
  ['clean', 'dirty'], ['rich', 'poor'], ['strong', 'weak'], ['heavy', 'light'], ['early', 'late'], ['high', 'low'],
  ['quiet', 'loud'], ['wet', 'dry'], ['thick', 'thin'], ['light', 'dark'], ['good', 'bad'], ['right', 'wrong'],
  ['first', 'last'], ['near', 'far'], ['up', 'down'], ['left', 'right'], ['day', 'night'], ['buy', 'sell'],
  ['start', 'finish'], ['push', 'pull'], ['come', 'go'], ['remember', 'forget'], ['win', 'lose'], ['love', 'hate'],
  ['always', 'never'], ['before', 'after'], ['inside', 'outside'], ['hard', 'soft'], ['sweet', 'bitter'],
  ['safe', 'dangerous'], ['true', 'false'], ['same', 'different'], ['best', 'worst'], ['arrive', 'leave'],
  ['awake', 'asleep'], ['give', 'take'], ['beautiful', 'ugly'], ['busy', 'free'], ['noisy', 'silent'],
  ['wide', 'narrow'], ['deep', 'shallow'], ['married', 'single'], ['healthy', 'sick'], ['polite', 'rude'],
  ['question', 'answer'], ['north', 'south'], ['summer', 'winter'], ['everything', 'nothing'],
];

/** Baralho no formato de Pair (en = palavra, pt = oposto), com o lado sorteado. */
export function oppositesDeck(seed: string): Pair[] {
  const rand = seeded(seed + ':o');
  return shuffle(
    OPPOSITES.map(([a, b]) => {
      const [x, y] = rand() < 0.5 ? [a, b] : [b, a];
      return { key: `${a}|${b}`, en: x, pt: y, baseId: '' };
    }),
    seed,
  );
}

// ---------------------------------------------------------------- fim da partida
export interface GameOutcome {
  /** Id único da partida (evita recompensa duplicada). */
  id: string;
  game: GameId;
  score: number;
  answered: number;
  /** Exercícios-base ligados aos erros: entram em "Revisar meus erros". */
  wrongBaseIds: string[];
}

export function finishGame(s: AppState, o: GameOutcome, now: number): AppState {
  if (s.rewardedSessions.includes(o.id)) return s;
  const xpEarned = gameXp(o.score, o.answered);
  const errors = { ...s.errors };
  for (const id of [...new Set(o.wrongBaseIds.filter(Boolean))].slice(0, GAME_REVIEW_MAX)) errors[id] = recordWrong(errors[id], id, now);
  const games = {
    best: { ...s.games.best, [o.game]: Math.max(s.games.best[o.game] ?? 0, o.score) },
    played: s.games.played + 1,
  };
  const next: AppState = { ...s, errors, games, rewardedSessions: [...s.rewardedSessions, o.id].slice(-100) };
  if (xpEarned === 0) return next;
  const { day, daily, streak } = creditDay(s, xpEarned, now);
  const achievements = { ...s.achievements };
  grant(achievements, 'quick_mind', now);
  if (daily[day] >= s.prefs.dailyGoal) grant(achievements, 'daily_goal', now);
  if (streak.count >= 3) grant(achievements, 'streak_3', now);
  return { ...next, xp: s.xp + xpEarned, daily, streak, achievements };
}
