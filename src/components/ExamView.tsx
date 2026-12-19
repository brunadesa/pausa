import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store';
import type { Exercise } from '../types';
import type { Response } from '../lib/engine';
import { correctAnswerText, exerciseLabel } from '../lib/content';
import { tilesSentence } from '../lib/cards';
import { stopSpeaking } from '../lib/audio';
import { finishExam, PASS, SKILL_LABEL, type ExamAnswer, type ExamQuestion, type Skill } from '../lib/exams';
import { ExerciseView } from './ExerciseView';
import { Icon } from './Icon';
import { Sheet } from './Sheet';

const answerText = (ex: Exercise) => (ex.type === 'build' ? tilesSentence(ex.tiles, ex.end ?? '') : correctAnswerText(ex));

interface Props {
  kind: 'stage' | 'monthly';
  title: string;
  /** Chave da etapa (provas de etapa). */
  stageKey?: string;
  build: () => ExamQuestion[];
  onClose: () => void;
}

export function ExamView({ kind, title, stageKey, build, onClose }: Props) {
  const { state, update } = useStore();
  const [questions, setQuestions] = useState<ExamQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<ExamAnswer[]>([]);
  const [ready, setReady] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const submitRef = useRef<(() => Response) | null>(null);
  const runId = useRef(String(Date.now()));

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
      stopSpeaking();
    };
  }, []);

  const onReady = useCallback((fn: (() => Response) | null) => {
    submitRef.current = fn;
    setReady(!!fn);
  }, []);

  const finished = !!questions && index >= questions.length;

  const record = (a: ExamAnswer) => {
    stopSpeaking();
    const next = [...answers, a];
    setAnswers(next);
    setIndex((i) => i + 1);
    setReady(false);
    submitRef.current = null;
    if (questions && next.length === questions.length) update((s, now) => finishExam(s, kind, title, next, now, stageKey));
  };

  const submit = () => {
    const fn = submitRef.current;
    if (!fn || !questions) return;
    const res = fn();
    record({ q: questions[index], correct: res.correct, given: res.given });
  };
  const skip = () => questions && record({ q: questions[index], correct: false, given: '' });

  const exit = () => (questions && !finished ? setConfirmExit(true) : onClose());

  let body: React.ReactNode;
  if (!questions) {
    const best = stageKey ? state.exams.stages[stageKey] : undefined;
    body = (
      <div className="exam-intro">
        <span className="exam-seal" aria-hidden="true">
          <Icon name="goal" size={34} />
        </span>
        <h2 className="display">{title}</h2>
        <ul className="exam-rules">
          <li>{kind === 'stage' ? '20 questões das 10 unidades desta etapa, misturadas.' : '30 questões de tudo o que você já estudou, com mais peso no que você viu há mais tempo.'}</li>
          <li>Sem dicas e sem correção durante a prova. A correção vem no fim, com a regra de cada erro.</li>
          <li>Mais escrita e escuta do que múltipla escolha. Se não souber, toque em “Não sei”.</li>
          {kind === 'stage' && <li>Com {PASS}% ou mais, a etapa ganha o selo de aprovada.</li>}
          <li>O que você errar entra em “Meus erros” para revisar.</li>
        </ul>
        {best && (
          <p className="muted small">
            Sua melhor nota nesta etapa: {best.best}%{best.tries > 1 ? ` (${best.tries} tentativas)` : ''}.
          </p>
        )}
        <button
          className="btn primary block"
          onClick={() => {
            runId.current = String(Date.now());
            setQuestions(build());
            setIndex(0);
            setAnswers([]);
          }}
        >
          Começar a prova
        </button>
        <p className="muted small">Leva cerca de {kind === 'stage' ? '10' : '15'} minutos.</p>
      </div>
    );
  } else if (finished) {
    body = <ExamResult kind={kind} answers={answers} onClose={onClose} />;
  } else {
    const q = questions[index];
    body = (
      <>
        <main className="session-body" key={`${runId.current}-${index}`}>
          <span className="tag">{q.unit.title}</span>
          <ExerciseView
            exercise={q.ex}
            seed={`${runId.current}:${index}`}
            englishLevel={q.unit.englishLevel}
            pending={null}
            audioEnabled={state.prefs.audioExercises}
            speakingEnabled={false}
            onReady={onReady}
            onSubmitNow={submit}
          />
        </main>
        <footer className="session-foot exam-foot">
          <button className="btn ghost" onClick={skip}>
            Não sei
          </button>
          <button className="btn primary" disabled={!ready} onClick={submit}>
            Responder
          </button>
        </footer>
      </>
    );
  }

  const n = questions?.length ?? 0;
  return (
    <div className="exam" role="dialog" aria-modal="true" aria-label={title}>
      <div className="session">
        <header className="session-top">
          <button className="icon-btn" onClick={exit} aria-label="Sair da prova">
            <Icon name="x" />
          </button>
          <div className="session-progress">
            <div className="session-title">
              <span>{title}</span>
              {questions && !finished && (
                <span>
                  {index + 1}/{n}
                </span>
              )}
            </div>
            {questions && (
              <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={n} aria-valuenow={Math.min(index, n)}>
                <div className="bar-fill" style={{ width: `${(Math.min(index, n) / Math.max(n, 1)) * 100}%` }} />
              </div>
            )}
          </div>
        </header>
        {body}
      </div>
      <Sheet open={confirmExit} onClose={() => setConfirmExit(false)} title="Sair da prova?">
        <p className="muted">As respostas desta prova não serão salvas. Você pode fazer de novo quando quiser.</p>
        <div className="stack">
          <button className="btn primary block" onClick={() => setConfirmExit(false)}>
            Continuar a prova
          </button>
          <button className="btn ghost block" onClick={onClose}>
            Sair sem salvar
          </button>
        </div>
      </Sheet>
    </div>
  );
}

function ExamResult({ kind, answers, onClose }: { kind: 'stage' | 'monthly'; answers: ExamAnswer[]; onClose: () => void }) {
  const score = answers.filter((a) => a.correct).length;
  const pct = answers.length ? Math.round((score / answers.length) * 100) : 0;
  const passed = pct >= PASS;
  const skills = useMemo(() => {
    const m = new Map<Skill, { ok: number; n: number }>();
    for (const a of answers) {
      const r = m.get(a.q.skill) ?? { ok: 0, n: 0 };
      r.n++;
      if (a.correct) r.ok++;
      m.set(a.q.skill, r);
    }
    return [...m.entries()];
  }, [answers]);
  const weak = useMemo(() => {
    const m = new Map<string, { title: string; miss: number; n: number }>();
    for (const a of answers) {
      const r = m.get(a.q.unit.id) ?? { title: a.q.unit.title, miss: 0, n: 0 };
      r.n++;
      if (!a.correct) r.miss++;
      m.set(a.q.unit.id, r);
    }
    return [...m.values()].filter((r) => r.miss > 0).sort((a, b) => b.miss / b.n - a.miss / a.n || b.miss - a.miss).slice(0, 4);
  }, [answers]);
  const wrong = answers.filter((a) => !a.correct);
  const verdict =
    kind === 'stage'
      ? passed
        ? 'Etapa aprovada'
        : 'Ainda não foi desta vez'
      : pct >= 85
        ? 'Excelente: você está retendo bem'
        : pct >= PASS
          ? 'Bom resultado'
          : 'Hora de revisar';

  return (
    <div className="session-body exam-result">
      <div className={`exam-score ${passed ? 'is-pass' : 'is-fail'}`}>
        <span className="exam-pct">{pct}%</span>
        <span>
          {score} de {answers.length} certas
        </span>
      </div>
      <h2 className="display exam-verdict">{verdict}</h2>
      {kind === 'stage' && !passed && <p className="muted">Releia a ficha da etapa, revise os cartões e tente de novo. A aprovação pede {PASS}%.</p>}

      <section className="card exam-block">
        <h3>Por habilidade</h3>
        {skills.map(([k, r]) => (
          <div key={k} className="exam-skill">
            <div className="exam-skill-top">
              <span>{SKILL_LABEL[k]}</span>
              <span className="muted">
                {r.ok}/{r.n}
              </span>
            </div>
            <span className="mem-bar" aria-hidden="true">
              <span style={{ width: `${Math.round((r.ok / r.n) * 100)}%` }} />
            </span>
          </div>
        ))}
      </section>

      {weak.length > 0 && (
        <section className="card exam-block">
          <h3>Onde revisar</h3>
          <ul className="exam-weak">
            {weak.map((w) => (
              <li key={w.title}>
                <strong>{w.title}</strong>
                <span className="muted">
                  {w.miss} {w.miss === 1 ? 'erro' : 'erros'} em {w.n}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {wrong.length > 0 && (
        <section className="card exam-block">
          <h3>Correção</h3>
          <p className="muted small">Estes itens entraram em “Meus erros”.</p>
          <ol className="exam-fix">
            {wrong.map((a, i) => (
              <li key={i}>
                <p className="exam-q">{exerciseLabel(a.q.ex)}</p>
                <p>
                  <span className="muted">Certo: </span>
                  <strong lang="en">{answerText(a.q.ex)}</strong>
                </p>
                <p className="muted small">{a.given ? `Sua resposta: ${a.given}` : 'Você marcou “Não sei”.'}</p>
                <p className="exam-explain">{a.q.ex.explain}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <button className="btn primary block" onClick={onClose}>
        Concluir
      </button>
    </div>
  );
}
