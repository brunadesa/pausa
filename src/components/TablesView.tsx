import { useMemo, useState } from 'react';
import { Icon } from './Icon';
import { speak, speechSupported, voiceKind } from '../lib/audio';
import { TABLES, TABLE_BY_ID, rowSpeech, type RefTable } from '../data/tables';

const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function count(t: RefTable) {
  return t.rows.filter((r) => Array.isArray(r)).length;
}

function TableDetail({ table, onBack }: { table: RefTable; onBack: () => void }) {
  const [q, setQ] = useState('');
  const [test, setTest] = useState(false);
  const [shown, setShown] = useState<Set<string>>(new Set());
  const [tipsOpen, setTipsOpen] = useState(true);
  const canSpeak = speechSupported() || !!voiceKind();
  const total = count(table);

  const rows = useMemo(() => {
    const term = plain(q.trim());
    if (!term) return table.rows;
    const hits = table.rows.filter((r) => Array.isArray(r) && r.some((c) => plain(c).includes(term)));
    return hits;
  }, [q, table]);

  const toggleTest = () => {
    setTest((t) => !t);
    setShown(new Set());
  };
  const reveal = (key: string) => setShown((s) => new Set(s).add(key));

  return (
    <div className="ref-detail">
      <div className="ref-top">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Voltar para as tabelas">
          <Icon name="back" />
        </button>
        <div>
          <h2 className="ref-title">{table.title}</h2>
          <p className="muted small">{table.subtitle}</p>
        </div>
      </div>

      <section className={`ref-tips ${tipsOpen ? 'open' : ''}`}>
        <button type="button" className="ref-tips-head" onClick={() => setTipsOpen((o) => !o)} aria-expanded={tipsOpen}>
          <Icon name="sparkle" size={18} /> Como usar
          <span className="ref-caret" aria-hidden="true">{tipsOpen ? '−' : '+'}</span>
        </button>
        {tipsOpen && (
          <ul>
            {table.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </section>

      <div className="ref-tools">
        {total > 12 && (
          <input
            className="ref-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar nesta tabela"
            aria-label="Buscar nesta tabela"
          />
        )}
        <button type="button" className={`btn-chip ref-test ${test ? 'on' : ''}`} onClick={toggleTest} aria-pressed={test}>
          <Icon name="brain" size={18} /> {test ? 'Mostrar tudo' : 'Modo teste'}
        </button>
      </div>
      {test && <p className="muted small">Algumas colunas estão escondidas. Tente lembrar e toque para conferir.</p>}

      <div className="ref-scroll" role="region" aria-label={table.title} tabIndex={0}>
        <table className="ref-table">
          <thead>
            <tr>
              {table.cols.map((c, i) => (
                <th key={i} scope="col">{c}</th>
              ))}
              {canSpeak && <th scope="col"><span className="sr-only">Ouvir</span></th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => {
              if (!Array.isArray(r))
                return (
                  <tr key={`s${ri}`} className="ref-section">
                    <th colSpan={table.cols.length + (canSpeak ? 1 : 0)} scope="colgroup">
                      {r.section}
                      {r.note && <span className="ref-note"> · {r.note}</span>}
                    </th>
                  </tr>
                );
              const say = rowSpeech(table, r);
              return (
                <tr key={ri}>
                  {r.map((c, ci) => {
                    const key = `${ri}:${ci}`;
                    const hidden = test && table.hide.includes(ci) && !shown.has(key);
                    const isEn = table.en.includes(ci) || (table.id === 'tobe' && ci === 0);
                    return (
                      <td key={ci} lang={isEn ? 'en' : undefined} className={`${ci === 0 ? 'ref-first' : ''} ${isEn ? 'ref-en' : ''}`}>
                        {hidden ? (
                          <button type="button" className="ref-hidden" onClick={() => reveal(key)} aria-label={`Mostrar ${table.cols[ci]}`}>
                            ?
                          </button>
                        ) : (
                          c
                        )}
                      </td>
                    );
                  })}
                  {canSpeak && (
                    <td className="ref-say">
                      {say && (
                        <button type="button" className="icon-btn" onClick={() => void speak(say, 0.85)} aria-label={`Ouvir: ${say}`}>
                          <Icon name="speaker" size={18} />
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && <p className="muted center-text ref-empty">Nada encontrado para “{q}”.</p>}
      </div>
    </div>
  );
}

const KEY = 'pausa:ref-table';

export function TablesView() {
  const [open, setOpen] = useState<string | null>(() => {
    try {
      const v = sessionStorage.getItem(KEY);
      return v && TABLE_BY_ID[v] ? v : null;
    } catch {
      return null;
    }
  });
  const choose = (id: string | null) => {
    setOpen(id);
    try {
      if (id) sessionStorage.setItem(KEY, id);
      else sessionStorage.removeItem(KEY);
    } catch {
      /* sem armazenamento */
    }
    window.scrollTo(0, 0);
  };

  if (open && TABLE_BY_ID[open]) return <TableDetail table={TABLE_BY_ID[open]} onBack={() => choose(null)} />;

  const groups = [...new Set(TABLES.map((t) => t.group))];
  return (
    <div className="ref-list">
      <p className="muted">Para consultar sempre que bater a dúvida. Cada tabela tem dicas, áudio e um modo teste para memorizar.</p>
      {groups.map((g) => (
        <section key={g} className="ref-group">
          <h2 className="ref-group-title">{g}</h2>
          <ul>
            {TABLES.filter((t) => t.group === g).map((t) => (
              <li key={t.id}>
                <button type="button" className="ref-card" onClick={() => choose(t.id)}>
                  <span className="ref-card-text">
                    <strong>{t.title}</strong>
                    <span className="muted small">{t.subtitle}</span>
                  </span>
                  <span className="ref-count">{count(t)}</span>
                  <Icon name="arrow" size={18} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
