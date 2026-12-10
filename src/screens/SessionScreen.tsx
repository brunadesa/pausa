import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from '../store';
import { getExercise, getLesson, lessonOfExercise, correctAnswerText } from '../lib/content';
import { abandonSession, advance, answer, type Response } from '../lib/engine';
import { sfx, stopSpeaking } from '../lib/audio';
import { normalize } from '../lib/answer';
import { ExerciseView } from '../components/ExerciseView';
import { Icon } from '../components/Icon';
import { Sheet } from '../components/Sheet';
import { Translator } from '../components/Translator';

export function SessionScreen() {
  const { state, update } = useStore();
  const session = state.activeSession;
  const submitRef = useRef<(() => Response) | null>(null);
  const [ready, setReady] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [showTr, setShowTr] = useState(false);
  const continueRef = useRef<HTMLButtonElement>(null);

  const onReady = useCallback((fn: (() => Response) | null) => {
    submitRef.current = fn;
    setReady(!!fn);
  }, []);

  const check = useCallback(() => {
    const fn = submitRef.current;
    if (!fn) return;
    const res = fn();
    if (state.prefs.sound) (res.correct ? sfx.correct : sfx.wrong)();
    update((s, now) => answer(s, res, now));
  }, [update, state.prefs.sound]);

  const pending = session?.pending ?? null;
  useEffect(() => {
    if (pending) continueRef.current?.focus();
  }, [pending]);

  if (!session) return null;
  const item = session.items[session.index];
  const ex = item && getExercise(item.exId);
  if (!item || !ex) {
    // Conteúdo removido/alterado: encerra sem travar.
    return (
      <div className="screen center">
        <p>Esta sessão não pode mais ser carregada.</p>
        <button className="btn primary" onClick={() => update((s) => abandonSession(s))}>
          Voltar ao início
        </button>
      </div>
    );
  }

  const ref = session.lessonId ? getLesson(session.lessonId) : lessonOfExercise(item.exId);
  const englishLevel = ref?.unit.englishLevel ?? 0;
  const done = session.index + (pending ? 1 : 0);
  const title =
    session.kind === 'lesson' ? ref?.lesson.title : session.kind === 'quick' ? `Prática rápida · ${session.minutes} min` : session.kind === 'speak' ? 'Treino de fala' : 'Revisar meus erros';

  const showAlso =
    pending?.correct &&
    pending.matched &&
    (ex.type === 'write' || ex.type === 'build') &&
    normalize(pending.matched) !== normalize(correctAnswerText(ex));

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn" onClick={() => setConfirmExit(true)} aria-label="Sair da sessão">
          <Icon name="x" />
        </button>
        <div className="session-progress">
          <div className="session-title">
            <span>{title}</span>
            <span aria-label={`Exercício ${Math.min(session.index + 1, session.items.length)} de ${session.items.length}`}>
              {Math.min(session.index + 1, session.items.length)}/{session.items.length}
            </span>
          </div>
          <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={session.items.length} aria-valuenow={done}>
            <div className="bar-fill" style={{ width: `${(done / session.items.length) * 100}%` }} />
          </div>
        </div>
        <button className="icon-btn" onClick={() => setShowTr(true)} aria-label="Abrir tradutor">
          <Icon name="translate" />
        </button>
      </header>

      <main className="session-body" key={`${session.id}-${session.index}`}>
        {item.source !== 'lesson' && (
          <span className={`tag ${item.source}`}>
            <Icon name={item.source === 'review' ? 'review' : 'turn'} size={14} />
            {item.source === 'review' ? 'Revisão de um erro' : 'Nova chance'}
          </span>
        )}
        <ExerciseView
          exercise={ex}
          seed={`${session.id}:${session.index}`}
          englishLevel={englishLevel}
          pending={pending}
          audioEnabled={state.prefs.audioExercises}
          speakingEnabled={state.prefs.speaking}
          onReady={onReady}
          onSubmitNow={check}
        />
      </main>

      <footer className={`session-foot ${pending ? (pending.correct ? 'is-correct' : 'is-wrong') : ''}`} aria-live="polite">
        {pending ? (
          <div className="feedback">
            <div className="feedback-head">
              <span className="feedback-icon">
                <Icon name={pending.correct ? 'check' : 'x'} size={20} />
              </span>
              <strong>{pending.correct ? pick(['Isso!', 'Mandou bem.', 'Certinho.', 'Perfeito.'], session.index) : 'Quase. Veja a resposta:'}</strong>
            </div>
            {!pending.correct && (
              <>
                <p className="feedback-answer" lang="en">
                  {correctAnswerText(ex)}
                </p>
                <p className="feedback-explain">{ex.explain}</p>
                {ex.example && (
                  <p className="feedback-example">
                    <span lang="en">{ex.example.en}</span>
                    <span className="muted"> · {ex.example.pt}</span>
                  </p>
                )}
                <p className="feedback-note">Este item entrou na sua revisão.</p>
              </>
            )}
            {showAlso && (
              <p className="feedback-explain">
                Outra forma comum: <span lang="en">{correctAnswerText(ex)}</span>
              </p>
            )}
            <button
              ref={continueRef}
              className="btn primary block"
              onClick={() => {
                stopSpeaking();
                update((s, now) => advance(s, now));
              }}
            >
              Continuar
            </button>
          </div>
        ) : (
          <button className="btn primary block" disabled={!ready} onClick={check}>
            Verificar
          </button>
        )}
      </footer>

      <Sheet open={showTr} onClose={() => setShowTr(false)} title="Tradutor">
        <Translator compact />
      </Sheet>
      <Sheet open={confirmExit} onClose={() => setConfirmExit(false)} title="Pausar agora?">
        <p className="muted">Seu progresso está salvo. Quando voltar, você continua deste exercício.</p>
        <div className="stack">
          <button className="btn primary block" onClick={() => setConfirmExit(false)}>
            Continuar praticando
          </button>
          <button
            className="btn ghost block"
            onClick={() => {
              stopSpeaking();
              setConfirmExit(false);
              update((s) => ({ ...s, view: { name: 'home' } }));
            }}
          >
            Pausar e sair
          </button>
        </div>
      </Sheet>
    </div>
  );
}

function pick<T>(arr: T[], i: number) {
  return arr[i % arr.length];
}
