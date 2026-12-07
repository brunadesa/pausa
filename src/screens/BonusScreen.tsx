import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store';
import { BONUS_INFO, BONUS_XP, bonusFor, finishBonus, letters, lineBetween, makeGrid, type Bonus, type Word } from '../lib/bonus';
import { getLesson } from '../lib/content';
import { prepareSpeech, sfx, speak } from '../lib/audio';
import { shuffle } from '../lib/rng';
import { Icon } from '../components/Icon';
import { Mascot } from '../components/Mascot';
import { Burst } from '../components/Bits';

type Done = () => void;
interface GameProps {
  b: Bonus;
  seed: string;
  sound: boolean;
  onDone: Done;
}

const good = (sound: boolean) => sound && sfx.correct();
const bad = (sound: boolean) => sound && sfx.wrong();

// ---------------------------------------------------------------- Jogo da memória
interface Card {
  id: string;
  key: string;
  text: string;
  en: boolean;
}

function Memory({ b, seed, sound, onDone }: GameProps) {
  const cards = useMemo<Card[]>(
    () => shuffle(b.words.flatMap((w) => [{ id: w.key + ':en', key: w.key, text: w.en, en: true }, { id: w.key + ':pt', key: w.key, text: w.pt, en: false }]), seed + ':m'),
    [b, seed],
  );
  const [open, setOpen] = useState<string[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const busy = open.length === 2;

  const flip = (c: Card) => {
    if (busy || open.includes(c.id) || found.includes(c.key)) return;
    const next = [...open, c.id];
    setOpen(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    const [a, z] = next.map((id) => cards.find((x) => x.id === id)!);
    if (a.key === z.key) {
      good(sound);
      const f = [...found, a.key];
      setTimeout(() => {
        setFound(f);
        setOpen([]);
        if (f.length === b.words.length) setTimeout(onDone, 350);
      }, 350);
    } else {
      setTimeout(() => setOpen([]), 900);
    }
  };

  return (
    <>
      <div className="memory-grid">
        {cards.map((c) => {
          const up = open.includes(c.id) || found.includes(c.key);
          return (
            <button
              key={c.id}
              className={`mem-card ${up ? 'up' : ''} ${found.includes(c.key) ? 'found' : ''}`}
              onClick={() => flip(c)}
              aria-label={up ? c.text : 'Carta virada'}
              lang={up && c.en ? 'en' : undefined}
            >
              <span>{up ? c.text : ''}</span>
            </button>
          );
        })}
      </div>
      <p className="muted small bonus-meta">
        {found.length}/{b.words.length} pares · {moves} {moves === 1 ? 'jogada' : 'jogadas'}
      </p>
    </>
  );
}

// ---------------------------------------------------------------- Caça-palavras
function WordSearch({ b, seed, sound, onDone }: GameProps) {
  const grid = useMemo(() => makeGrid(b.words, seed), [b, seed]);
  const [start, setStart] = useState<[number, number] | null>(null);
  const [found, setFound] = useState<Word[]>([]);
  const [cellsFound, setCellsFound] = useState<Set<string>>(new Set());
  const [flash, setFlash] = useState<string[]>([]);
  const k = (y: number, x: number) => `${y},${x}`;

  const tap = (y: number, x: number) => {
    if (!start) return setStart([y, x]);
    if (start[0] === y && start[1] === x) return setStart(null);
    const line = lineBetween(start, [y, x]);
    setStart(null);
    if (!line) return bad(sound);
    const spelled = line.map(([r, c]) => grid.letters[r][c]).join('');
    const rev = [...spelled].reverse().join('');
    const w = b.words.find((x) => !found.includes(x) && (letters(x) === spelled || letters(x) === rev));
    if (!w) {
      bad(sound);
      setFlash(line.map(([r, c]) => k(r, c)));
      setTimeout(() => setFlash([]), 400);
      return;
    }
    good(sound);
    const f = [...found, w];
    setFound(f);
    setCellsFound((s) => new Set([...s, ...line.map(([r, c]) => k(r, c))]));
    if (f.length === b.words.length) setTimeout(onDone, 500);
  };

  return (
    <>
      <div className="ws-grid" style={{ gridTemplateColumns: `repeat(${grid.size}, 1fr)` }} role="grid" aria-label="Caça-palavras">
        {grid.letters.map((row, y) =>
          row.map((ch, x) => (
            <button
              key={k(y, x)}
              className={`ws-cell ${cellsFound.has(k(y, x)) ? 'found' : ''} ${start && start[0] === y && start[1] === x ? 'start' : ''} ${flash.includes(k(y, x)) ? 'bad' : ''}`}
              onClick={() => tap(y, x)}
              aria-label={`Letra ${ch}, linha ${y + 1}, coluna ${x + 1}`}
            >
              {ch}
            </button>
          )),
        )}
      </div>
      <ul className="ws-clues">
        {b.words.map((w) => (
          <li key={w.key} className={found.includes(w) ? 'done' : ''}>
            <span>{w.pt}</span>
            {found.includes(w) && (
              <strong lang="en">
                <Icon name="check" size={14} /> {w.en}
              </strong>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

// ---------------------------------------------------------------- Ligar pares
function Match({ b, seed, sound, onDone }: GameProps) {
  const left = useMemo(() => shuffle(b.words, seed + ':l'), [b, seed]);
  const right = useMemo(() => shuffle(b.words, seed + ':r'), [b, seed]);
  const [sel, setSel] = useState<{ side: 'en' | 'pt'; key: string } | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);

  const tap = (side: 'en' | 'pt', key: string) => {
    if (found.includes(key) || wrong.length) return;
    if (!sel || sel.side === side) return setSel(sel?.side === side && sel.key === key ? null : { side, key });
    if (sel.key === key) {
      good(sound);
      const f = [...found, key];
      setFound(f);
      setSel(null);
      if (f.length === b.words.length) setTimeout(onDone, 400);
    } else {
      bad(sound);
      setWrong([sel.side + sel.key, side + key]);
      setSel(null);
      setTimeout(() => setWrong([]), 450);
    }
  };
  const cls = (side: 'en' | 'pt', key: string) =>
    `pair-btn ${sel?.side === side && sel.key === key ? 'selected' : ''} ${found.includes(key) ? 'good' : ''} ${wrong.includes(side + key) ? 'bad' : ''}`;

  return (
    <div className="pairs-board">
      <div className="pairs-col" role="group" aria-label="Inglês">
        {left.map((w) => (
          <button key={w.key} lang="en" className={cls('en', w.key)} onClick={() => tap('en', w.key)} disabled={found.includes(w.key)}>
            {w.en}
          </button>
        ))}
      </div>
      <div className="pairs-col" role="group" aria-label="Português">
        {right.map((w) => (
          <button key={w.key} className={cls('pt', w.key)} onClick={() => tap('pt', w.key)} disabled={found.includes(w.key)}>
            {w.pt}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Letras embaralhadas
function Scramble({ b, seed, sound, onDone }: GameProps) {
  const [i, setI] = useState(0);
  const w = b.words[i];
  const target = letters(w);
  const tiles = useMemo(() => {
    const t = [...target].map((ch, n) => ({ id: n, ch }));
    let s = shuffle(t, `${seed}:s${i}`);
    // Evita que já venha na ordem certa.
    if (s.map((x) => x.ch).join('') === target && t.length > 1) s = [...s.slice(1), s[0]];
    return s;
  }, [target, seed, i]);
  const [picked, setPicked] = useState<number[]>([]);
  const [state, setState] = useState<'play' | 'bad' | 'ok'>('play');

  useEffect(() => {
    setPicked([]);
    setState('play');
  }, [i]);

  const next = () => (i + 1 < b.words.length ? setI(i + 1) : onDone());

  const pick = (id: number) => {
    if (state !== 'play' || picked.includes(id)) return;
    const p = [...picked, id];
    setPicked(p);
    if (p.length < target.length) return;
    const word = p.map((n) => tiles.find((t) => t.id === n)!.ch).join('');
    if (word === target) {
      good(sound);
      setState('ok');
      setTimeout(next, 700);
    } else {
      bad(sound);
      setState('bad');
      setTimeout(() => {
        setPicked([]);
        setState('play');
      }, 600);
    }
  };

  return (
    <div className="scramble">
      <p className="bonus-step">
        Palavra {i + 1} de {b.words.length}
      </p>
      <p className="scramble-hint">{w.pt}</p>
      <div className={`scramble-slots ${state}`} lang="en" aria-live="polite">
        {[...target].map((_, n) => (
          <span key={n} className="slot">
            {picked[n] !== undefined ? tiles.find((t) => t.id === picked[n])!.ch : ''}
          </span>
        ))}
      </div>
      <div className="scramble-tiles">
        {tiles.map((t) => (
          <button key={t.id} className="tile" disabled={picked.includes(t.id)} onClick={() => pick(t.id)}>
            {t.ch}
          </button>
        ))}
      </div>
      <div className="scramble-actions">
        <button className="btn ghost" onClick={() => setPicked((p) => p.slice(0, -1))} disabled={!picked.length || state !== 'play'}>
          Apagar
        </button>
        <button
          className="btn ghost"
          onClick={() => {
            setPicked(tiles.map((t) => t.id).sort((a, z) => a - z));
            setState('ok');
            setTimeout(next, 1200);
          }}
          disabled={state !== 'play'}
        >
          Mostrar
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Forca
const KEYS = 'QWERTYUIOPASDFGHJKLZXCVBNM'.split('');
const LIVES = 6;

function Hangman({ b, sound, onDone }: GameProps) {
  const [i, setI] = useState(0);
  const w = b.words[i];
  const target = letters(w);
  const [guessed, setGuessed] = useState<string[]>([]);
  const misses = guessed.filter((g) => !target.includes(g)).length;
  const won = [...target].every((ch) => guessed.includes(ch));
  const lost = misses >= LIVES;

  useEffect(() => {
    setGuessed([]);
  }, [i]);

  useEffect(() => {
    if (!won && !lost) return;
    const id = setTimeout(() => (i + 1 < b.words.length ? setI(i + 1) : onDone()), won ? 900 : 1800);
    return () => clearTimeout(id);
  }, [won, lost, i, b.words.length, onDone]);

  const guess = (ch: string) => {
    if (won || lost || guessed.includes(ch)) return;
    setGuessed((g) => [...g, ch]);
    if (target.includes(ch)) good(sound);
    else bad(sound);
  };

  return (
    <div className="hangman">
      <p className="bonus-step">
        Palavra {i + 1} de {b.words.length}
      </p>
      <p className="scramble-hint">{w.pt}</p>
      <div className="hang-lives" aria-label={`${LIVES - misses} chances`}>
        {Array.from({ length: LIVES }, (_, n) => (
          <span key={n} className={n < LIVES - misses ? 'on' : ''} />
        ))}
      </div>
      <div className={`scramble-slots ${won ? 'ok' : lost ? 'bad' : ''}`} lang="en" aria-live="polite">
        {[...target].map((ch, n) => (
          <span key={n} className="slot">
            {guessed.includes(ch) || lost ? ch : ''}
          </span>
        ))}
      </div>
      {lost && <p className="muted small center-text">A palavra era {w.en}.</p>}
      <div className="keyboard">
        {KEYS.map((ch) => (
          <button
            key={ch}
            className={`key ${guessed.includes(ch) ? (target.includes(ch) ? 'hit' : 'miss') : ''}`}
            disabled={guessed.includes(ch) || won || lost}
            onClick={() => guess(ch)}
          >
            {ch}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Ouça e toque
function Listen({ b, seed, sound, onDone }: GameProps) {
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const w = b.words[i];
  const options = useMemo(() => {
    const others = [...b.words.filter((x) => x !== w), ...b.extra].filter((x) => x.pt !== w.pt);
    return shuffle([w, ...shuffle(others, `${seed}:o${i}`).slice(0, 3)], `${seed}:p${i}`);
  }, [b, w, seed, i]);

  useEffect(() => {
    prepareSpeech(b.words.map((x) => x.en));
  }, [b]);
  useEffect(() => {
    setChosen(null);
    const id = setTimeout(() => void speak(w.en), 250);
    return () => clearTimeout(id);
  }, [w]);

  const choose = (o: Word) => {
    if (chosen) return;
    setChosen(o.key);
    if (o === w) good(sound);
    else bad(sound);
    setTimeout(() => (i + 1 < b.words.length ? setI(i + 1) : onDone()), o === w ? 800 : 1600);
  };

  return (
    <div className="listen-game">
      <p className="bonus-step">
        Palavra {i + 1} de {b.words.length}
      </p>
      <button className="listen-big" onClick={() => void speak(w.en)} aria-label="Ouvir de novo">
        <Icon name="speaker" size={34} />
      </button>
      {chosen && (
        <p className="center-text listen-answer" lang="en">
          {w.en}
        </p>
      )}
      <div className="stack">
        {options.map((o) => (
          <button
            key={o.key}
            className={`option ${chosen ? (o === w ? 'correct' : chosen === o.key ? 'wrong' : '') : ''}`}
            onClick={() => choose(o)}
          >
            <span className="option-text">{o.pt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const GAMES = { memory: Memory, wordsearch: WordSearch, match: Match, scramble: Scramble, hangman: Hangman, listen: Listen };

// ---------------------------------------------------------------- tela
export function BonusScreen() {
  const { state, update } = useStore();
  const r = state.lastResult;
  const seed = r?.sessionId ?? 'x';
  const bonus = useMemo(() => (r?.lessonId ? bonusFor(r.lessonId, seed) : null), [r?.lessonId, seed]);
  const [done, setDone] = useState(false);
  const ended = useRef(false);
  const finished = useCallback(() => setDone(true), []);

  // Avisos de conquista cobririam o jogo; eles aparecem de novo no resumo da fase.
  useEffect(() => {
    window.dispatchEvent(new Event('pausa:clear-toasts'));
  }, []);

  // Sem jogo para esta fase (ou já recompensado): vai direto ao resumo.
  useEffect(() => {
    if (!bonus || (r && state.rewardedSessions.includes(r.sessionId + ':bonus'))) update((s, now) => finishBonus(s, false, now));
  }, [bonus, r, state.rewardedSessions, update]);

  if (!bonus || !r) return null;
  const info = BONUS_INFO[bonus.kind];
  const Game = GAMES[bonus.kind];
  const lesson = r.lessonId ? getLesson(r.lessonId) : null;
  const leave = (played: boolean) => {
    if (ended.current) return;
    ended.current = true;
    update((s, now) => finishBonus(s, played, now));
  };

  if (done)
    return (
      <div className="screen bonus-done">
        <div className="result-hero">
          <Burst />
          <Mascot mood="cheer" size={96} className="pop" />
          <p className="eyebrow">Jogo da fase</p>
          <h1 className="display">Muito bem!</h1>
          <p className="muted">+{BONUS_XP} XP de bônus por jogar até o fim.</p>
        </div>
        <button className="btn primary block big" onClick={() => leave(true)}>
          Ver resultado da fase <Icon name="arrow" size={18} />
        </button>
      </div>
    );

  return (
    <div className="screen bonus">
      <header className="bonus-top">
        <div>
          <p className="eyebrow">Jogo da fase · +{BONUS_XP} XP</p>
          <h1 className="bonus-title">{info.title}</h1>
        </div>
        <button className="btn ghost small-btn" onClick={() => leave(false)}>
          Pular jogo
        </button>
      </header>
      <p className="game-ask">{info.ask}</p>
      {lesson && <p className="muted small bonus-from">Palavras de “{lesson.lesson.title}”.</p>}
      <main className="bonus-body">
        <Game b={bonus} seed={seed} sound={state.prefs.sound} onDone={finished} />
      </main>
    </div>
  );
}
