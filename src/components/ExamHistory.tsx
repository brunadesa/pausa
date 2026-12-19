import { useStore } from '../store';
import { PASS } from '../lib/exams';

const fmt = (at: number) => new Date(at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });

/** Histórico das provas: gráfico das provas do mês e lista das últimas. */
export function ExamHistory() {
  const { state } = useStore();
  const hist = state.exams.history;
  const monthly = hist.filter((r) => r.kind === 'monthly').slice(-12);
  const passed = Object.values(state.exams.stages).filter((s) => s.best >= PASS).length;
  return (
    <section aria-labelledby="exams-title">
      <h2 className="section-title" id="exams-title">
        Provas
      </h2>
      {hist.length === 0 ? (
        <p className="notice subtle">Você ainda não fez provas. A prova de etapa libera quando você conclui uma etapa, e a prova do mês aparece na Trilha.</p>
      ) : (
        <div className="card exam-history">
          <p className="muted small">
            {passed} {passed === 1 ? 'etapa aprovada' : 'etapas aprovadas'} · {monthly.length} {monthly.length === 1 ? 'prova do mês' : 'provas do mês'}
          </p>
          {monthly.length > 0 && (
            <div className="exam-chart" role="img" aria-label={`Notas das provas do mês: ${monthly.map((r) => `${Math.round((r.score / r.total) * 100)}%`).join(', ')}`}>
              {monthly.map((r, i) => {
                const pct = Math.round((r.score / r.total) * 100);
                return (
                  <div key={i} className="exam-col">
                    <span className="exam-col-val">{pct}%</span>
                    <span className="exam-col-bar">
                      <span style={{ height: `${Math.max(pct, 4)}%` }} className={pct >= PASS ? 'is-pass' : ''} />
                    </span>
                    <span className="exam-col-lbl">{fmt(r.at)}</span>
                  </div>
                );
              })}
            </div>
          )}
          <ul className="exam-list">
            {[...hist]
              .reverse()
              .slice(0, 8)
              .map((r, i) => {
                const pct = Math.round((r.score / r.total) * 100);
                return (
                  <li key={i}>
                    <span>
                      <strong>{r.label}</strong>
                      <span className="muted small"> · {fmt(r.at)}</span>
                    </span>
                    <span className={`exam-pill ${pct >= PASS ? 'is-pass' : ''}`}>{pct}%</span>
                  </li>
                );
              })}
          </ul>
        </div>
      )}
    </section>
  );
}
