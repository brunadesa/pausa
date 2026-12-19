import { useStore } from '../store';
import { correctAnswerText, exerciseLabel, getExercise, TYPE_LABEL } from '../lib/content';
import { DAY } from '../lib/dates';
import type { ReviewItem } from '../types';
import { Icon } from '../components/Icon';
import { Mascot } from '../components/Mascot';
import { TablesView } from '../components/TablesView';
import { useMemo, useState } from 'react';
import { CardsView, FichaView } from '../components/StageStudy';
import { buildStages, stageName, type Stage } from '../lib/stages';
import { stageMemory } from '../lib/cards';

type Pane = 'errors' | 'tables' | 'cards';
const PANE_KEY = 'pausa:review-pane';
function loadPane(): Pane {
  try {
    const v = localStorage.getItem(PANE_KEY);
    return v === 'tables' || v === 'cards' ? v : 'errors';
  } catch {
    return 'errors';
  }
}

function when(item: ReviewItem, now: number): { text: string; kind: 'due' | 'later' | 'done' } {
  if (item.mastered) return { text: 'Dominado', kind: 'done' };
  if (item.due <= now) return { text: 'Para hoje', kind: 'due' };
  const days = Math.ceil((item.due - now) / DAY);
  return { text: days <= 1 ? 'Volta amanhã' : `Volta em ${days} dias`, kind: 'later' };
}

export function ReviewScreen({ onStart }: { onStart: () => void }) {
  const { state } = useStore();
  const now = Date.now();
  const items = Object.values(state.errors).sort((a, b) => Number(a.mastered) - Number(b.mastered) || a.due - b.due);
  const due = items.filter((i) => !i.mastered && i.due <= now).length;
  const later = items.filter((i) => !i.mastered && i.due > now).length;
  const mastered = items.filter((i) => i.mastered).length;
  const [pane, setPaneState] = useState<Pane>(loadPane);
  const setPane = (p: Pane) => {
    setPaneState(p);
    try {
      localStorage.setItem(PANE_KEY, p);
    } catch {
      /* sem armazenamento */
    }
  };

  const stages = useMemo(() => buildStages(state), [state]);
  const mem = stages.map((st) => ({ st, m: stageMemory(state, st, now) })).filter((x) => x.m.available > 0);
  const cardsDue = mem.reduce((n, x) => n + x.m.due, 0);
  const cardsNew = mem.reduce((n, x) => n + x.m.fresh, 0);
  const [study, setStudy] = useState<{ mode: 'ficha' | 'cards' | 'all'; stage?: Stage } | null>(null);
  const studyView =
    study?.mode === 'all' ? (
      <CardsView stages={mem.map((x) => x.st)} title="Cartões de hoje" onClose={() => setStudy(null)} />
    ) : study?.mode === 'cards' && study.stage ? (
      <CardsView stages={[study.stage]} title={`Cartões · ${stageName(study.stage)}`} onClose={() => setStudy(null)} />
    ) : study?.mode === 'ficha' && study.stage ? (
      <FichaView stage={study.stage} onClose={() => setStudy(null)} />
    ) : null;

  const tabs = (
    <div className="segmented review-tabs" role="tablist" aria-label="Revisar">
      <button type="button" role="tab" aria-selected={pane === 'errors'} className={pane === 'errors' ? 'on' : ''} onClick={() => setPane('errors')}>
        Meus erros{due > 0 ? ` (${due})` : ''}
      </button>
      <button type="button" role="tab" aria-selected={pane === 'cards'} className={pane === 'cards' ? 'on' : ''} onClick={() => setPane('cards')}>
        Cartões{cardsDue > 0 ? ` (${cardsDue})` : ''}
      </button>
      <button type="button" role="tab" aria-selected={pane === 'tables'} className={pane === 'tables' ? 'on' : ''} onClick={() => setPane('tables')}>
        Tabelas
      </button>
    </div>
  );

  if (pane === 'cards')
    return (
      <div className="screen review">
        <header className="page-head">
          <h1 className="display">Cartões das etapas</h1>
          <p className="muted">
            Cada fase concluída libera cartões com as frases dela. Lembrou, o cartão volta em 1, 3, 7, 15 e 30 dias. Esqueceu, volta amanhã.
          </p>
        </header>
        {tabs}
        {mem.length === 0 ? (
          <p className="notice subtle">Conclua sua primeira fase para liberar os cartões.</p>
        ) : (
          <>
            <div className="stats-row">
              <div className="stat">
                <span className="stat-value">{cardsDue}</span>
                <span className="stat-label">para hoje</span>
              </div>
              <div className="stat">
                <span className="stat-value">{cardsNew}</span>
                <span className="stat-label">novos</span>
              </div>
              <div className="stat">
                <span className="stat-value">{mem.length}</span>
                <span className="stat-label">{mem.length === 1 ? 'etapa' : 'etapas'}</span>
              </div>
            </div>
            <button type="button" className="btn primary block" onClick={() => setStudy({ mode: 'all' })}>
              {cardsDue > 0 ? `Revisar os ${cardsDue} cartões de hoje` : cardsNew > 0 ? 'Estudar cartões novos' : 'Abrir cartões'}
            </button>
            <ul className="mem-list">
              {mem.map(({ st, m }) => (
                <li key={st.key} className="card mem-row">
                  <div className="mem-info">
                    <strong>{stageName(st)}</strong>
                    <span className="muted small">
                      Domínio {Math.round(m.mastery * 100)}% · {m.due > 0 ? `${m.due} para hoje` : m.fresh > 0 ? `${m.fresh} novos` : 'em dia'}
                    </span>
                    <span className="mem-bar" aria-hidden="true">
                      <span style={{ width: `${Math.round(m.mastery * 100)}%` }} />
                    </span>
                  </div>
                  <div className="mem-actions">
                    <button type="button" className="stage-tool" onClick={() => setStudy({ mode: 'ficha', stage: st })}>
                      <Icon name="book" size={18} /> Ficha
                    </button>
                    <button type="button" className="stage-tool" onClick={() => setStudy({ mode: 'cards', stage: st })}>
                      <Icon name="brain" size={18} /> Cartões
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        {studyView}
      </div>
    );

  if (pane === 'tables')
    return (
      <div className="screen review">
        <header className="page-head">
          <h1 className="display">Tabelas</h1>
        </header>
        {tabs}
        <TablesView />
      </div>
    );

  return (
    <div className="screen review">
      <header className="page-head">
        <h1 className="display">Revisar meus erros</h1>
        <p className="muted">
          Cada erro volta em outra frase. A cada acerto, o intervalo aumenta: amanhã, 3 dias, 1 semana, 2 semanas.
        </p>
      </header>
      {tabs}

      <div className="stats-row">
        <div className="stat">
          <span className="stat-value">{due}</span>
          <span className="stat-label">para hoje</span>
        </div>
        <div className="stat">
          <span className="stat-value">{later}</span>
          <span className="stat-label">agendados</span>
        </div>
        <div className="stat">
          <span className="stat-value">{mastered}</span>
          <span className="stat-label">dominados</span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <Mascot mood="calm" size={96} />
          <p>
            <strong>Nada para revisar.</strong>
          </p>
          <p className="muted">Quando você errar algo, ele aparece aqui para uma nova tentativa no momento certo.</p>
        </div>
      ) : (
        <>
          {due + later > 0 && (
            <button className="btn coral block big" onClick={onStart}>
              <Icon name="play" size={18} /> {due > 0 ? `Revisar agora (${Math.min(due, 10)})` : 'Treinar mesmo assim'}
            </button>
          )}
          {due === 0 && later > 0 && (
            <p className="muted small center-text">Nenhum item vence hoje. Treinar antes não muda a agenda, só reforça.</p>
          )}
          <ul className="review-list">
            {items.map((item) => {
              const ex = getExercise(item.baseId);
              if (!ex) return null;
              const w = when(item, now);
              return (
                <li key={item.baseId} className={`review-item k-${w.kind}`}>
                  <div className="review-meta">
                    <span className="muted small">{TYPE_LABEL[ex.type].pt}</span>
                    <span className={`pill pill--${w.kind}`}>
                      <Icon name={w.kind === 'done' ? 'check' : w.kind === 'due' ? 'review' : 'clock'} size={13} />
                      {w.text}
                    </span>
                  </div>
                  <span className="review-q">{exerciseLabel(ex)}</span>
                  <span className="review-a" lang="en">
                    <Icon name="check" size={14} /> {correctAnswerText(ex)}
                  </span>
                  <span className="muted small">
                    Errou {item.wrongs}× · etapa {item.box} de 5
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
