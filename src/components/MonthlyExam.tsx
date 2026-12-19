import { useState } from 'react';
import { useStore } from '../store';
import { buildMonthlyExam, lastMonthly, monthlyStatus } from '../lib/exams';
import { ExamView } from './ExamView';
import { Icon } from './Icon';

/** Cartão da prova do mês. `onlyWhenAvailable` esconde o cartão enquanto a prova não está liberada. */
export function MonthlyExamCard({ onlyWhenAvailable = false }: { onlyWhenAvailable?: boolean }) {
  const { state } = useStore();
  const [open, setOpen] = useState(false);
  const st = monthlyStatus(state);
  const last = lastMonthly(state);
  if (onlyWhenAvailable && !st.available) return null;
  const month = new Date().toLocaleDateString('pt-BR', { month: 'long' });
  return (
    <>
      <section className={`card exam-card ${st.available ? 'is-ready' : ''}`}>
        <span className="exam-card-icon" aria-hidden="true">
          <Icon name="goal" size={24} />
        </span>
        <div className="exam-card-text">
          <strong>Prova do mês</strong>
          <span className="muted small">
            {st.available
              ? `Disponível agora. 30 questões de tudo o que você já estudou.${last ? ` Última nota: ${Math.round((last.score / last.total) * 100)}%.` : ''}`
              : st.needLessons > 0
                ? `Libera depois de mais ${st.needLessons} ${st.needLessons === 1 ? 'fase concluída' : 'fases concluídas'}.`
                : `Próxima em ${st.inDays} ${st.inDays === 1 ? 'dia' : 'dias'}. Última nota: ${last ? Math.round((last.score / last.total) * 100) : 0}%.`}
          </span>
        </div>
        {st.available && (
          <button className="btn primary exam-card-btn" onClick={() => setOpen(true)}>
            Fazer
          </button>
        )}
      </section>
      {open && <ExamView kind="monthly" title={`Prova do mês · ${month}`} build={() => buildMonthlyExam(state)} onClose={() => setOpen(false)} />}
    </>
  );
}
