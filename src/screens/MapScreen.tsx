import { Fragment, useState } from 'react';
import { useStore } from '../store';
import { ALL_UNITS, getLesson, isPro } from '../lib/content';
import { lessonStatus, unitProgress, type LessonStatus } from '../lib/engine';
import { Icon } from '../components/Icon';
import { UnitArt } from '../components/UnitArt';
import { Sheet } from '../components/Sheet';
import { Bar } from '../components/Bits';

const SECTIONS: Record<string, { n: number; title: string; text: string }> = {
  basics: { n: 1, title: 'Fundamentos', text: 'Do zero: cumprimentos, alfabeto, números, cores, pronomes, me e myself, artigos e plural, verbo to be, perguntas, conhecer pessoas, small talk, so do I e neither, tag questions, como é?, apresentar o Brasil, pedidos educados, elogiar e agradecer, reclamar com educação, comidas, restaurante, alergias e dietas, cozinha, receitas, supermercado, feira, padaria e café, embalagens e quantidades, trocas e devoluções, roupas, compras, quantidades, alguém e ninguém, both, all e none, dinheiro, banco e cartão, contas da casa, celular e internet, ao telefone, computador, reunião online, mensagens e WhatsApp, redes sociais, entregas, família, meu e seu, descrever pessoas, ordem dos adjetivos, who, which e that, sentimentos, bored ou boring, com as crianças, bebê em casa, cuidar dos pais, reunião na escola, livraria e biblioteca, casa, there is, preposições, tarefas de casa, make ou do, lavanderia e costureira, problemas em casa, decorar a casa, vizinhos e condomínio, alugar e mudar, correios e documentos, animais, corpo, saúde, farmácia, dentista, visita ao hospital, marcar horário, salão e barbearia, pets e veterinário, jardim e plantas, conselhos e regras, imperativo, sugestões e convites, like e would like, look, see e watch, still e anymore, pares que confundem, gonna e wanna, devia ter feito, so e such, very e really, into e across, less e fewer, past perfect, make e let, os usos de take, although e however, good at e afraid of, perguntas indiretas, mandar fazer, os usos de have, prefer e would rather, be used to, whatever e wherever, on time e in time, had better, would you mind, supposed to, each other, be about to, keep e stop, can’t stand, say e tell, each e every, contar em ordem, to e so that, as… as, what to do, quem ligou?, nadar faz bem, also, too e either, have to, opostos, comparações, superlativos, medidas, too e enough, advérbios, escola, profissões, dia no escritório, entrevista de emprego, cidade, direções, emergências, transporte, trem e rodoviária, carro e posto, alugar um carro, táxi e aplicativo, viagem, aeroporto, imigração e alfândega, problemas no hotel, museus e passeios, viagem de carro, corrida e caminhada, eletrônicos, voluntariado, no avião, feriados americanos, jantar na casa de alguém, ótica, condolências, spa, primeiro encontro, natação, sorveteria e doces, bicicleta e patinete, churrasco, yoga e meditação, tirar fotos, cruzeiro, achados e perdidos, brechó e desapego, jogos de tabuleiro, aula de inglês, aula de dança, neve e frio, happy hour, voo atrasado, gripe e resfriado, fim de semana no campo, festa surpresa, plano de celular, visitas em casa, viagem com crianças, tatuagem, chegar atrasada, golpes online, reciclagem, primeiro dia no trabalho, exames, pedir aumento, degustação de vinhos, trabalhos manuais, ajuda em casa, terapia, comida do mundo, adotar um pet, fazer as malas, maratonar séries, celular roubado, autoescola, parque e zoológico, clima, tempestade e calor, praia e verão, natureza, acampar e trilha, hobbies, filmes e música, tocar e cantar, cinema e teatro, convites e fim de semana, opinião, ligar frases, esportes, futebol e torcida, vida saudável, academia, sono e descanso, can e can’t, could e be able to, dias, horas, rotina, presente simples, -ing, gosto de fazer e quero fazer, verbos com partícula, passado contínuo, used to, planos com going to, will, planos marcados, might e maybe, se chover (if), se eu fosse, cuidados pessoais, meses, aniversários, casamentos, Natal e feriados, o passado simples e perguntas no passado, discurso indireto e have you ever, já fiz ou fiz, how long e how far, already, just e yet, os vários get, for e since, next e last, voz passiva.' },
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

export function MapScreen({ onStart }: { onStart: (lessonId: string) => void }) {
  const { state } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = openId ? getLesson(openId) : null;
  const openStatus = openId ? lessonStatus(state, openId) : null;

  return (
    <div className="screen map">
      <header className="page-head">
        <h1 className="display">Sua trilha</h1>
        <p className="muted">Cinco seções, do alfabeto ao inglês com naturalidade.</p>
      </header>

      {ALL_UNITS.map((unit, ui) => {
        if (isPro(unit) && !state.prefs.workTheme) return null;
        const prog = unitProgress(state, unit.id);
        let coreCount = 0;
        const firstPro = isPro(unit) && !isPro(ALL_UNITS[ui - 1]);
        const key = (u: (typeof ALL_UNITS)[number]) => u.section ?? u.level;
        const section = !isPro(unit) && (ui === 0 || key(ALL_UNITS[ui - 1]) !== key(unit)) ? SECTIONS[key(unit)] : null;
        return (
          <Fragment key={unit.id}>
          {section && (
            <header className={`track-head ${ui === 0 ? 'first' : ''}`}>
              <p className="eyebrow">
                Seção {section.n} · {unit.section ? 'Do zero' : unit.level}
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
          <section className={`unit unit--${unit.art}`} aria-labelledby={`${unit.id}-t`}>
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
                  <li key={lesson.id} className={`node-row pos-${offset}`}>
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
          </Fragment>
        );
      })}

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
