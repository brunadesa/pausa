/**
 * Checagem de respostas abertas: ignora maiúsculas, pontuação, espaços extras,
 * aspas curvas, hífens e trata contrações (I'm = I am, don't = do not…).
 */
const NUMBERS: Record<string, string> = {
  one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7',
  eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12',
};

const SPECIAL: [RegExp, string][] = [
  [/\bcan't\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\blet's\b/g, 'let us'],
  [/\b(it|that|what|there|he|she|where|who|here|how)'s\b/g, '$1 is'],
  [/n't\b/g, ' not'],
  [/'m\b/g, ' am'],
  [/'re\b/g, ' are'],
  [/'ve\b/g, ' have'],
  [/'ll\b/g, ' will'],
  [/'d\b/g, ' would'],
];

export function normalize(input: string): string {
  let t = input.normalize('NFKC').toLowerCase().replace(/[’‘`´]/g, "'");
  for (const [re, rep] of SPECIAL) t = t.replace(re, rep);
  t = t
    .replace(/[-–—/]/g, ' ')
    .replace(/[.,!?;:"“”()…¿¡]/g, ' ')
    .replace(/'/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  t = t
    .split(' ')
    .map((w) => (w === 'ok' ? 'okay' : w === 'can' ? w : NUMBERS[w] ?? w))
    .join(' ')
    .replace(/\bcan not\b/g, 'cannot');
  return t;
}

/** Retorna a variante aceita que bateu (texto original) ou null. */
export function matchAnswer(given: string, accepted: string[]): string | null {
  const g = normalize(given);
  if (!g) return null;
  for (const a of accepted) if (normalize(a) === g) return a;
  return null;
}

export interface SpeechCheck {
  ok: boolean;
  /** Palavras da frase-modelo, marcando as que foram reconhecidas. */
  words: { w: string; hit: boolean }[];
  /** Proporção de palavras reconhecidas (0–1). */
  score: number;
}

/**
 * Compara o que o reconhecimento de voz entendeu com a frase-modelo.
 * Tolerante: alinha palavra a palavra (maior subsequência comum) e aceita
 * pequenas falhas do reconhecimento em frases mais longas.
 */
export function checkSpeech(heard: string, target: string, accept: string[] = []): SpeechCheck {
  const display = target.split(/\s+/).filter(Boolean);
  const norm = display.map((w) => normalize(w).split(' ')); // "I'm" → ["i","am"]
  const want = norm.flat();
  const got = normalize(heard).split(' ').filter(Boolean);
  // LCS entre as palavras esperadas e as ouvidas.
  const n = want.length, m = got.length;
  const dp = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = want[i] === got[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hitFlat = new Array<boolean>(n).fill(false);
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (want[i] === got[j]) { hitFlat[i] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  let k = 0;
  const words = display.map((w, idx) => {
    const parts = norm[idx].filter(Boolean);
    const hit = parts.length === 0 || parts.every((_, p) => hitFlat[k + p]);
    k += parts.length;
    return { w, hit };
  });
  const hits = hitFlat.filter(Boolean).length;
  const score = n ? hits / n : 0;
  const misses = n - hits;
  const allowed = n >= 8 ? 2 : n >= 4 ? 1 : 0;
  const exact = !!matchAnswer(heard, [target, ...accept]);
  return { ok: exact || (got.length > 0 && misses <= allowed), words: exact ? words.map((x) => ({ ...x, hit: true })) : words, score: exact ? 1 : score };
}
