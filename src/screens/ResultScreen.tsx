import { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { ACHIEVEMENT_BY_ID } from '../data/achievements';
import { correctAnswerText, exerciseLabel, getExercise, getLesson } from '../lib/content';
import { levelInfo, nextLesson, xpToday } from '../lib/engine';
import { sfx } from '../lib/audio';
import { Mascot } from '../components/Mascot';
import { Icon } from '../components/Icon';
import { Bar, Burst } from '../components/Bits';

export function ResultScreen({ onNext }: { onNext: (lessonId: string) => void }) {
  const { state, update } = useStore();
  const r = state.lastResult;
  const fresh = r ? Date.now() - r.finishedAt < 4000 : false;
  const played = useRef(false);

  useEffect(() => {
    if (fresh && state.prefs.sound && !played.current) {
      played.current = true;
      sfx.complete();
    }
  }, [fresh, state.prefs.sound]);

  if (!r) return null;
  const lesson = r.lessonId ? getLesson(r.lessonId) : null;
  const next = nextLesson(state);
  const lvl = levelInfo(state.xp);
  const today = xpToday(state, Date.now());
  const goal = state.prefs.dailyGoal;
  const pct = r.total ? Math.round((r.correct / r.total) * 100) : 0;

  const title =
    r.kind === 'lesson' ? 'Fase concluída' : r.kind === 'quick' ? 'Pausa bem usada' : r.kind === 'speak' ? 'Treino de fala feito' : 'Revisão feita';
  const practiced =
    r.kind === 'lesson' && lesson
      ? `${lesson.lesson.title}: ${lesson.lesson.goal.charAt(0).toLowerCase()}${lesson.lesson.goal.slice(1)}`
      : r.kind === 'quick'
        ? 'Uma mistura do que você já viu, com alguns erros antigos.'
        : r.kind === 'speak'
          ? 'Frases das fases que você já fez, agora em voz alta.'
        : 'Itens que você tinha errado, agora em outro contexto.';

  const home = () => update((s) => ({ ...s, view: { name: 'home' } }));

  return (
    <div className="screen result">
      <div className="result-hero">
        {fresh && <Burst />}
        <Mascot mood="cheer" size={110} className={fresh ? 'pop' : ''} />
        <h1 className="display">{title}</h1>
        <p className="muted">{practiced}</p>
      </div>

      <div className="stats-row">
        <div className="stat">
          <span className="stat-value">+{r.xpEarned + (r.bonusXp ?? 0)}</span>
          <span className="stat-label">XP</span>
        </div>
        <div className="stat">
          <span className="stat-value">
            {r.correct}/{r.total}
          </span>
          <span className="stat-label">de primeira ({pct}%)</span>
        </div>
        <div className="stat">
          <span className="stat-value">{r.toReview.length}</span>
          <span className="stat-label">para revisar</span>
        </div>
      </div>

      {(r.perfect || r.goalReachedNow || r.leveledUp || !!r.bonusXp) && (
        <ul className="highlights">
          {r.perfect && (
            <li>
              <Icon name="star" size={18} /> Sem erros{r.kind === 'lesson' ? ' (+5 XP de bônus)' : ''}
            </li>
          )}
          {!!r.bonusXp && (
            <li>
              <Icon name="sparkle" size={18} /> Jogo da fase concluído (+{r.bonusXp} XP)
            </li>
          )}
          {r.goalReachedNow && (
            <li>
              <Icon name="goal" size={18} /> Meta do dia cumprida
            </li>
          )}
          {r.leveledUp && (
            <li>
              <Icon name="bolt" size={18} /> Você chegou ao nível {lvl.level}
            </li>
          )}
        </ul>
      )}

      <div className="card mini">
        <p className="mini-label">
          <Icon name="goal" size={16} /> Hoje: {Math.min(today, goal)}/{goal} XP
        </p>
        <Bar value={today / goal} label="Meta diária" tone="coral" />
      </div>

      {r.newAchievements.length > 0 && (
        <section>
          <h2 className="section-title">Conquista nova</h2>
          <ul className="ach-list">
            {r.newAchievements.map((id) => {
              const a = ACHIEVEMENT_BY_ID[id];
              if (!a) return null;
              return (
                <li key={id} className="ach unlocked">
                  <span className="ach-icon">
                    <Icon name={a.icon} />
                  </span>
                  <span>
                    <strong>{a.title}</strong>
                    <span className="muted">{a.description}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {r.toReview.length > 0 && (
        <section>
          <h2 className="section-title">Ficou para revisar</h2>
          <ul className="review-list">
            {r.toReview.map((id) => {
              const ex = getExercise(id);
              if (!ex) return null;
              return (
                <li key={id} className="review-item">
                  <span className="review-q">{exerciseLabel(ex)}</span>
                  <span className="review-a" lang="en">
                    <Icon name="check" size={14} /> {correctAnswerText(ex)}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="muted small">Eles voltam na aba Revisar e no meio das próximas sessões.</p>
        </section>
      )}

      <div className="result-actions">
        {r.kind === 'lesson' && next && next.lesson.id !== r.lessonId ? (
          <>
            <button className="btn coral block big" onClick={() => onNext(next.lesson.id)}>
              Próxima fase: {next.lesson.title}
            </button>
            <button className="btn ghost block" onClick={home}>
              Voltar ao início
            </button>
          </>
        ) : (
          <button className="btn primary block big" onClick={home}>
            Continuar
          </button>
        )}
      </div>
    </div>
  );
}
