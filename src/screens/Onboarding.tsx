import { useMemo, useState } from 'react';
import { useStore } from '../store';
import { DIAGNOSTIC, suggestLevel } from '../data/diagnostic';
import { UNITS } from '../data/units';
import { nextLesson, startLesson } from '../lib/engine';
import { shuffle } from '../lib/rng';
import type { Level } from '../types';
import { Mascot } from '../components/Mascot';
import { Icon } from '../components/Icon';

const LEVEL_INFO: Record<Level, { title: string; desc: string }> = {
  A1: { title: 'Começando', desc: 'Do zero ou quase: começa pelo alfabeto, números e palavras básicas.' },
  A2: { title: 'Básico', desc: 'Me viro em situações do dia a dia, com frases curtas.' },
  B1: { title: 'Intermediário', desc: 'Converso sobre assuntos conhecidos, mas travo às vezes.' },
  B2: { title: 'Intermediário avançado', desc: 'Converso com segurança e quero ganhar naturalidade.' },
};

type Step = 'welcome' | 'level' | 'diag' | 'diag-result' | 'prefs';

export function Onboarding() {
  const { update } = useStore();
  const [step, setStep] = useState<Step>('welcome');
  const [level, setLevel] = useState<Level | null>(null);
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [goal, setGoal] = useState(20);
  const [work, setWork] = useState(true);
  const q = DIAGNOSTIC[qi];
  const order = useMemo(() => (q ? shuffle(q.options.map((_, i) => i), q.id) : []), [q]);

  const finish = () =>
    update((s, now) => {
      const base = { ...s, onboarded: true, startLevel: level ?? 'A1', prefs: { ...s.prefs, dailyGoal: goal, workTheme: work } };
      const first = nextLesson(base);
      return first ? startLesson(base, first.lesson.id, now) : { ...base, view: { name: 'home' } };
    });

  return (
    <div className="screen onboarding">
      {step === 'welcome' && (
        <div className="ob-welcome">
          <Mascot mood="happy" size={140} />
          <h1 className="display xl">
            Inglês no seu
            <br />
            intervalo.
          </h1>
          <p className="lead">
            Atividades de 3 a 10 minutos para fazer enquanto o café fica pronto, antes de uma reunião ou no almoço. Feche quando quiser: o app
            guarda de onde você parou.
          </p>
          <button className="btn coral block big" onClick={() => setStep('level')}>
            Começar
          </button>
        </div>
      )}

      {step === 'level' && (
        <div className="ob-step">
          <p className="eyebrow">1 de 2</p>
          <h1 className="display">Por onde começamos?</h1>
          <div className="level-options" role="radiogroup" aria-label="Nível inicial">
            {(Object.keys(LEVEL_INFO) as Level[]).map((l) => (
              <button key={l} role="radio" aria-checked={level === l} className={`level-opt ${level === l ? 'selected' : ''}`} onClick={() => setLevel(l)}>
                <span className="level-tag">{l}</span>
                <span>
                  <strong>{LEVEL_INFO[l].title}</strong>
                  <span className="muted small">{LEVEL_INFO[l].desc}</span>
                  <span className="small unit-hint">Começa em: {UNITS.find((u) => u.level === l)?.title}</span>
                </span>
                {level === l && <Icon name="check" />}
              </button>
            ))}
          </div>
          <button className="btn ghost block" onClick={() => { setQi(0); setAnswers({}); setStep('diag'); }}>
            Não sei. Fazer um diagnóstico de 1 minuto
          </button>
          <button className="btn primary block big" disabled={!level} onClick={() => setStep('prefs')}>
            Continuar
          </button>
        </div>
      )}

      {step === 'diag' && q && (
        <div className="ob-step">
          <p className="eyebrow">
            Diagnóstico · {qi + 1} de {DIAGNOSTIC.length}
          </p>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${(qi / DIAGNOSTIC.length) * 100}%` }} />
          </div>
          <h2 className="instruction-title">{q.instruction}</h2>
          <div className="prompt" lang="en">
            <p>{q.prompt}</p>
          </div>
          <div className="options">
            {order.map((oi, k) => (
              <button
                key={oi}
                className="option"
                onClick={() => {
                  const next = { ...answers, [q.id]: oi === q.answer };
                  setAnswers(next);
                  if (qi + 1 >= DIAGNOSTIC.length) {
                    setLevel(suggestLevel(next));
                    setStep('diag-result');
                  } else setQi(qi + 1);
                }}
              >
                <span className="option-key">{k + 1}</span>
                <span className="option-text">{q.options[oi]}</span>
              </button>
            ))}
            <button
              className="link-btn"
              onClick={() => {
                const next = { ...answers, [q.id]: false };
                setAnswers(next);
                if (qi + 1 >= DIAGNOSTIC.length) {
                  setLevel(suggestLevel(next));
                  setStep('diag-result');
                } else setQi(qi + 1);
              }}
            >
              Não sei responder
            </button>
          </div>
        </div>
      )}

      {step === 'diag-result' && level && (
        <div className="ob-step center-text">
          <Mascot mood="cheer" size={110} />
          <p className="eyebrow">Sugestão</p>
          <h1 className="display">Comece no {level}</h1>
          <p className="lead">
            Você acertou {Object.values(answers).filter(Boolean).length} de {DIAGNOSTIC.length}. A trilha começa em “{UNITS.find((u) => u.level === level)?.title}”, e as fases
            anteriores ficam liberadas se quiser revisar a base.
          </p>
          <button className="btn primary block big" onClick={() => setStep('prefs')}>
            Combinado
          </button>
          <button className="btn ghost block" onClick={() => setStep('level')}>
            Prefiro escolher outro nível
          </button>
        </div>
      )}

      {step === 'prefs' && (
        <div className="ob-step">
          <p className="eyebrow">2 de 2</p>
          <h1 className="display">Quanto por dia?</h1>
          <p className="muted">Uma fase rende cerca de 15 XP. Você pode mudar depois.</p>
          <div className="goal-options">
            {[
              { v: 10, t: 'Leve', d: 'Uma pausa curta' },
              { v: 20, t: 'Regular', d: 'Uma ou duas fases' },
              { v: 30, t: 'Firme', d: 'Duas fases' },
              { v: 50, t: 'Intenso', d: 'Três ou mais fases' },
            ].map((g) => (
              <button key={g.v} className={`goal-opt ${goal === g.v ? 'selected' : ''}`} aria-pressed={goal === g.v} onClick={() => setGoal(g.v)}>
                <strong>{g.v} XP</strong>
                <span>{g.t}</span>
                <span className="muted small">{g.d}</span>
              </button>
            ))}
          </div>
          <label className="setting">
            <span>
              <strong>Incluir inglês profissional</strong>
              <span className="muted small">Trilha extra com telefonemas e e-mails, viagem a trabalho, reuniões com clientes e inglês jurídico, além de fases bônus na trilha básica.</span>
            </span>
            <span className="switch">
              <input type="checkbox" role="switch" checked={work} onChange={(e) => setWork(e.target.checked)} />
              <span className="switch-ui" aria-hidden="true">
                <span className="switch-text">{work ? 'Sim' : 'Não'}</span>
              </span>
            </span>
          </label>
          <button className="btn coral block big" onClick={finish}>
            <Icon name="play" size={18} /> Começar a primeira fase
          </button>
        </div>
      )}
    </div>
  );
}
