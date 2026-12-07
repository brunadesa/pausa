import { useEffect, useMemo, useRef, useState } from 'react';
import type { Exercise, Pending } from '../types';
import { TYPE_LABEL } from '../lib/content';
import { matchAnswer } from '../lib/answer';
import { shuffle } from '../lib/rng';
import { lastSpeakResult, prepareSpeech, speak, speechSupported, stopSpeaking } from '../lib/audio';
import type { Response } from '../lib/engine';
import { Icon } from './Icon';
import { SpeakView } from './SpeakView';

interface Props {
  exercise: Exercise;
  seed: string;
  englishLevel: 0 | 1 | 2;
  pending: Pending | null;
  audioEnabled: boolean;
  speakingEnabled?: boolean;
  /** Registra a resposta de seleção atual para o botão "Verificar". */
  onReady: (submit: (() => Response) | null) => void;
  onSubmitNow: () => void;
}

export function Instruction({ exercise, englishLevel }: { exercise: Exercise; englishLevel: 0 | 1 | 2 }) {
  const en = TYPE_LABEL[exercise.type].en;
  if (englishLevel === 2)
    return (
      <div className="instruction">
        <h2 lang="en">{en}</h2>
        <p className="instruction-sub">{exercise.instruction}</p>
      </div>
    );
  return (
    <div className="instruction">
      <h2>{exercise.instruction}</h2>
      {englishLevel === 1 && (
        <p className="instruction-sub" lang="en">
          {en}
        </p>
      )}
    </div>
  );
}

function SpeakButton({ text, label = 'Ouvir' }: { text: string; label?: string }) {
  if (!speechSupported()) return null;
  return (
    <button type="button" className="icon-btn speak" onClick={() => speak(text)} aria-label={`${label}: ${text}`}>
      <Icon name="speaker" size={20} />
    </button>
  );
}

export function ExerciseView({ exercise, seed, englishLevel, pending, audioEnabled, speakingEnabled = true, onReady, onSubmitNow }: Props) {
  const ex = exercise;
  const locked = !!pending;

  // ---------- opções (choice/fill/dialogue/listen)
  const order = useMemo(() => ('options' in ex ? shuffle(ex.options.map((_, i) => i), seed) : []), [ex, seed]);
  const [sel, setSel] = useState<number | null>(null);

  // ---------- build
  const bank = useMemo(() => {
    if (ex.type !== 'build') return [];
    const words = [...ex.tiles, ...(ex.distractors ?? [])].map((w, i) => ({ w, i }));
    return shuffle(words, seed);
  }, [ex, seed]);
  const [built, setBuilt] = useState<number[]>([]);

  // ---------- write
  const [text, setText] = useState('');

  // ---------- listen
  const canAudio = audioEnabled && speechSupported();
  const [readMode, setReadMode] = useState(!canAudio);
  const [audioNote, setAudioNote] = useState<string | null>(null);
  const [played, setPlayed] = useState(false);
  const autoplayed = useRef(false);

  const play = async (rate?: number, auto = false) => {
    if (ex.type !== 'listen') return;
    if (!auto) setPlayed(true);
    const ok = await speak(ex.audio, rate);
    if (ok) {
      if (auto) setPlayed(true);
      setAudioNote(null);
      return;
    }
    // Reprodução automática pode ser bloqueada: nesse caso, só espera o toque.
    if (auto) return;
    const why = lastSpeakResult();
    if (why === 'gesture') setAudioNote('Toque de novo no botão para ouvir.');
    else if (why === 'off') {
      setAudioNote('A leitura em voz alta está desligada para este app (menu de permissões do Claude, no topo da página). Leia a fala abaixo para concluir.');
      setReadMode(true);
    } else {
      setAudioNote('O áudio não saiu neste aparelho. Confira o volume e o modo silencioso, ou leia a fala abaixo para concluir.');
      setReadMode(true);
    }
  };

  // Baixa as gravações desta tela antes do toque.
  useEffect(() => {
    if (ex.type === 'listen') prepareSpeech([ex.audio]);
    else if (ex.type === 'speak') prepareSpeech([ex.text]);
    else if (ex.type === 'choice') prepareSpeech([ex.context, ex.prompt]);
    else if (ex.type === 'dialogue') prepareSpeech(ex.lines.filter((l) => l.who !== 'Você').map((l) => l.text));
  }, [ex]);

  useEffect(() => {
    if (ex.type === 'listen' && !readMode && !locked && !autoplayed.current) {
      autoplayed.current = true;
      void play(undefined, true);
    }
    return () => stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex.id]);

  // ---------- registra a função de checagem
  useEffect(() => {
    if (locked) return onReady(null);
    if ('options' in ex) {
      if (sel === null) return onReady(null);
      const choice = sel;
      return onReady(() => ({
        correct: choice === ex.answer,
        given: ex.options[choice],
        usedAudio: ex.type === 'listen' ? !readMode && played : undefined,
      }));
    }
    if (ex.type === 'build') {
      if (built.length === 0) return onReady(null);
      const sentence = built.map((i) => bank.find((b) => b.i === i)!.w).join(' ');
      return onReady(() => {
        const matched = matchAnswer(sentence, [ex.tiles.join(' '), ...(ex.accept ?? [])]);
        return { correct: !!matched, given: sentence, matched: matched ?? undefined };
      });
    }
    if (ex.type === 'write') {
      if (!text.trim()) return onReady(null);
      const value = text;
      return onReady(() => {
        const matched = matchAnswer(value, [ex.model, ...(ex.accept ?? [])]);
        return { correct: !!matched, given: value.trim(), matched: matched ?? undefined };
      });
    }
  }, [ex, sel, built, text, locked, readMode, played, bank, onReady]);

  const optionState = (orig: number) => {
    if (!pending || !('options' in ex)) return sel === orig ? 'selected' : '';
    if (orig === ex.answer) return 'correct';
    if (ex.options[orig] === pending.given && !pending.correct) return 'wrong';
    return 'dim';
  };

  const renderOptions = (isEnglish: boolean) =>
    'options' in ex && (
      <div className="options" role="radiogroup" aria-label="Opções">
        {order.map((orig, k) => {
          const st = optionState(orig);
          return (
            <button
              key={orig}
              type="button"
              role="radio"
              aria-checked={sel === orig}
              className={`option ${st}`}
              disabled={locked}
              onClick={() => setSel(orig)}
              lang={isEnglish ? 'en' : undefined}
            >
              <span className="option-key" aria-hidden="true">
                {st === 'correct' ? <Icon name="check" size={16} /> : st === 'wrong' ? <Icon name="x" size={16} /> : k + 1}
              </span>
              <span className="option-text">{ex.options[orig]}</span>
              {st === 'correct' && <span className="sr-only"> (resposta correta)</span>}
              {st === 'wrong' && <span className="sr-only"> (sua resposta, incorreta)</span>}
            </button>
          );
        })}
      </div>
    );

  if (ex.type === 'speak')
    return (
      <div className="exercise exercise--speak">
        <Instruction exercise={ex} englishLevel={englishLevel} />
        <SpeakView
          key={ex.id}
          ex={ex}
          readAloud={englishLevel === 0}
          speakingEnabled={speakingEnabled}
          pending={pending}
          onReady={onReady}
          onSubmitNow={onSubmitNow}
        />
      </div>
    );

  return (
    <div className={`exercise exercise--${ex.type}`}>
      <Instruction exercise={ex} englishLevel={englishLevel} />

      {ex.type === 'choice' && (
        <>
          {ex.context && (
            <figure className="context-card" lang="en">
              <blockquote>{ex.context}</blockquote>
              <SpeakButton text={ex.context} />
            </figure>
          )}
          {ex.prompt && (
            <div className="prompt" lang="en">
              <p>{ex.prompt}</p>
              <SpeakButton text={ex.prompt} />
            </div>
          )}
          {ex.question && (
            <p className="question" lang="en">
              {ex.question}
            </p>
          )}
          {renderOptions(!/[ãçéêóõíúâ]/i.test(ex.options.join('')))}
        </>
      )}

      {ex.type === 'fill' && (
        <>
          <div className="prompt" lang="en">
            <p>
              {ex.sentence.split('___').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className={`blank ${sel !== null || pending ? 'filled' : ''}`}>
                      {pending ? ex.options[ex.answer] : sel !== null ? ex.options[sel] : '     '}
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
          {ex.translation && <p className="translation">{ex.translation}</p>}
          {renderOptions(true)}
        </>
      )}

      {ex.type === 'dialogue' && (
        <>
          <p className="scene">
            <Icon name="chat" size={16} /> {ex.scene}
          </p>
          <div className="chat" lang="en">
            {ex.lines.map((l, i) => (
              <div key={i} className={`bubble ${l.who === 'Você' ? 'me' : 'them'}`}>
                <span className="who">{l.who === 'Você' ? 'Você' : l.who}</span>
                <span>{l.text}</span>
                {l.who !== 'Você' && <SpeakButton text={l.text} />}
              </div>
            ))}
            <div className={`bubble me ${sel === null ? 'ghost' : ''}`} aria-hidden="true">
              <span className="who">Você</span>
              <span>{sel !== null ? ex.options[sel] : '…'}</span>
            </div>
          </div>
          {renderOptions(true)}
        </>
      )}

      {ex.type === 'listen' && (
        <>
          {!readMode ? (
            <div className="listen-box">
              <button type="button" className="play-btn" onClick={() => play()} aria-label="Ouvir o áudio">
                <Icon name="speaker" size={34} />
              </button>
              <button type="button" className="btn-chip" onClick={() => play(0.7)}>
                <Icon name="turtle" size={18} /> Mais devagar
              </button>
              <button type="button" className="link-btn" onClick={() => setReadMode(true)}>
                Não posso ouvir agora
              </button>
            </div>
          ) : (
            <figure className="context-card read-card" lang="en">
              <figcaption>
                {audioNote ?? (canAudio ? 'Modo leitura: leia a fala.' : 'Sem áudio por aqui. Leia a fala:')}
              </figcaption>
              <blockquote>“{ex.audio}”</blockquote>
              {canAudio && (
                <button type="button" className="link-btn" onClick={() => { setReadMode(false); setAudioNote(null); }}>
                  Voltar a ouvir
                </button>
              )}
            </figure>
          )}
          {pending && !readMode && (
            <p className="transcript" lang="en">
              Transcrição: “{ex.audio}”
            </p>
          )}
          <p className="question" lang={/[ãçéêóõíúâ]|Qual|Onde|Quanto|O que|De qual/.test(ex.question) ? 'pt-BR' : 'en'}>
            {ex.question}
          </p>
          {renderOptions(!/[ãçéêóõíúâ]/i.test(ex.options.join('')) && !/^\d/.test(ex.options[0]))}
        </>
      )}

      {ex.type === 'build' && (
        <>
          <p className="source">{ex.source}</p>
          <div className={`build-line ${pending ? (pending.correct ? 'ok' : 'bad') : ''}`} aria-label="Sua frase" lang="en">
            {built.length === 0 && !pending && <span className="build-placeholder">Toque nas palavras abaixo</span>}
            {(pending && built.length === 0 ? pending.given.split(' ') : built.map((i) => bank.find((b) => b.i === i)!.w)).map((w, k) => (
              <button
                key={k}
                type="button"
                className="tile in-line"
                disabled={locked}
                onClick={() => setBuilt(built.filter((_, j) => j !== k))}
                aria-label={`Remover ${w}`}
              >
                {w}
              </button>
            ))}
          </div>
          <div className="bank" lang="en">
            {bank.map(({ w, i }) => {
              const used = built.includes(i) || (pending && built.length === 0);
              return (
                <button
                  key={i}
                  type="button"
                  className={`tile ${used ? 'used' : ''}`}
                  disabled={locked || !!used}
                  onClick={() => setBuilt([...built, i])}
                  aria-label={used ? `${w} (usada)` : w}
                >
                  {w}
                </button>
              );
            })}
          </div>
        </>
      )}

      {ex.type === 'write' && (
        <>
          <p className="source">{ex.source}</p>
          <textarea
            className={`write-input ${pending ? (pending.correct ? 'ok' : 'bad') : ''}`}
            value={pending && !text ? pending.given : text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (text.trim()) onSubmitNow();
              }
            }}
            readOnly={locked}
            rows={2}
            lang="en"
            placeholder="Digite em inglês"
            aria-label="Sua resposta em inglês"
            autoCapitalize="sentences"
            autoCorrect="off"
            spellCheck={false}
          />
          {ex.hint && <p className="hint">Dica: {ex.hint}</p>}
        </>
      )}
    </div>
  );
}
