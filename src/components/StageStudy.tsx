import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store';
import type { Exercise, Unit } from '../types';
import { speak } from '../lib/audio';
import { dayKey, daysBetween } from '../lib/dates';
import { availableCards, gradeCard, lessonCards, MASTER_BOX, sessionCards, type Card } from '../lib/cards';
import { stageName, type Stage } from '../lib/stages';
import { isDone } from '../lib/engine';
import { Icon } from './Icon';

export type StudyMode = 'ficha' | 'cards';

function useEscape(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
}

function Shell({ title, sub, onClose, children }: { title: string; sub?: string; onClose: () => void; children: React.ReactNode }) {
  useEscape(onClose);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('button')?.focus();
  }, []);
  return (
    <div className="study" role="dialog" aria-modal="true" aria-label={title} ref={ref}>
      <header className="study-top">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar">
          <Icon name="x" size={22} />
        </button>
        <div className="study-titles">
          <h2>{title}</h2>
          {sub && <p className="muted small">{sub}</p>}
        </div>
      </header>
      <div className="study-body">{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------- ficha

const isWordPair = (en: string) => en.split(/\s+/).length <= 3 && !/[.!?]$/.test(en.trim());

function unitSheet(unit: Unit) {
  const words = new Map<string, string>();
  const collect = (ex?: Exercise) => {
    if (!ex?.example) return;
    const { en, pt } = ex.example;
    if (isWordPair(en) && !words.has(en.toLowerCase())) words.set(en.toLowerCase(), `${en}|${pt}`);
  };
  const lessons = unit.lessons
    .filter((l) => l.kind === 'core')
    .map((l) => {
      const tips: string[] = [];
      for (const ex of l.exercises) {
        collect(ex);
        collect(ex.alt);
        const t = ex.explain?.trim();
        if (t && !tips.includes(t) && tips.length < 4) tips.push(t);
      }
      return { lesson: l, tips, cards: lessonCards(l, unit) };
    });
  return { lessons, words: [...words.values()].map((v) => v.split('|') as [string, string]) };
}

function Line({ c, hide }: { c: Card; hide: boolean }) {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(false), [hide]);
  const covered = hide && !shown;
  return (
    <li className="ficha-line">
      <div className="ficha-texts">
        {covered ? (
          <button type="button" className="ficha-cover" onClick={() => setShown(true)}>
            Toque para ver em inglês
          </button>
        ) : (
          <span className="ficha-en" lang="en">
            {c.en}
          </span>
        )}
        <span className="ficha-pt">{c.pt}</span>
      </div>
      <button type="button" className="icon-btn" onClick={() => void speak(c.en, 0.9)} aria-label={`Ouvir: ${c.en}`}>
        <Icon name="speaker" size={20} />
      </button>
    </li>
  );
}

export function FichaView({ stage, onClose }: { stage: Stage; onClose: () => void }) {
  const { state } = useStore();
  const [hide, setHide] = useState(false);
  const sheets = useMemo(() => stage.units.map(({ unit }) => ({ unit, ...unitSheet(unit) })), [stage]);
  return (
    <Shell title={`Ficha · ${stageName(stage)}`} sub="Regras, frases-modelo e palavras de cada unidade" onClose={onClose}>
      <div className="ficha-tools">
        <label className="ficha-toggle">
          <input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} />
          <span>Modo teste: esconder o inglês</span>
        </label>
      </div>
      {sheets.map(({ unit, lessons, words }) => {
        const started = unit.lessons.some((l) => isDone(state, l.id));
        return (
          <section key={unit.id} className={`card ficha-unit ${started ? '' : 'is-ahead'}`}>
            <h3 className="display">{unit.title}</h3>
            <p className="muted small">
              {unit.objective}
              {!started && ' · Você ainda não chegou aqui.'}
            </p>
            {lessons.map(({ lesson, tips, cards }) => (
              <div key={lesson.id} className="ficha-lesson">
                <p className="ficha-goal">
                  <strong>{lesson.title}.</strong> {lesson.goal}
                </p>
                {tips.length > 0 && (
                  <ul className="ficha-tips">
                    {tips.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                {cards.length > 0 && (
                  <ul className="ficha-lines">
                    {cards.map((c) => (
                      <Line key={c.id} c={c} hide={hide} />
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {words.length > 0 && (
              <div className="ficha-words">
                <p className="eyebrow">Palavras</p>
                <ul>
                  {words.map(([en, pt]) => (
                    <li key={en}>
                      <button type="button" onClick={() => void speak(en, 0.9)} aria-label={`Ouvir: ${en}`}>
                        <span lang="en" className={hide ? 'is-hidden' : ''}>
                          {en}
                        </span>{' '}
                        <span className="muted">{pt}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        );
      })}
    </Shell>
  );
}

// ---------------------------------------------------------------- cartões

export function CardsView({ stages, title, onClose }: { stages: Stage[]; title: string; onClose: () => void }) {
  const { state, update } = useStore();
  const [queue, setQueue] = useState<Card[]>(() => sessionCards(state, stages, Date.now()));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tally, setTally] = useState({ ok: 0, again: 0 });
  const retried = useRef(new Set<string>());
  const total = useRef(queue.length);

  const card = queue[pos];
  useEffect(() => {
    if (flipped && card && state.prefs.sound) void speak(card.en, 0.9);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  const grade = (ok: boolean) => {
    if (!card) return;
    const first = !retried.current.has(card.id);
    if (first) update((s, now) => gradeCard(s, card.id, ok, now));
    if (first) setTally((t) => (ok ? { ...t, ok: t.ok + 1 } : { ...t, again: t.again + 1 }));
    if (!ok && first) {
      retried.current.add(card.id);
      setQueue((q) => [...q, card]);
    }
    setFlipped(false);
    setPos((p) => p + 1);
  };

  const avail = stages.reduce((n, st) => n + availableCards(state, st).length, 0);
  let body: React.ReactNode;
  if (total.current === 0) {
    const today = dayKey(Date.now());
    const dues = stages.flatMap((st) => availableCards(state, st)).map((c) => state.cards[c.id]?.due).filter(Boolean) as string[];
    const nextDue = dues.sort()[0];
    const days = nextDue ? daysBetween(today, nextDue) : 0;
    body = (
      <div className="cards-empty">
        <Icon name={avail ? 'check' : 'lock'} size={36} />
        {avail ? (
          <>
            <h3 className="display">Tudo em dia</h3>
            <p className="muted">
              Nenhum cartão para hoje. {nextDue ? `A próxima revisão é ${days <= 1 ? 'amanhã' : `em ${days} dias`}.` : ''}
            </p>
          </>
        ) : (
          <>
            <h3 className="display">Ainda sem cartões</h3>
            <p className="muted">Conclua fases desta etapa: cada fase feita libera os cartões dela.</p>
          </>
        )}
        <button className="btn primary" onClick={onClose}>
          Fechar
        </button>
      </div>
    );
  } else if (!card) {
    body = (
      <div className="cards-empty">
        <Icon name="star" size={36} />
        <h3 className="display">Revisão concluída</h3>
        <p>
          Lembrei: <strong>{tally.ok}</strong> · Para rever amanhã: <strong>{tally.again}</strong>
        </p>
        <p className="muted small">Os que você lembrou voltam em intervalos cada vez maiores: 1, 3, 7, 15 e 30 dias.</p>
        <button className="btn primary" onClick={onClose}>
          Concluir
        </button>
      </div>
    );
  } else {
    const cs = state.cards[card.id];
    const isNew = !cs && !retried.current.has(card.id);
    body = (
      <>
        <div className="cards-progress" aria-live="polite">
          <span>
            {Math.min(pos + 1, queue.length)} de {queue.length}
          </span>
          <span className="muted small">{isNew ? 'Cartão novo' : retried.current.has(card.id) ? 'De novo' : `Nível ${Math.min(cs?.box ?? 0, MASTER_BOX)} de ${MASTER_BOX}`}</span>
        </div>
        <button type="button" className={`flash ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped(true)} aria-label={flipped ? card.en : 'Virar o cartão'}>
          <span className="eyebrow">{card.unitTitle}</span>
          <span className="flash-pt">{card.pt}</span>
          {flipped ? (
            <span className="flash-en" lang="en">
              {card.en}
            </span>
          ) : (
            <span className="flash-hint">Diga em inglês e toque para conferir</span>
          )}
        </button>
        {flipped ? (
          <div className="flash-actions">
            <button type="button" className="icon-btn flash-speak" onClick={() => void speak(card.en, 0.9)} aria-label="Ouvir de novo">
              <Icon name="speaker" size={22} />
            </button>
            <button type="button" className="btn ghost" onClick={() => grade(false)}>
              Não lembrei
            </button>
            <button type="button" className="btn primary" onClick={() => grade(true)}>
              Lembrei
            </button>
          </div>
        ) : (
          <button type="button" className="btn primary block" onClick={() => setFlipped(true)}>
            Ver resposta
          </button>
        )}
      </>
    );
  }

  return (
    <Shell title={title} sub="Repetição espaçada: 1, 3, 7, 15 e 30 dias" onClose={onClose}>
      {body}
    </Shell>
  );
}
