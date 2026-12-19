import { Fragment, useMemo, useState } from 'react';
import { useStore } from '../store';
import { ALL_UNITS, getLesson, isPro } from '../lib/content';
import { effectiveStreak, lessonStatus, nextLesson, unitProgress, type LessonStatus } from '../lib/engine';
import { Icon } from '../components/Icon';
import { UnitArt } from '../components/UnitArt';
import { Sheet } from '../components/Sheet';
import { Bar } from '../components/Bits';
import { CardsView, FichaView } from '../components/StageStudy';
import { buildStages, stageName, type Stage } from '../lib/stages';
import { stageMemory } from '../lib/cards';
import { ExamView } from '../components/ExamView';
import { MonthlyExamCard } from '../components/MonthlyExam';
import { buildStageExam, PASS, stageComplete } from '../lib/exams';

const SECTIONS: Record<string, { n: number; title: string; text: string }> = {
  basics: { n: 1, title: 'Fundamentos', text: 'Do zero ao básico sólido: gramática essencial e situações do dia a dia, em etapas de 10 unidades.' },
  A1: { n: 2, title: 'Primeiros passos', text: 'Apresentar-se, falar da família e da casa, fazer compras e pedir comida.' },
  A2: { n: 3, title: 'No dia a dia', text: 'Cidade e viagens, tempo livre, clima e restaurantes.' },
  B1: { n: 4, title: 'Conversas de verdade', text: 'Contar histórias, dar opinião e falar de filmes, música e livros.' },
  B2: { n: 5, title: 'Com naturalidade', text: 'Bem-estar, culturas, hipóteses e arrependimentos, e problemas do dia a dia.' },
};

const STATUS_TEXT: Record<LessonStatus, string> = {
  done: 'Concluída',
  next: 'Próxima',
  open: 'Disponível',
  locked: 'Bloqueada',
};

type AnyUnit = (typeof ALL_UNITS)[number];

const DAY = 86_400_000;

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export function MapScreen({ onStart }: { onStart: (lessonId: string) => void }) {
  const { state } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = openId ? getLesson(openId) : null;
  const openStatus = openId ? lessonStatus(state, openId) : null;
  const now = Date.now();

  const next = nextLesson(state);
  const currentUnitId = next && !isPro(next.unit) ? next.unit.id : null;

  // Etapas: blocos de até 10 unidades, na ordem da trilha, dentro de cada seção.
  const stages = useMemo(() => buildStages(state), [state]);
  const [study, setStudy] = useState<{ mode: 'ficha' | 'cards' | 'exam'; stage: Stage } | null>(null);

  const currentStage = stages.find((st) => st.units.some((u) => u.unit.id === currentUnitId));
  const [openStages, setOpenStages] = useState<Set<string>>(() => new Set(currentStage ? [currentStage.key] : []));
  const toggle = (key: string) =>
    setOpenStages((prev) => {
      const nx = new Set(prev);
      if (nx.has(key)) nx.delete(key);
      else nx.add(key);
      return nx;
    });

  // Painel de progresso.
  const main = stages.filter((st) => st.sec !== 'pro');
  const doneAll = main.reduce((a, st) => a + st.done, 0);
  const totalAll = main.reduce((a, st) => a + st.total, 0);
  const bySection = ['basics', 'A1', 'A2', 'B1', 'B2', 'pro']
    .map((sec) => {
      const sts = stages.filter((st) => st.sec === sec);
      if (!sts.length) return null;
      const done = sts.reduce((a, st) => a + st.done, 0);
      const total = sts.reduce((a, st) => a + st.total, 0);
      const name = sec === 'basics' ? 'Fundamentos' : sec === 'pro' ? 'Profissional' : `${SECTIONS[sec].title} · ${sec}`;
      return { sec, name, done, total };
    })
    .filter((x): x is { sec: string; name: string; done: number; total: number } => !!x);
  const daysStudied = Object.values(state.daily).filter((v) => v > 0).length;
  const streak = effectiveStreak(state, now);
  const recent = Object.values(state.completedLessons);
  const last7 = recent.filter((c) => now - c.lastAt < 7 * DAY).length;
  // Ritmo: fases concluídas pela primeira vez nos últimos 14 dias.
  const firstTime14 = recent.filter((c) => c.times === 1 && now - c.lastAt < 14 * DAY).length;
  const perWeek = firstTime14 / 2;
  const basics = bySection.find((x) => x.sec === 'basics');
  const target = basics && basics.done < basics.total ? { name: 'os Fundamentos', left: basics.total - basics.done } : { name: 'a trilha', left: totalAll - doneAll };
  const weeks = perWeek > 0 ? Math.max(1, Math.ceil(target.left / perWeek)) : null;
  const pct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;

  const goToCurrent = () => {
    if (!currentStage || !next) return;
    setOpenStages((prev) => new Set(prev).add(currentStage.key));
    setTimeout(() => {
      const el = document.getElementById(`lesson-${next.lesson.id}`) ?? document.getElementById(`unit-${next.unit.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const renderUnit = (unit: AnyUnit, ui: number) => {
    const prog = unitProgress(state, unit.id);
    let coreCount = 0;
    return (
      <section key={unit.id} id={`unit-${unit.id}`} className={`unit unit--${unit.art}`} aria-labelledby={`${unit.id}-t`}>
        <div className="unit-head">
          <div>
            <p className="eyebrow light">
              Unidade {ui + 1} · {isPro(unit) ? 'Profissional' : unit.section ? 'Fundamentos' : unit.level}
            </p>
            <h2 id={`${unit.id}-t`} className="unit-title">
              {unit.title}
            </h2>
            <p className="unit-goal">{unit.objective}</p>
            <div className="unit-prog">
              <Bar value={prog.done / prog.total} label={`Progresso da unidade ${ui + 1}`} />
              <span>
                {prog.done}/{prog.total} fases
              </span>
            </div>
          </div>
          <UnitArt art={unit.art} />
        </div>

        <ol className="path">
          {unit.lessons.map((lesson) => {
            if (lesson.kind === 'work' && !state.prefs.workTheme) return null;
            const st = lessonStatus(state, lesson.id);
            const offset = lesson.kind === 'work' ? 'side' : ['l', 'c', 'r', 'c'][coreCount++ % 4];
            return (
              <li key={lesson.id} id={`lesson-${lesson.id}`} className={`node-row pos-${offset}`}>
                <button
                  className={`node node--${st} ${lesson.kind === 'work' ? 'node--work' : ''}`}
                  onClick={() => setOpenId(lesson.id)}
                  aria-label={`${lesson.title} — ${STATUS_TEXT[st]}${lesson.kind === 'work' ? ', bônus de trabalho' : ''}`}
                >
                  <span className="node-circle">
                    <Icon
                      name={st === 'done' ? 'check' : st === 'locked' ? 'lock' : lesson.kind === 'work' ? 'briefcase' : 'play'}
                      size={st === 'next' ? 30 : 24}
                    />
                  </span>
                  <span className="node-label">
                    <strong>{lesson.title}</strong>
                    <span className={`node-status s-${st}`}>
                      {lesson.kind === 'work' ? 'Trabalho · opcional · ' : ''}
                      {STATUS_TEXT[st]}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    );
  };

  return (
    <div className="screen map">
      <header className="page-head">
        <h1 className="display">Sua trilha</h1>
        <p className="muted">Cinco seções, do alfabeto ao inglês com naturalidade.</p>
      </header>

      <section className="card prog-panel" aria-label="Seu progresso">
        <div className="prog-top">
          <div className="prog-ring" style={{ ['--p' as string]: `${pct}` }} aria-hidden="true">
            <span>{pct}%</span>
          </div>
          <div>
            <p className="eyebrow">Trilha principal</p>
            <p className="prog-big">
              <strong>{doneAll}</strong> de {totalAll} fases
            </p>
            <p className="muted small">{totalAll - doneAll === 0 ? 'Trilha concluída.' : `Faltam ${totalAll - doneAll} fases.`}</p>
          </div>
        </div>

        <ul className="prog-sections">
          {bySection.map((x) => (
            <li key={x.sec}>
              <div className="prog-sec-row">
                <span>{x.name}</span>
                <span className="muted">
                  {x.done}/{x.total}
                </span>
              </div>
              <Bar value={x.total ? x.done / x.total : 0} label={`Progresso em ${x.name}`} tone={x.sec === 'basics' ? 'navy' : 'mint'} />
            </li>
          ))}
        </ul>

        <div className="stats-row prog-stats">
          <div className="stat">
            <span className="stat-value">{daysStudied}</span>
            <span className="stat-label">{daysStudied === 1 ? 'dia estudado' : 'dias estudados'}</span>
          </div>
          <div className="stat">
            <span className="stat-value">{streak}</span>
            <span className="stat-label">{streak === 1 ? 'dia seguido' : 'dias seguidos'}</span>
          </div>
          <div className="stat">
            <span className="stat-value">{last7}</span>
            <span className="stat-label">fases em 7 dias</span>
          </div>
        </div>

        <p className="prog-forecast">
          {weeks
            ? `No seu ritmo das últimas duas semanas (${plural(Math.round(perWeek * 10) / 10, 'fase', 'fases')} por semana), você termina ${target.name} em cerca de ${plural(weeks, 'semana', 'semanas')}.`
            : `Conclua algumas fases nesta semana para ver quando termina ${target.name}.`}
        </p>
      </section>

      <MonthlyExamCard />

      {stages.map((st, si) => {
        const prev = stages[si - 1];
        const section = st.sec !== 'pro' && (!prev || prev.sec !== st.sec) ? SECTIONS[st.sec] : null;
        const firstPro = st.sec === 'pro' && (!prev || prev.sec !== 'pro');
        const isOpen = openStages.has(st.key);
        const complete = st.total > 0 && st.done === st.total;
        const isCurrent = st === currentStage;
        const first = st.units[0].ui + 1;
        const lastU = st.units[st.units.length - 1].ui + 1;
        return (
          <Fragment key={st.key}>
            {section && (
              <header className={`track-head ${si === 0 ? 'first' : ''}`}>
                <p className="eyebrow">
                  Seção {section.n} · {st.sec === 'basics' ? 'Do zero' : st.sec}
                </p>
                <h2 className="display">{section.title}</h2>
                <p className="muted">{section.text}</p>
              </header>
            )}
            {firstPro && (
              <header className="track-head">
                <p className="eyebrow">Trilha extra · opcional</p>
                <h2 className="display">Inglês profissional</h2>
                <p className="muted">Telefonemas, viagens, reuniões e inglês jurídico. Cada unidade abre sozinha: comece pela que fizer mais sentido hoje.</p>
              </header>
            )}
            <div className={`stage ${isOpen ? 'is-open' : ''} ${complete ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}`}>
              <button className="stage-head" aria-expanded={isOpen} aria-controls={`stage-${st.key}`} onClick={() => toggle(st.key)}>
                <span className="stage-badge" aria-hidden="true">
                  {complete ? <Icon name="check" size={20} /> : st.sec === 'pro' ? <Icon name="briefcase" size={18} /> : st.n}
                </span>
                <span className="stage-info">
                  <span className="stage-title">
                    {st.sec === 'pro' ? 'Unidades profissionais' : `Etapa ${st.n}`}
                    {isCurrent && <span className="stage-tag">Você está aqui</span>}
                  </span>
                  <span className="stage-sub">
                    {first === lastU ? `Unidade ${first}` : `Unidades ${first} a ${lastU}`} · {st.done}/{st.total} fases
                  </span>
                  <Bar value={st.total ? st.done / st.total : 0} label={`Progresso da etapa ${st.n}`} />
                  {!isOpen && <span className="stage-topics">{st.units.map((u) => u.unit.title).join(' · ')}</span>}
                </span>
                <span className="stage-chev" aria-hidden="true">
                  <Icon name="arrow" size={18} />
                </span>
              </button>
              {st.done > 0 && (() => {
                const m = stageMemory(state, st, now);
                const exam = state.exams.stages[st.key];
                return (
                  <div className="stage-tools">
                    <button type="button" className="stage-tool" onClick={() => setStudy({ mode: 'ficha', stage: st })}>
                      <Icon name="book" size={18} /> Ficha
                    </button>
                    <button type="button" className="stage-tool" onClick={() => setStudy({ mode: 'cards', stage: st })}>
                      <Icon name="brain" size={18} /> Cartões
                      {m.due > 0 && <span className="stage-due">{m.due}</span>}
                    </button>
                    {stageComplete(st) && (
                      <button type="button" className={`stage-tool ${exam && exam.best >= PASS ? 'is-pass' : ''}`} onClick={() => setStudy({ mode: 'exam', stage: st })}>
                        <Icon name={exam && exam.best >= PASS ? 'check' : 'goal'} size={18} /> Prova
                      </button>
                    )}
                    <span className="stage-mem">
                      Domínio {Math.round(m.mastery * 100)}%
                      {m.due > 0 ? ` · ${m.due} para hoje` : m.fresh > 0 ? ` · ${m.fresh} novos` : ''}
                      {exam ? (exam.best >= PASS ? ` · Prova aprovada (${exam.best}%)` : ` · Prova: ${exam.best}%`) : stageComplete(st) ? ' · Prova liberada' : ''}
                    </span>
                  </div>
                );
              })()}
              {isOpen && (
                <div id={`stage-${st.key}`} className="stage-body">
                  {st.units.map((u) => renderUnit(u.unit, u.ui))}
                </div>
              )}
            </div>
          </Fragment>
        );
      })}

      {currentStage && next && (
        <button className="btn primary goto-current" onClick={goToCurrent}>
          <Icon name="play" size={18} /> Ir para onde parei
        </button>
      )}

      {study?.mode === 'ficha' && <FichaView stage={study.stage} onClose={() => setStudy(null)} />}
      {study?.mode === 'exam' && (
        <ExamView kind="stage" title={`Prova · ${stageName(study.stage)}`} stageKey={study.stage.key} build={() => buildStageExam(study.stage)} onClose={() => setStudy(null)} />
      )}
      {study?.mode === 'cards' && <CardsView stages={[study.stage]} title={`Cartões · ${stageName(study.stage)}`} onClose={() => setStudy(null)} />}

      <Sheet open={!!open} onClose={() => setOpenId(null)} title={open?.lesson.title ?? ''}>
        {open && openStatus && (
          <>
            <p className="eyebrow">
              {open.unit.title} · {isPro(open.unit) ? 'Inglês profissional' : open.unit.level}
              {open.lesson.kind === 'work' ? ' · Inglês profissional (opcional)' : ''}
            </p>
            <p>{open.lesson.goal}</p>
            <p className="muted">
              {open.lesson.exercises.length} exercícios · cerca de {Math.max(2, Math.round(open.lesson.exercises.length * 0.6))} min
            </p>
            {openStatus === 'locked' ? (
              <p className="notice subtle">
                <Icon name="lock" size={16} /> Conclua a fase anterior{isPro(open.unit) ? ' desta unidade' : ''} para liberar esta.
              </p>
            ) : (
              <button
                className="btn primary block"
                onClick={() => {
                  const id = open.lesson.id;
                  setOpenId(null);
                  onStart(id);
                }}
              >
                {openStatus === 'done' ? 'Repetir fase' : 'Começar'}
              </button>
            )}
            {openStatus === 'done' && <p className="muted small">Repetir também rende XP e reforça o que você aprendeu.</p>}
          </>
        )}
      </Sheet>
    </div>
  );
}
