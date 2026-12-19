import { MonthlyExamCard } from '../components/MonthlyExam';
import { useStore } from '../store';
import { getLesson } from '../lib/content';
import { dueItems, pendingItems } from '../lib/srs';
import { effectiveStreak, levelInfo, nextLesson, QUICK_SIZES, SPEAK_SIZE, welcomeBackDays, xpToday } from '../lib/engine';
import { Mascot } from '../components/Mascot';
import { Icon, type IconName } from '../components/Icon';
import { Bar, Card } from '../components/Bits';
import { GAME_INFO, GAME_SECONDS } from '../lib/games';
import type { GameId } from '../types';

interface Props {
  onContinue: () => void;
  onQuick: (minutes: number) => void;
  onReview: () => void;
  onSpeak: () => void;
  onGame: (g: GameId) => void;
}

const GAME_ICON: Record<GameId, IconName> = { truefalse: 'check', pairs: 'bolt', category: 'sparkle', opposites: 'turn' };

function greeting(now: number) {
  const h = new Date(now).getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

export function HomeScreen({ onContinue, onQuick, onReview, onSpeak, onGame }: Props) {
  const { state, update } = useStore();
  const now = Date.now();
  const lvl = levelInfo(state.xp);
  const streak = effectiveStreak(state, now);
  const todayXp = xpToday(state, now);
  const goal = state.prefs.dailyGoal;
  const back = welcomeBackDays(state, now);
  const due = dueItems(state.errors, now).length;
  const pending = pendingItems(state.errors).length;
  const active = state.activeSession;
  const next = nextLesson(state);
  const activeRef = active?.lessonId ? getLesson(active.lessonId) : null;

  return (
    <div className="screen home">
      <header className="topbar">
        <span className="brand">
          Pausa<span className="brand-dot">.</span>
        </span>
        <div className="chips">
          <span className={`chip ${streak > 0 ? 'chip--flame' : ''}`} title="Sequência de dias">
            <Icon name="flame" size={16} />
            <span>
              {streak} <span className="sr-only">dias seguidos</span>
            </span>
          </span>
          <span className="chip chip--xp" title="XP total">
            <Icon name="bolt" size={16} />
            <span>{state.xp} XP</span>
          </span>
        </div>
      </header>

      <div className="hello">
        <div>
          <p className="eyebrow">{greeting(now)}</p>
          <h1 className="display">
            {active ? 'Vamos retomar de onde você parou?' : todayXp >= goal ? 'Meta do dia cumprida.' : 'Tem cinco minutos?'}
          </h1>
        </div>
        <Mascot mood={todayXp >= goal ? 'cheer' : 'happy'} size={84} />
      </div>

      {back && (
        <div className="notice" role="status">
          <strong>Que bom ter você de volta.</strong> Faz {back} dias desde a última pausa. Tudo o que você aprendeu continua aqui. Uma
          atividade curta hoje já recomeça a sequência.
        </div>
      )}

      <Card className="hero">
        {active ? (
          <>
            <p className="eyebrow light">Em andamento</p>
            <h2 className="hero-title">
              {active.kind === 'lesson' ? activeRef?.lesson.title : active.kind === 'quick' ? `Prática rápida de ${active.minutes} min` : active.kind === 'speak' ? 'Treino de fala' : 'Revisão dos erros'}
            </h2>
            <p className="hero-sub">
              Exercício {Math.min(active.index + 1, active.items.length)} de {active.items.length}
              {activeRef ? ` · ${activeRef.unit.title}` : ''}
            </p>
            <Bar value={active.index / active.items.length} label="Progresso da sessão" />
          </>
        ) : next ? (
          <>
            <p className="eyebrow light">
              Próxima fase · {next.unit.level} · {next.unit.title}
              {next.lesson.kind === 'work' ? ' · Trabalho' : ''}
            </p>
            <h2 className="hero-title">{next.lesson.title}</h2>
            <p className="hero-sub">
              {next.lesson.goal} · {next.lesson.exercises.length} exercícios
            </p>
          </>
        ) : (
          <>
            <p className="eyebrow light">Trilha concluída</p>
            <h2 className="hero-title">Você fechou todas as fases.</h2>
            <p className="hero-sub">Mantenha o ritmo com uma prática rápida ou revise seus erros.</p>
          </>
        )}
        {(active || next) && (
          <button className="btn coral block big" onClick={onContinue}>
            <Icon name="play" size={18} /> Continuar lição
          </button>
        )}
        {active && (
          <button className="link-btn light" onClick={() => update((s) => ({ ...s, activeSession: null }))}>
            Descartar esta sessão
          </button>
        )}
      </Card>

      <MonthlyExamCard onlyWhenAvailable />

      <section aria-labelledby="quick-title">
        <h2 className="section-title" id="quick-title">
          Prática rápida
        </h2>
        <div className="quick-grid">
          {[3, 5, 10].map((m) => (
            <button key={m} className="quick" onClick={() => onQuick(m)}>
              <span className="quick-min">{m}</span>
              <span className="quick-unit">min</span>
              <span className="quick-count">{QUICK_SIZES[m]} exercícios</span>
            </button>
          ))}
        </div>
        <button className="speak-cta" onClick={onSpeak}>
          <span className="speak-cta-icon">
            <Icon name="mic" />
          </span>
          <span className="review-cta-text">
            <strong>Treino de fala</strong>
            <span>{SPEAK_SIZE} frases em voz alta · cerca de 2 min</span>
          </span>
          <Icon name="arrow" />
        </button>
      </section>

      <section aria-labelledby="games-title">
        <h2 className="section-title" id="games-title">
          Jogos
        </h2>
        <div className="game-grid">
          {(['truefalse', 'pairs', 'category', 'opposites'] as GameId[]).map((g) => (
            <button key={g} className={`game-card game-card--${g}`} onClick={() => onGame(g)}>
              <span className="game-card-icon">
                <Icon name={GAME_ICON[g]} size={22} />
              </span>
              <strong>{GAME_INFO[g].title}</strong>
              <span>
                {GAME_SECONDS} s{state.games.best[g] > 0 ? ` · recorde ${state.games.best[g]}` : ` · ${GAME_INFO[g].kicker.toLowerCase()}`}
              </span>
            </button>
          ))}
        </div>
      </section>

      <div className="two-col">
        <Card className="mini">
          <p className="mini-label">
            <Icon name="goal" size={16} /> Meta do dia
          </p>
          <p className="mini-value">
            {Math.min(todayXp, goal)}
            <span>/{goal} XP</span>
          </p>
          <Bar value={todayXp / goal} label="Meta diária" tone="coral" />
          {todayXp >= goal && <p className="mini-note">Cumprida ✓</p>}
        </Card>
        <Card className="mini">
          <p className="mini-label">
            <Icon name="star" size={16} /> Nível {lvl.level}
          </p>
          <p className="mini-value">
            {lvl.intoLevel}
            <span>/{lvl.needed} XP</span>
          </p>
          <Bar value={lvl.progress} label={`Progresso para o nível ${lvl.level + 1}`} tone="navy" />
          <p className="mini-note">Faltam {lvl.toNext} XP</p>
        </Card>
      </div>

      <button className="review-cta" onClick={onReview} disabled={pending === 0}>
        <span className="review-cta-icon">
          <Icon name="review" />
        </span>
        <span className="review-cta-text">
          <strong>Revisar meus erros</strong>
          <span>
            {due > 0
              ? `${due} ${due === 1 ? 'item pronto' : 'itens prontos'} para hoje`
              : pending > 0
                ? `${pending} agendados para os próximos dias`
                : 'Nada por aqui ainda. Seus erros aparecem neste espaço.'}
          </span>
        </span>
        {pending > 0 && <Icon name="arrow" />}
      </button>
    </div>
  );
}
