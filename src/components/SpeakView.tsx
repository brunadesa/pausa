import { useEffect, useRef, useState } from 'react';
import type { Pending, SpeakExercise } from '../types';
import type { Response } from '../lib/engine';
import { checkSpeech } from '../lib/answer';
import { micKind, startListening, type ListenSession } from '../lib/speech';
import { speak, speechSupported, stopSpeaking } from '../lib/audio';
import { Icon } from './Icon';

type Mode = 'mic' | 'self' | 'type';
const SELF_OK = 'Autoavaliação: falei parecido';
const SELF_BAD = 'Autoavaliação: preciso treinar';

interface Props {
  ex: SpeakExercise;
  /** A1: lê a frase em inglês. A2/B1: vê o português e diz em inglês. */
  readAloud: boolean;
  speakingEnabled: boolean;
  pending: Pending | null;
  onReady: (submit: (() => Response) | null) => void;
  onSubmitNow: () => void;
}

export function SpeakView({ ex, readAloud, speakingEnabled, pending, onReady, onSubmitNow }: Props) {
  const locked = !!pending;
  const [mode, setMode] = useState<Mode>(() => (!speakingEnabled ? 'type' : micKind() ? 'mic' : 'self'));
  const [heard, setHeard] = useState('');
  const [partial, setPartial] = useState('');
  const [listening, setListening] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [reveal, setReveal] = useState(readAloud);
  const [self, setSelf] = useState<boolean | null>(null);
  const [text, setText] = useState('');
  const sess = useRef<ListenSession | null>(null);
  const tts = speechSupported();

  useEffect(
    () => () => {
      sess.current?.stop();
      stopSpeaking();
    },
    [],
  );

  const toggleMic = () => {
    if (listening) {
      sess.current?.stop();
      return;
    }
    stopSpeaking();
    setNote(null);
    setHeard('');
    setPartial('');
    sess.current = startListening({
      onText: (fin, part) => {
        setHeard(fin);
        setPartial(part);
      },
      onListening: setListening,
      onError: (kind, msg) => {
        setListening(false);
        if (kind === 'blocked') {
          setMode('self');
          setNote(`${msg} Fale a frase em voz alta e compare com o modelo.`);
        } else setNote(msg);
      },
    });
  };

  // Registra a checagem para o botão "Verificar".
  useEffect(() => {
    if (locked) return onReady(null);
    if (mode === 'mic') {
      if (!heard || listening) return onReady(null);
      const given = heard;
      return onReady(() => ({ correct: checkSpeech(given, ex.text, ex.accept).ok, given, usedMic: true }));
    }
    if (mode === 'self') {
      if (self === null) return onReady(null);
      const ok = self;
      return onReady(() => ({ correct: ok, given: ok ? SELF_OK : SELF_BAD }));
    }
    if (!text.trim()) return onReady(null);
    const value = text.trim();
    return onReady(() => ({ correct: checkSpeech(value, ex.text, ex.accept).ok, given: value }));
  }, [mode, heard, listening, self, text, locked, ex, onReady]);

  const modelCard = (
    <figure className="context-card speak-model" lang="en">
      <blockquote>{ex.text}</blockquote>
      {tts && (
        <button type="button" className="icon-btn speak" onClick={() => speak(ex.text)} aria-label={`Ouvir o modelo: ${ex.text}`}>
          <Icon name="speaker" size={20} />
        </button>
      )}
    </figure>
  );

  // ---------- depois de responder: mostra o que foi entendido
  if (pending) {
    const selfEval = pending.given.startsWith('Autoavaliação');
    const chk = selfEval ? null : checkSpeech(pending.given, ex.text, ex.accept);
    return (
      <div className="speak-ex">
        {!readAloud && ex.source && <p className="source">{ex.source}</p>}
        {modelCard}
        {chk && (
          <div className="heard-box done">
            <p className="heard-label">Entendi:</p>
            <p className="heard-text" lang="en">
              “{pending.given}”
            </p>
            <p className="speech-words" lang="en" aria-label="Palavras da frase-modelo">
              {chk.words.map((w, i) => (
                <span key={i} className={w.hit ? 'hit' : 'miss'}>
                  {w.w}
                  {!w.hit && <span className="sr-only"> (não reconhecida)</span>}{' '}
                </span>
              ))}
            </p>
            {chk.words.some((w) => !w.hit) && <p className="muted small">Em coral, as palavras que não reconheci. Ouça o modelo e repita.</p>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="speak-ex">
      {readAloud ? (
        <>
          {modelCard}
          {ex.source && <p className="translation">{ex.source}</p>}
        </>
      ) : (
        <>
          <p className="source">{ex.source}</p>
          {reveal ? (
            modelCard
          ) : (
            <button type="button" className="link-btn" onClick={() => setReveal(true)}>
              Ver a frase em inglês (dica)
            </button>
          )}
        </>
      )}

      {mode === 'mic' && (
        <div className="mic-box">
          <button
            type="button"
            className={`mic-btn ${listening ? 'on' : ''}`}
            onClick={toggleMic}
            aria-pressed={listening}
            aria-label={listening ? 'Parar de ouvir' : 'Falar a frase'}
          >
            <Icon name="mic" size={34} />
          </button>
          <p className="mic-hint" aria-live="polite">
            {listening ? 'Ouvindo… toque para terminar' : heard ? 'Pronto. Toque em Verificar ou fale de novo.' : 'Toque no microfone e fale'}
          </p>
          {(heard || partial) && (
            <div className="heard-box">
              <p className="heard-label">Entendi:</p>
              <p className="heard-text" lang="en">
                {heard}
                {partial && <span className="partial"> {partial}</span>}
              </p>
            </div>
          )}
          <button type="button" className="link-btn" onClick={() => { sess.current?.stop(); setMode('type'); }}>
            Não posso falar agora
          </button>
        </div>
      )}

      {mode === 'self' && (
        <div className="self-box">
          <p className="notice subtle">{note ?? 'Sem microfone por aqui. Fale a frase em voz alta e compare com o modelo.'}</p>
          {!reveal ? (
            <button type="button" className="btn ghost block" onClick={() => setReveal(true)}>
              Já falei: mostrar a frase
            </button>
          ) : (
            <div className="options" role="radiogroup" aria-label="Como foi?">
              {[
                { v: true, t: 'Falei parecido com o modelo' },
                { v: false, t: 'Preciso treinar esta' },
              ].map((o, k) => (
                <button key={k} type="button" role="radio" aria-checked={self === o.v} className={`option ${self === o.v ? 'selected' : ''}`} onClick={() => setSelf(o.v)}>
                  <span className="option-key" aria-hidden="true">
                    {k + 1}
                  </span>
                  <span className="option-text">{o.t}</span>
                </button>
              ))}
            </div>
          )}
          <button type="button" className="link-btn" onClick={() => setMode('type')}>
            Prefiro digitar
          </button>
        </div>
      )}

      {mode === 'type' && (
        <>
          <textarea
            className="write-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (text.trim()) onSubmitNow();
              }
            }}
            rows={2}
            lang="en"
            placeholder="Digite a frase em inglês"
            aria-label="Sua resposta em inglês"
            autoCapitalize="sentences"
            autoCorrect="off"
            spellCheck={false}
          />
          {speakingEnabled && micKind() && (
            <button type="button" className="link-btn" onClick={() => setMode('mic')}>
              Voltar a falar
            </button>
          )}
        </>
      )}
      {note && mode === 'mic' && <p className="hint">{note}</p>}
    </div>
  );
}
