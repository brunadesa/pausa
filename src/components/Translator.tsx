import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { speak, speechSupported, voiceKind } from '../lib/audio';
import { lookup, type DictEntry } from '../lib/dictionary';
import { clearHistory, guessDir, lessonExamples, loadHistory, pushHistory, translate, type Dir, type Example, type HistoryItem, type Translation } from '../lib/translate';

const LABEL: Record<Dir, [string, string]> = { 'en-pt': ['Inglês', 'Português'], 'pt-en': ['Português', 'Inglês'] };

function SpeakBtn({ text, label }: { text: string; label: string }) {
  if (!speechSupported() && !voiceKind()) return null;
  return (
    <button type="button" className="icon-btn tr-speak" onClick={() => void speak(text)} aria-label={label}>
      <Icon name="speaker" size={20} />
    </button>
  );
}

export function Translator({ compact = false }: { compact?: boolean }) {
  const [q, setQ] = useState('');
  const [dir, setDir] = useState<Dir>('en-pt');
  const [auto, setAuto] = useState(true);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<Translation | null>(null);
  const [asked, setAsked] = useState<{ q: string; dir: Dir } | null>(null);
  const [failed, setFailed] = useState(false);
  const [dict, setDict] = useState<DictEntry | null>(null);
  const [examples, setExamples] = useState<Example[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const run = useRef(0);

  useEffect(() => {
    if (auto && q.trim()) setDir((d) => guessDir(q, d));
  }, [q, auto]);

  const go = async (text = q, d = dir) => {
    const query = text.trim();
    if (!query || busy) return;
    const id = ++run.current;
    setBusy(true);
    setFailed(false);
    setRes(null);
    setAsked({ q: query, dir: d });
    setDict(null);
    setExamples(lessonExamples(query, d));
    const dictP = lookup(query, d).catch(() => null);
    void dictP.then((x) => id === run.current && setDict(x));
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const [r, de] = await Promise.all([offline ? Promise.resolve(null) : translate(query, d), dictP]);
    if (id !== run.current) return;
    setBusy(false);
    if (r) {
      setRes(r);
      setHistory(pushHistory({ q: query, dir: d, text: r.text }));
    } else if (de) {
      const first = de.lesson ?? (d === 'en-pt' ? de.senses[0]?.text : de.senses[0]?.en) ?? '';
      if (first) setHistory(pushHistory({ q: query, dir: d, text: first.split(/[,;]/)[0] }));
      setFailed(true);
    } else setFailed(true);
  };

  const swap = () => {
    setAuto(false);
    const nd: Dir = dir === 'en-pt' ? 'pt-en' : 'en-pt';
    setDir(nd);
    if (res) {
      setQ(res.text);
      void go(res.text, nd);
    }
  };

  const [from, to] = LABEL[dir];
  const enText = asked && res ? (asked.dir === 'en-pt' ? asked.q : res.text) : '';

  return (
    <div className={`translator ${compact ? 'compact' : ''}`}>
      <div className="tr-langs">
        <span className="tr-lang">{from}</span>
        <button type="button" className="icon-btn tr-swap" onClick={swap} aria-label={`Inverter: traduzir de ${to} para ${from}`}>
          <Icon name="turn" size={20} />
        </button>
        <span className="tr-lang">{to}</span>
      </div>

      <form
        className="tr-form"
        onSubmit={(e) => {
          e.preventDefault();
          inputRef.current?.blur();
          void go();
        }}
      >
        <label className="sr-only" htmlFor="tr-input">
          Texto em {from.toLowerCase()}
        </label>
        <textarea
          id="tr-input"
          ref={inputRef}
          className="tr-input"
          rows={compact ? 2 : 3}
          maxLength={300}
          placeholder={dir === 'en-pt' ? 'Digite uma palavra ou frase em inglês' : 'Digite uma palavra ou frase em português'}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void go();
            }
          }}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
        <div className="tr-actions">
          {q && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setQ('');
                setRes(null);
                setFailed(false);
                setAsked(null);
                setExamples([]);
                setDict(null);
                setAuto(true);
                inputRef.current?.focus();
              }}
            >
              Limpar
            </button>
          )}
          <button type="submit" className="btn primary" disabled={!q.trim() || busy}>
            {busy ? 'Traduzindo…' : 'Traduzir'}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {res && asked && (
          <div className="tr-result">
            <div className="tr-result-row">
              <p className="tr-main" lang={asked.dir === 'en-pt' ? 'pt-BR' : 'en'}>
                {res.text}
              </p>
              {enText && <SpeakBtn text={enText} label="Ouvir em inglês" />}
            </div>
            {res.alts.length > 0 && (
              <p className="tr-alts">
                <span className="muted">Também: </span>
                {res.alts.join(' · ')}
              </p>
            )}
            {res.note && <p className="tr-note">{res.note}</p>}
          </div>
        )}
        {failed && asked && !dict && (
          <div className="tr-result tr-fail">
            <p>Não consegui traduzir agora. Confira a internet e tente de novo.</p>
            {examples.length > 0 && <p className="muted">Enquanto isso, veja como a palavra aparece nas lições:</p>}
          </div>
        )}
        {failed && asked && dict && <p className="tr-offline muted">Sem internet: resultado do dicionário do app. Frases inteiras precisam de conexão.</p>}
      </div>

      {asked && dict && (res || failed || !busy) && (dict.lesson || dict.senses.length > 0) && (
        <section className={`tr-dict ${failed ? 'main' : ''}`}>
          <h3 className="tr-h">Dicionário</h3>
          <div className="tr-dict-card">
            {asked.dir === 'en-pt' && (
              <div className="tr-result-row">
                <p className="tr-head" lang="en">
                  {dict.head}
                </p>
                <SpeakBtn text={dict.head} label={`Ouvir ${dict.head}`} />
              </div>
            )}
            {dict.note && <p className="tr-dict-note muted">{dict.note}</p>}
            {dict.lesson && (
              <p className="tr-dict-lesson">
                <span className="tr-pos">nas lições</span> {dict.lesson}
              </p>
            )}
            <ol className="tr-senses">
              {dict.senses.map((s, i) =>
                s.en ? (
                  <li key={i} className="tr-sense-en">
                    <span className="tr-en-word" lang="en">
                      {s.en}
                    </span>
                    {s.text && <span className="muted"> {s.text}</span>}
                    <SpeakBtn text={s.en} label={`Ouvir ${s.en}`} />
                  </li>
                ) : (
                  <li key={i}>
                    {s.pos && <span className="tr-pos">{s.pos}</span>} {s.text}
                  </li>
                ),
              )}
            </ol>
          </div>
        </section>
      )}

      {asked && examples.length > 0 && (res || failed) && (
        <section className="tr-examples">
          <h3 className="tr-h">Nas suas lições</h3>
          <ul>
            {examples.map((ex) => (
              <li key={ex.en}>
                <span className="tr-ex-en" lang="en">
                  {ex.en}
                </span>
                <span className="tr-ex-pt">{ex.pt}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!asked && history.length > 0 && (
        <section className="tr-history">
          <div className="tr-history-head">
            <h3 className="tr-h">Pesquisas recentes</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                clearHistory();
                setHistory([]);
              }}
            >
              Apagar
            </button>
          </div>
          <ul>
            {history.slice(0, compact ? 4 : 12).map((h) => (
              <li key={h.dir + h.q}>
                <button
                  type="button"
                  className="tr-hist-item"
                  onClick={() => {
                    setAuto(false);
                    setDir(h.dir);
                    setQ(h.q);
                    void go(h.q, h.dir);
                  }}
                >
                  <span>{h.q}</span>
                  <span className="muted">{h.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
