import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store';
import type { GameId } from '../types';
import {
  CATEGORY_PASS_PENALTY, CATEGORY_ROUND, categoryById, categoryDeck, finishGame, GAME_INFO, GAME_REVIEW_MAX, GAME_SECONDS, gameXp,
  oppositesDeck, pairsDeck, PENALTY, truefalseDeck,
  type CategoryRound, type Drop, type GameSource, type Pair, type TFItem,
} from '../lib/games';
import { sfx } from '../lib/audio';
import { shuffle } from '../lib/rng';
import { Icon } from '../components/Icon';
import { Mascot } from '../components/Mascot';
import { Burst } from '../components/Bits';

/** Item que entra no resumo "Para rever". */
interface Miss {
  key: string;
  baseId: string;
  title: string;
  detail: string;
  /** A frase mostrada estava errada (exibe riscada). */
  strike?: boolean;
}

interface RunEnd {
  score: number;
  answered: number;
  misses: Miss[];
}

const newRunId = () => `g${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
const plural = (n: number, [one, many]: [string, string]) => `${n} ${n === 1 ? one : many}`;

/** Contagem regressiva que pausa quando `running` é falso ou a aba fica oculta. */
function useCountdown(totalMs: number, running: boolean) {
  const [left, setLeft] = useState(totalMs);
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const id = setInterval(() => {
      const t = performance.now();
      const dt = t - last;
      last = t;
      if (document.visibilityState === 'hidden') return;
      setLeft((l) => Math.max(0, l - dt));
    }, 100);
    return () => clearInterval(id);
  }, [running]);
  const penalize = useCallback((secs: number) => setLeft((l) => Math.max(0, l - secs * 1000)), []);
  return [left, penalize] as const;
}

function GameTop({ left, score, onQuit, hit }: { left: number; score: number; onQuit: () => void; hit: { n: number; secs: number } | null }) {
  const secs = Math.ceil(left / 1000);
  return (
    <header className="session-top game-top">
      <button className="icon-btn" onClick={onQuit} aria-label="Sair do jogo">
        <Icon name="x" />
      </button>
      <div className="session-progress">
        <div className="session-title">
          <span className={secs <= 10 ? 'game-time hurry' : 'game-time'} aria-live="off">
            <Icon name="clock" size={14} /> {secs}s
            {hit && (
              <span className="game-penalty" key={hit.n}>
                −{hit.secs}s
              </span>
            )}
          </span>
          <span className="game-score" aria-live="polite">
            {score} {score === 1 ? 'ponto' : 'pontos'}
          </span>
        </div>
        <div className="bar bar--coral" role="progressbar" aria-label="Tempo restante" aria-valuemin={0} aria-valuemax={GAME_SECONDS} aria-valuenow={secs}>
          <div className="bar-fill" style={{ width: `${(left / (GAME_SECONDS * 1000)) * 100}%` }} />
        </div>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------- Certo ou errado
function TrueFalseGame({ deck, sound, onEnd, onQuit }: { deck: TFItem[]; sound: boolean; onEnd: (r: RunEnd) => void; onQuit: () => void }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [misses, setMisses] = useState<Miss[]>([]);
  const [feedback, setFeedback] = useState<{ item: TFItem; said: boolean } | null>(null);
  const [flash, setFlash] = useState(0);
  const [hit, setHit] = useState<{ n: number; secs: number } | null>(null);
  const [left, penalize] = useCountdown(GAME_SECONDS * 1000, !feedback);
  const ended = useRef(false);
  const contRef = useRef<HTMLButtonElement>(null);
  const item = deck[idx % deck.length];

  useEffect(() => {
    if (left <= 0 && !ended.current) {
      ended.current = true;
      onEnd({ score, answered, misses });
    }
  }, [left, score, answered, misses, onEnd]);

  useEffect(() => {
    if (feedback) contRef.current?.focus();
  }, [feedback]);

  const choose = useCallback(
    (said: boolean) => {
      if (feedback || ended.current) return;
      setAnswered((n) => n + 1);
      if (said === item.correct) {
        if (sound) sfx.correct();
        setScore((n) => n + 1);
        setFlash((n) => n + 1);
        setIdx((n) => n + 1);
      } else {
        if (sound) sfx.wrong();
        penalize(PENALTY.truefalse);
        setHit((h) => ({ n: (h?.n ?? 0) + 1, secs: PENALTY.truefalse }));
        setMisses((m) =>
          m.some((x) => x.key === item.key)
            ? m
            : [...m, item.correct
                ? { key: item.key, baseId: item.baseId, title: item.text, detail: 'Esta resposta estava certa.' }
                : { key: item.key, baseId: item.baseId, title: item.text, detail: `Certo: ${item.fix}`, strike: true }],
        );
        setFeedback({ item, said });
      }
    },
    [feedback, item, sound, penalize],
  );

  const next = () => {
    setFeedback(null);
    setIdx((n) => n + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (feedback) return;
      if (e.key === 'ArrowLeft') choose(false);
      if (e.key === 'ArrowRight') choose(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choose, feedback]);

  const shown = feedback?.item ?? item;
  return (
    <div className="session game">
      <GameTop left={left} score={score} onQuit={onQuit} hit={hit} />
      <main className="game-body" key={shown.key + idx}>
        <p className="game-scene">{shown.scene}</p>
        <div className="game-line">
          <span className="game-who">{shown.who}</span>
          <span lang="en">{shown.line}</span>
        </div>
        <p className="game-ask">A resposta está certa?</p>
        <div className={`tf-card ${feedback ? (feedback.item.correct ? 'was-right' : 'was-wrong') : ''}`} lang="en" key={flash}>
          {shown.text}
        </div>
      </main>
      <footer className={`session-foot ${feedback ? 'is-wrong' : ''}`} aria-live="polite">
        {feedback ? (
          <div className="feedback">
            <div className="feedback-head">
              <span className="feedback-icon">
                <Icon name="x" size={20} />
              </span>
              <strong>{feedback.item.correct ? 'Esta estava certa.' : 'Esta tinha um erro.'}</strong>
            </div>
            {!feedback.item.correct && (
              <p className="feedback-answer" lang="en">
                {feedback.item.fix}
              </p>
            )}
            <p className="feedback-explain">{feedback.item.explain}</p>
            <p className="feedback-note">−{PENALTY.truefalse} segundos. O relógio fica pausado enquanto você lê, e este item vai para a revisão.</p>
            <button ref={contRef} className="btn primary block" onClick={next}>
              Continuar
            </button>
          </div>
        ) : (
          <div className="tf-actions">
            <button className="btn tf-no big" onClick={() => choose(false)}>
              <Icon name="x" size={20} /> Errada
            </button>
            <button className="btn tf-yes big" onClick={() => choose(true)}>
              <Icon name="check" size={20} /> Certa
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------- Pares relâmpago
const SLOTS = 5;
type Sel = { side: 'en' | 'pt'; i: number } | null;

interface PairsText {
  ask: string;
  leftLabel: string;
  rightLabel: string;
  /** Idioma da coluna da direita. */
  rightLang?: string;
  /** Texto do detalhe em "Para rever". */
  missDetail: (p: Pair) => string;
}

const PAIRS_TEXT: PairsText = {
  ask: 'Toque na expressão e depois na tradução.',
  leftLabel: 'Expressões em inglês',
  rightLabel: 'Traduções',
  missDetail: (p) => p.pt,
};

const OPPOSITES_TEXT: PairsText = {
  ask: 'Toque numa palavra e depois no oposto dela.',
  leftLabel: 'Palavras',
  rightLabel: 'Opostos',
  rightLang: 'en',
  missDetail: (p) => `oposto: ${p.pt}`,
};

/** Palavras de um par (dos dois lados), para não repetir nada no tabuleiro. */
const wordsOf = (p: Pair) => [p.key, p.en.toLowerCase(), p.pt.toLowerCase()];

function PairsGame({ deck, seed, sound, game, text, onEnd, onQuit }: { deck: Pair[]; seed: string; sound: boolean; game: GameId; text: PairsText; onEnd: (r: RunEnd) => void; onQuit: () => void }) {
  const queue = useRef(0);
  const takeNext = useCallback(
    (board: (Pair | null)[]) => {
      // Próximo par que não repete nenhuma palavra do tabuleiro (em nenhum dos lados).
      const used = new Set(board.flatMap((b) => (b ? wordsOf(b) : [])));
      for (let k = 0; k < deck.length; k++) {
        const p = deck[(queue.current + k) % deck.length];
        if (wordsOf(p).some((w) => used.has(w))) continue;
        queue.current = (queue.current + k + 1) % deck.length;
        return p;
      }
      return null;
    },
    [deck],
  );
  const [left, setLeftSlots] = useState<(Pair | null)[]>(() => {
    const b: (Pair | null)[] = [];
    for (let i = 0; i < SLOTS; i++) b.push(takeNext(b));
    return b;
  });
  const [right, setRight] = useState<(Pair | null)[]>(() => shuffle(left, seed + 'r'));
  const [sel, setSel] = useState<Sel>(null);
  const [mark, setMark] = useState<{ li: number; ri: number; ok: boolean } | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [misses, setMisses] = useState<Miss[]>([]);
  const [time, penalize] = useCountdown(GAME_SECONDS * 1000, true);
  const [hit, setHit] = useState<{ n: number; secs: number } | null>(null);
  const ended = useRef(false);

  useEffect(() => {
    if (time <= 0 && !ended.current) {
      ended.current = true;
      onEnd({ score, answered, misses });
    }
  }, [time, score, answered, misses, onEnd]);

  const resolve = (li: number, ri: number) => {
    const a = left[li];
    const b = right[ri];
    if (!a || !b) return;
    setAnswered((n) => n + 1);
    if (a.key === b.key) {
      if (sound) sfx.correct();
      setScore((n) => n + 1);
      setMark({ li, ri, ok: true });
      setTimeout(() => {
        const board = left.map((p, i) => (i === li ? null : p));
        const p = takeNext(board);
        const nl = left.slice();
        const nr = right.slice();
        nl[li] = p;
        nr[ri] = p;
        // Evita que a tradução nova fique sempre na mesma linha da expressão.
        const k = Math.floor(Math.random() * SLOTS);
        if (k !== ri) [nr[ri], nr[k]] = [nr[k], nr[ri]];
        setLeftSlots(nl);
        setRight(nr);
        setMark(null);
      }, 220);
    } else {
      if (sound) sfx.wrong();
      penalize(PENALTY[game]);
      setHit((h) => ({ n: (h?.n ?? 0) + 1, secs: PENALTY[game] }));
      setMisses((m) => (m.some((x) => x.key === a.key) ? m : [...m, { key: a.key, baseId: a.baseId, title: a.en, detail: text.missDetail(a) }]));
      setMark({ li, ri, ok: false });
      setTimeout(() => setMark(null), 450);
    }
    setSel(null);
  };

  const tap = (side: 'en' | 'pt', i: number) => {
    if (mark || ended.current) return;
    if (!sel || sel.side === side) {
      setSel(sel && sel.side === side && sel.i === i ? null : { side, i });
      return;
    }
    side === 'pt' ? resolve(sel.i, i) : resolve(i, sel.i);
  };

  const cls = (side: 'en' | 'pt', i: number) => {
    const isSel = sel?.side === side && sel.i === i;
    const m = mark && ((side === 'en' && mark.li === i) || (side === 'pt' && mark.ri === i));
    return `pair-btn ${isSel ? 'selected' : ''} ${m ? (mark!.ok ? 'good' : 'bad') : ''}`;
  };

  return (
    <div className="session game">
      <GameTop left={time} score={score} onQuit={onQuit} hit={hit} />
      <main className="game-body">
        <p className="game-ask">{text.ask}</p>
        <div className="pairs-board">
          <div className="pairs-col" role="group" aria-label={text.leftLabel}>
            {left.map((p, i) =>
              p ? (
                <button key={p.key + i} className={cls('en', i)} lang="en" aria-pressed={sel?.side === 'en' && sel.i === i} onClick={() => tap('en', i)}>
                  {p.en}
                </button>
              ) : (
                <span key={'e' + i} className="pair-btn empty" />
              ),
            )}
          </div>
          <div className="pairs-col" role="group" aria-label={text.rightLabel}>
            {right.map((p, i) =>
              p ? (
                <button key={p.key + i} className={cls('pt', i)} lang={text.rightLang} aria-pressed={sel?.side === 'pt' && sel.i === i} onClick={() => tap('pt', i)}>
                  {p.pt}
                </button>
              ) : (
                <span key={'p' + i} className="pair-btn empty" />
              ),
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// ---------------------------------------------------------------- Caça-categoria
const LANES = 3;

interface Falling {
  drop: Drop;
  lane: number;
  dur: number;
  state: 'fall' | 'good' | 'bad';
}

function useHidden() {
  const [hidden, setHidden] = useState(document.visibilityState === 'hidden');
  useEffect(() => {
    const on = () => setHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  return hidden;
}

function CategoryGame({ rounds, sound, onEnd, onQuit }: { rounds: CategoryRound[]; sound: boolean; onEnd: (r: RunEnd) => void; onQuit: () => void }) {
  const [round, setRound] = useState(0);
  const [roundHits, setRoundHits] = useState(0);
  const [banner, setBanner] = useState(true);
  const [falling, setFalling] = useState<Falling[]>([]);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [misses, setMisses] = useState<Miss[]>([]);
  const [hit, setHit] = useState<{ n: number; secs: number } | null>(null);
  const hidden = useHidden();
  const [left, penalize] = useCountdown(GAME_SECONDS * 1000, !banner);
  const ended = useRef(false);
  const spawn = useRef(0);
  const lastLane = useRef(-1);
  const cur = rounds[round % rounds.length];
  // Fica mais rápido a cada categoria.
  const level = Math.min(round, 6);
  const every = 950 - level * 60;
  const dur = 5200 - level * 300;

  useEffect(() => {
    if (left <= 0 && !ended.current) {
      ended.current = true;
      onEnd({ score, answered, misses });
    }
  }, [left, score, answered, misses, onEnd]);

  // Faixa com o nome da categoria no começo de cada rodada.
  useEffect(() => {
    if (!banner) return;
    const id = setTimeout(() => setBanner(false), 1400);
    return () => clearTimeout(id);
  }, [banner]);

  useEffect(() => {
    if (banner || hidden) return;
    const tick = () => {
      if (ended.current) return;
      const d = cur.drops[spawn.current % cur.drops.length];
      spawn.current += 1;
      let lane = Math.floor(Math.random() * LANES);
      if (lane === lastLane.current) lane = (lane + 1 + Math.floor(Math.random() * (LANES - 1))) % LANES;
      lastLane.current = lane;
      setFalling((f) => [...f, { drop: { ...d, key: `${d.key}:${spawn.current}` }, lane, dur, state: 'fall' }]);
    };
    tick();
    const id = setInterval(tick, every);
    return () => clearInterval(id);
  }, [banner, hidden, cur, every, dur]);

  const remove = (key: string, ms: number) => setTimeout(() => setFalling((f) => f.filter((x) => x.drop.key !== key)), ms);

  const addMiss = (m: Miss) => setMisses((all) => (all.some((x) => x.key === m.key) ? all : [...all, m]));

  const tap = (it: Falling) => {
    if (it.state !== 'fall' || ended.current || banner) return;
    setAnswered((n) => n + 1);
    if (it.drop.target) {
      if (sound) sfx.correct();
      setScore((n) => n + 1);
      setFalling((f) => f.map((x) => (x.drop.key === it.drop.key ? { ...x, state: 'good' } : x)));
      remove(it.drop.key, 260);
      const hits = roundHits + 1;
      if (hits >= CATEGORY_ROUND) {
        setTimeout(() => {
          setFalling([]);
          spawn.current = 0;
          setRound((r) => r + 1);
          setRoundHits(0);
          setBanner(true);
        }, 280);
      }
      setRoundHits(hits);
    } else {
      if (sound) sfx.wrong();
      penalize(PENALTY.category);
      setHit((h) => ({ n: (h?.n ?? 0) + 1, secs: PENALTY.category }));
      setFalling((f) => f.map((x) => (x.drop.key === it.drop.key ? { ...x, state: 'bad' } : x)));
      remove(it.drop.key, 420);
      addMiss({ key: it.drop.word, baseId: '', title: it.drop.word, detail: `É de ${categoryById(it.drop.cat).label}, não de ${cur.cat.label}.` });
    }
  };

  const landed = (it: Falling) => {
    setFalling((f) => f.filter((x) => x.drop.key !== it.drop.key));
    if (it.state !== 'fall' || !it.drop.target || ended.current) return;
    setAnswered((n) => n + 1);
    penalize(CATEGORY_PASS_PENALTY);
    setHit((h) => ({ n: (h?.n ?? 0) + 1, secs: CATEGORY_PASS_PENALTY }));
    addMiss({ key: it.drop.word, baseId: '', title: it.drop.word, detail: `Passou sem tocar: é de ${cur.cat.label}.` });
  };

  return (
    <div className="session game">
      <GameTop left={left} score={score} onQuit={onQuit} hit={hit} />
      <main className="game-body cat-body">
        <div className="cat-head">
          <p className="game-ask">Toque só nas palavras desta categoria:</p>
          <p className="cat-name">
            <strong>{cur.cat.label}</strong> <span lang="en">{cur.cat.en}</span>
          </p>
          <div className="cat-dots" aria-label={`${roundHits} de ${CATEGORY_ROUND} nesta categoria`}>
            {Array.from({ length: CATEGORY_ROUND }, (_, i) => (
              <span key={i} className={i < roundHits ? 'on' : ''} />
            ))}
          </div>
        </div>
        <div className={`cat-field ${hidden ? 'paused' : ''}`}>
          {banner && (
            <div className="cat-banner" role="status" key={round}>
              <span>{round === 0 ? 'Categoria' : 'Nova categoria'}</span>
              <strong>{cur.cat.label}</strong>
              <em lang="en">{cur.cat.en}</em>
            </div>
          )}
          {falling.map((it) => (
            <button
              key={it.drop.key}
              lang="en"
              className={`drop drop--${it.state}`}
              style={{ left: `calc(${(it.lane * 100) / LANES}% + 6px)`, width: `calc(${100 / LANES}% - 12px)`, ['--dur' as string]: `${it.dur}ms` } as React.CSSProperties}
              onPointerDown={(e) => {
                e.preventDefault();
                tap(it);
              }}
              onClick={(e) => {
                // Teclado (Enter/Espaço): o toque já foi tratado no pointerdown.
                if (e.detail === 0) tap(it);
              }}
              onAnimationEnd={(e) => {
                if (e.animationName === 'drop-fall') landed(it);
              }}
            >
              {it.drop.word}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}

// ---------------------------------------------------------------- tela
export function GameScreen({ game, onExit }: { game: GameId; onExit: () => void }) {
  const { state, update } = useStore();
  const info = GAME_INFO[game];
  const [phase, setPhase] = useState<'intro' | 'play' | 'over'>('intro');
  const [runId, setRunId] = useState(newRunId);
  const [end, setEnd] = useState<RunEnd | null>(null);
  const bestBefore = useRef(state.games.best[game] ?? 0);

  const data = useMemo(() => {
    const curated: GameSource = { refs: [], onlyDone: true };
    if (game === 'category') return { deck: categoryDeck(runId), source: curated };
    if (game === 'opposites') return { deck: oppositesDeck(runId), source: curated };
    const r = game === 'truefalse' ? truefalseDeck(state, runId) : pairsDeck(state, runId);
    return r as { deck: TFItem[] | Pair[] | CategoryRound[]; source: GameSource };
    // O baralho é montado uma vez por partida.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, runId]);

  const start = () => {
    bestBefore.current = state.games.best[game] ?? 0;
    setEnd(null);
    // Partida nova: tira avisos de conquista que cobririam o relógio.
    window.dispatchEvent(new Event('pausa:clear-toasts'));
    setPhase('play');
  };

  const onEnd = useCallback(
    (r: RunEnd) => {
      setEnd(r);
      setPhase('over');
      if (state.prefs.sound && r.answered > 0) sfx.complete();
      update((s, now) => finishGame(s, { id: runId, game, score: r.score, answered: r.answered, wrongBaseIds: r.misses.map((m) => m.baseId) }, now));
    },
    [update, runId, game, state.prefs.sound],
  );

  const again = () => {
    setRunId(newRunId());
    start();
  };

  if (phase === 'play') {
    if (game === 'truefalse') return <TrueFalseGame key={runId} deck={data.deck as TFItem[]} sound={state.prefs.sound} onEnd={onEnd} onQuit={onExit} />;
    if (game === 'category') return <CategoryGame key={runId} rounds={data.deck as CategoryRound[]} sound={state.prefs.sound} onEnd={onEnd} onQuit={onExit} />;
    return (
      <PairsGame
        key={runId}
        deck={data.deck as Pair[]}
        seed={runId}
        sound={state.prefs.sound}
        game={game}
        text={game === 'opposites' ? OPPOSITES_TEXT : PAIRS_TEXT}
        onEnd={onEnd}
        onQuit={onExit}
      />
    );
  }

  if (phase === 'over' && end) {
    const xp = gameXp(end.score, end.answered);
    const record = end.score > bestBefore.current && end.score > 0;
    return (
      <div className="screen game-over">
        <div className="result-hero">
          {record && <Burst />}
          <Mascot mood={end.score > 0 ? 'cheer' : 'calm'} size={92} />
          <p className="eyebrow">{info.title} · tempo esgotado</p>
          <h1 className="display">{plural(end.score, info.unit)}</h1>
          <p className="muted">
            {record ? 'Novo recorde!' : `Seu recorde: ${Math.max(bestBefore.current, end.score)}`}
            {xp > 0 ? ` · +${xp} XP` : ''}
          </p>
        </div>
        {end.misses.length > 0 ? (
          <section className="card game-misses">
            <h2 className="section-title">Para rever</h2>
            <ul>
              {end.misses.slice(0, 10).map((m) => (
                <li key={m.key}>
                  <span lang="en" className={m.strike ? 'strike' : 'miss-en'}>
                    {m.title}
                  </span>
                  <span className="miss-detail" lang={m.strike || game === 'opposites' ? 'en' : undefined}>
                    {m.detail}
                  </span>
                </li>
              ))}
            </ul>
            {end.misses.some((m) => m.baseId) && (
              <p className="muted small">
                {end.misses.length > GAME_REVIEW_MAX ? `Os ${GAME_REVIEW_MAX} primeiros` : 'Estes itens'} entraram em Revisar meus erros.
              </p>
            )}
          </section>
        ) : end.answered > 0 ? (
          <p className="notice">Nenhum erro nesta rodada.</p>
        ) : null}
        <div className="stack">
          <button className="btn primary block big" onClick={again}>
            <Icon name="play" size={18} /> Jogar de novo
          </button>
          <button className="btn ghost block" onClick={onExit}>
            Voltar ao início
          </button>
        </div>
      </div>
    );
  }

  const best = state.games.best[game] ?? 0;
  return (
    <div className="screen game-intro">
      <header className="topbar">
        <button className="icon-btn" onClick={onExit} aria-label="Voltar">
          <Icon name="back" />
        </button>
      </header>
      <div>
        <p className="eyebrow">
          Jogo · {info.kicker} · {GAME_SECONDS} segundos
        </p>
        <h1 className="display">{info.title}</h1>
      </div>
      <ol className="game-rules">
        {info.rules.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ol>
      <p className="muted small">
        {info.note ??
          (data.source.onlyDone
          ? 'Usa as frases das fases que você já concluiu.'
          : 'Usa as frases das fases que você já fez e, como ainda são poucas, também das próximas da trilha.')}
        {best > 0 ? ` Seu recorde: ${plural(best, info.unit)}.` : ''}
      </p>
      <button className="btn coral block big" onClick={start} disabled={data.deck.length === 0}>
        <Icon name="play" size={18} /> Começar
      </button>
    </div>
  );
}
