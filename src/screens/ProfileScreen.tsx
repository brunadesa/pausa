import { ExamHistory } from '../components/ExamHistory';
import { useEffect, useState } from 'react';
import { getCloudStatus, onCloudStatus, type CloudStatus } from '../lib/cloud';
import { useStore } from '../store';
import { ACHIEVEMENTS } from '../data/achievements';
import { defaultState, effectiveStreak, levelInfo, LEVELS } from '../lib/engine';
import { lastSpeakResult, preloadVoice, sfx, speak, speechSupported, voiceKind } from '../lib/audio';
import { micKind } from '../lib/speech';
import type { Prefs } from '../types';
import { Icon } from '../components/Icon';
import { Sheet } from '../components/Sheet';
import { Bar } from '../components/Bits';
import { exportCode, importCode } from '../lib/transfer';

function Toggle({ label, desc, checked, onChange }: { label: string; desc?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="setting">
      <span>
        <strong>{label}</strong>
        {desc && <span className="muted small">{desc}</span>}
      </span>
      <span className="switch">
        <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="switch-ui" aria-hidden="true">
          <span className="switch-text">{checked ? 'Sim' : 'Não'}</span>
        </span>
      </span>
    </label>
  );
}

/** Mostra o que funciona neste aparelho e permite testar voz e sons. */
function AudioCheck() {
  const [, setTick] = useState(0);
  const [voiceMsg, setVoiceMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    void preloadVoice().then(() => setTick((t) => t + 1));
    const t = setTimeout(() => setTick((n) => n + 1), 3000); // o ditado chega alguns segundos depois
    return () => clearTimeout(t);
  }, []);
  const vk = voiceKind();
  const mk = micKind();
  const testVoice = async () => {
    setBusy(true);
    setVoiceMsg('Tocando…');
    const ok = await speak('Hello! This is your English voice.');
    setBusy(false);
    const why = lastSpeakResult();
    setVoiceMsg(
      ok
        ? 'Se você ouviu a frase, a voz está funcionando. Se não ouviu, confira o volume do aparelho.'
        : why === 'off'
          ? 'A leitura em voz alta está desligada para este app. Ligue de novo no menu de permissões do Claude, no topo da página.'
          : why === 'gesture'
            ? 'Toque de novo em "Testar voz".'
            : 'A voz não saiu neste aparelho. As escutas vão aparecer como leitura.',
    );
  };
  return (
    <div className="audio-check" aria-live="polite">
      <h3 className="audio-check-title">Áudio e microfone neste aparelho</h3>
      <ul>
        <li>
          <strong>Voz das frases:</strong>{' '}
          {vk === 'claude' ? 'voz do Claude.' : vk === 'clips' ? 'gravações do app (funcionam no celular).' : vk === 'browser' ? 'voz do navegador.' : 'indisponível aqui (as escutas viram leitura).'}
        </li>
        <li>
          <strong>Microfone:</strong>{' '}
          {mk === 'claude'
            ? 'ditado do Claude.'
            : mk === 'browser'
              ? 'reconhecimento do navegador (dentro do claude.ai ele pode ser bloqueado).'
              : 'indisponível nesta tela. Nos exercícios de fala, você fala em voz alta e compara com o modelo, ou digita.'}
        </li>
      </ul>
      {mk !== 'claude' && (
        <p className="muted small">O microfone do Claude funciona no computador, no Chrome ou no Edge, e no aplicativo Claude para computador. No celular e no Safari ele ainda não está disponível.</p>
      )}
      <div className="audio-check-actions">
        <button type="button" className="btn ghost" onClick={testVoice} disabled={busy || !vk}>
          <Icon name="speaker" size={18} /> Testar voz
        </button>
        <button type="button" className="btn ghost" onClick={() => sfx.correct()}>
          Testar som de acerto
        </button>
      </div>
      {voiceMsg && <p className="muted small">{voiceMsg}</p>}
      <p className="muted small">No iPhone, se não ouvir nada, confira o volume. Em alguns aparelhos, a chave de modo silencioso desliga os sons de acerto e erro.</p>
    </div>
  );
}

function Segmented<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: { v: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset className="setting seg-field">
      <legend>
        <strong>{label}</strong>
      </legend>
      <div className="segmented">
        {options.map((o) => (
          <button key={String(o.v)} type="button" className={value === o.v ? 'on' : ''} aria-pressed={value === o.v} onClick={() => onChange(o.v)}>
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Copiar e colar o progresso entre a página no Claude e o app instalado. */
function Transfer() {
  const { state, update } = useStore();
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [pasting, setPasting] = useState(false);
  const [text, setText] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const copy = async () => {
    const c = exportCode(state);
    setCode(c);
    setCopied(false);
    try {
      await navigator.clipboard.writeText(c);
      setCopied(true);
    } catch {
      /* sem permissão: a pessoa copia da caixa */
    }
  };
  const apply = () => {
    const next = importCode(text);
    if (!next) {
      setMsg('Esse código não parece completo. Copie de novo no outro aparelho e cole aqui inteiro.');
      return;
    }
    update(() => ({ ...next, view: { name: 'profile' } }));
    setPasting(false);
    setText('');
    setMsg(`Progresso trazido: ${next.xp} XP.`);
  };
  return (
    <div className="audio-check transfer">
      <h3 className="audio-check-title">Levar o progresso para outro aparelho</h3>
      <p className="muted small">Copie o código aqui e cole em "Colar código" no outro lugar (por exemplo, no app instalado no celular). O progresso de lá é substituído pelo daqui.</p>
      <div className="audio-check-actions">
        <button type="button" className="btn ghost" onClick={copy}>
          Copiar código
        </button>
        <button type="button" className="btn ghost" onClick={() => { setPasting(true); setMsg(null); }}>
          Colar código
        </button>
      </div>
      {code && (
        <>
          <p className="muted small" role="status">{copied ? 'Código copiado. Agora cole no outro aparelho.' : 'Toque na caixa, selecione tudo e copie.'}</p>
          <textarea className="transfer-box" readOnly value={code} rows={3} onFocus={(e) => e.currentTarget.select()} aria-label="Código do progresso" />
        </>
      )}
      {msg && <p className="muted small" role="status">{msg}</p>}
      <Sheet open={pasting} onClose={() => setPasting(false)} title="Colar código do progresso">
        <p className="muted">O progresso deste aparelho será trocado pelo do código.</p>
        <textarea className="transfer-box" rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="Cole aqui o código que começa com PAUSA1:" aria-label="Código colado" />
        {msg && <p className="muted small" role="alert">{msg}</p>}
        <div className="stack">
          <button className="btn primary block" onClick={apply} disabled={!text.trim()}>
            Trazer progresso
          </button>
          <button className="btn ghost block" onClick={() => setPasting(false)}>
            Cancelar
          </button>
        </div>
      </Sheet>
    </div>
  );
}

export function ProfileScreen() {
  const { state, update } = useStore();
  const [confirmReset, setConfirmReset] = useState(false);
  const lvl = levelInfo(state.xp);
  const setPref = <K extends keyof Prefs>(k: K, v: Prefs[K]) => update((s) => ({ ...s, prefs: { ...s.prefs, [k]: v } }));
  const [cloud, setCloud] = useState<CloudStatus>(getCloudStatus());
  useEffect(() => {
    const off = onCloudStatus(setCloud);
    return () => {
      off();
    };
  }, []);
  const accuracy = state.stats.answered ? Math.round((state.stats.correct / state.stats.answered) * 100) : 0;

  return (
    <div className="screen profile">
      <header className="page-head">
        <h1 className="display">Seu progresso</h1>
      </header>

      <div className="card level-card">
        <div className="level-badge" aria-hidden="true">
          {lvl.level}
        </div>
        <div className="grow">
          <p>
            <strong>Nível {lvl.level}</strong> · {state.xp} XP no total
          </p>
          <Bar value={lvl.progress} label={`Progresso para o nível ${lvl.level + 1}`} tone="navy" />
          <p className="muted small">Faltam {lvl.toNext} XP para o nível {lvl.level + 1}</p>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat">
          <span className="stat-value">{effectiveStreak(state, Date.now())}</span>
          <span className="stat-label">dias seguidos</span>
        </div>
        <div className="stat">
          <span className="stat-value">{state.streak.best}</span>
          <span className="stat-label">melhor sequência</span>
        </div>
        <div className="stat">
          <span className="stat-value">{accuracy}%</span>
          <span className="stat-label">de acertos</span>
        </div>
      </div>

      <ExamHistory />

      <section>
        <h2 className="section-title">Conquistas</h2>
        <ul className="ach-grid">
          {ACHIEVEMENTS.map((a) => {
            const got = !!state.achievements[a.id];
            return (
              <li key={a.id} className={`ach ${got ? 'unlocked' : 'locked'}`}>
                <span className="ach-icon">
                  <Icon name={got ? a.icon : 'lock'} />
                </span>
                <span>
                  <strong>{a.title}</strong>
                  <span className="muted small">{a.description}</span>
                  <span className="ach-state">{got ? 'Conquistada' : 'A conquistar'}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="settings">
        <h2 className="section-title">Ajustes</h2>
        <Segmented
          label="Meta diária"
          value={state.prefs.dailyGoal}
          options={[10, 20, 30, 50].map((v) => ({ v, label: `${v} XP` }))}
          onChange={(v) => setPref('dailyGoal', v)}
        />
        <Segmented
          label="Nível de partida"
          value={state.startLevel}
          options={LEVELS.map((v) => ({ v, label: v }))}
          onChange={(v) => update((s) => ({ ...s, startLevel: v }))}
        />
        <Toggle label="Inglês profissional" desc="Mostra a trilha profissional (telefonemas, viagens, reuniões e inglês jurídico) e as fases bônus de trabalho." checked={state.prefs.workTheme} onChange={(v) => setPref('workTheme', v)} />
        <Toggle
          label="Exercícios de escuta com áudio"
          desc={speechSupported() ? 'Desligado, as escutas viram leitura.' : 'Seu navegador não tem voz disponível: as escutas aparecem como leitura.'}
          checked={state.prefs.audioExercises}
          onChange={(v) => setPref('audioExercises', v)}
        />
        <Toggle
          label="Exercícios de fala com microfone"
          desc="Desligado, os exercícios de fala viram escrita. O app recebe só o texto reconhecido, nunca o áudio."
          checked={state.prefs.speaking}
          onChange={(v) => setPref('speaking', v)}
        />
        <Toggle label="Sons de feedback" checked={state.prefs.sound} onChange={(v) => setPref('sound', v)} />
        <AudioCheck />
        <Segmented
          label="Animações"
          value={state.prefs.motion}
          options={[
            { v: 'system', label: 'Do aparelho' },
            { v: 'reduce', label: 'Reduzidas' },
            { v: 'full', label: 'Completas' },
          ]}
          onChange={(v) => setPref('motion', v)}
        />
        <Transfer />
        <button className="btn ghost danger block" onClick={() => setConfirmReset(true)}>
          Apagar meu progresso
        </button>
        <p className="muted small center-text" role="status">
          {cloud === 'synced' || cloud === 'saving'
            ? 'Progresso salvo na sua conta Claude: continua de onde parou em qualquer aparelho.'
            : cloud === 'error'
              ? 'Não consegui salvar na sua conta agora. Neste aparelho está salvo; tento de novo na próxima resposta.'
              : 'Progresso salvo neste aparelho e navegador.'}
        </p>
      </section>

      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title="Apagar todo o progresso?">
        <p className="muted">XP, fases, erros e conquistas serão apagados. Não dá para desfazer.</p>
        <div className="stack">
          <button className="btn primary block" onClick={() => setConfirmReset(false)}>
            Manter meu progresso
          </button>
          <button className="btn ghost danger block" onClick={() => update(() => defaultState())}>
            Apagar e recomeçar
          </button>
        </div>
      </Sheet>
    </div>
  );
}
