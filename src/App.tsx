import { useCallback, useEffect, useRef, useState } from 'react';
import { StoreProvider, useStore } from './store';
import { ACHIEVEMENT_BY_ID } from './data/achievements';
import { dueItems } from './lib/srs';
import { nextLesson, startLesson, startQuick, startReview, startSpeaking } from './lib/engine';
import type { AppState, View } from './types';
import { TabBar } from './components/TabBar';
import { Sheet } from './components/Sheet';
import { Icon } from './components/Icon';
import { Onboarding } from './screens/Onboarding';
import { HomeScreen } from './screens/HomeScreen';
import { MapScreen } from './screens/MapScreen';
import { SessionScreen } from './screens/SessionScreen';
import { ResultScreen } from './screens/ResultScreen';
import { BonusScreen } from './screens/BonusScreen';
import { ReviewScreen } from './screens/ReviewScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { GameScreen } from './screens/GameScreen';
import { Translator } from './components/Translator';

type Starter = (s: AppState, now: number) => AppState;

function useReducedMotion(pref: AppState['prefs']['motion']) {
  const [system, setSystem] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const on = () => setSystem(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const reduce = pref === 'reduce' || (pref === 'system' && system);
  useEffect(() => {
    document.documentElement.dataset.motion = reduce ? 'reduce' : 'full';
  }, [reduce]);
}

function Toasts() {
  const { state } = useStore();
  const seen = useRef<Set<string>>(new Set(Object.keys(state.achievements)));
  const [toasts, setToasts] = useState<string[]>([]);
  useEffect(() => {
    const fresh = Object.keys(state.achievements).filter((k) => !seen.current.has(k));
    if (!fresh.length) return;
    fresh.forEach((k) => seen.current.add(k));
    setToasts((t) => [...t, ...fresh]);
    const timer = setTimeout(() => setToasts((t) => t.filter((x) => !fresh.includes(x))), 3800);
    return () => clearTimeout(timer);
  }, [state.achievements]);
  useEffect(() => {
    const clear = () => setToasts([]);
    window.addEventListener('pausa:clear-toasts', clear);
    return () => window.removeEventListener('pausa:clear-toasts', clear);
  }, []);
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((id) => {
        const a = ACHIEVEMENT_BY_ID[id];
        return a ? (
          <div key={id} className="toast">
            <span className="ach-icon small">
              <Icon name={a.icon} size={18} />
            </span>
            <span>
              <span className="toast-kicker">Conquista</span>
              <strong>{a.title}</strong>
            </span>
          </div>
        ) : null;
      })}
    </div>
  );
}

function Shell() {
  const { state, update } = useStore();
  useReducedMotion(state.prefs.motion);
  const [confirm, setConfirm] = useState<Starter | null>(null);

  const go = useCallback((name: View['name']) => update((s) => ({ ...s, view: { name } as View })), [update]);

  /** Inicia uma sessão; se houver outra em andamento, pede confirmação. */
  const begin = useCallback(
    (starter: Starter) => {
      if (state.activeSession) setConfirm(() => starter);
      else update(starter);
    },
    [state.activeSession, update],
  );

  const onContinue = () => {
    if (state.activeSession) return go('session');
    const next = nextLesson(state);
    if (next) update((s, now) => startLesson(s, next.lesson.id, now));
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.view.name]);

  if (!state.onboarded) return <Onboarding />;

  const view = state.view.name;
  const fullScreen = view === 'session' || view === 'result' || view === 'game' || view === 'bonus';
  const due = dueItems(state.errors, Date.now()).length;

  return (
    <div className={`app view-${view}`}>
      <div className="app-scroll">
        {view === 'home' && <HomeScreen onContinue={onContinue} onQuick={(m) => begin((s, now) => startQuick(s, m, now))} onReview={() => go('review')} onSpeak={() => begin((s, now) => startSpeaking(s, now))} onGame={(game) => update((s) => ({ ...s, view: { name: 'game', game } }))} />}
        {view === 'map' && <MapScreen onStart={(id) => begin((s, now) => startLesson(s, id, now))} />}
        {view === 'review' && <ReviewScreen onStart={() => begin((s, now) => startReview(s, now))} />}
        {view === 'profile' && <ProfileScreen />}
        {view === 'translate' && (
          <div className="screen translate">
            <header className="page-head">
              <h1 className="display">Tradutor</h1>
              <p className="muted">Inglês e português, nos dois sentidos. Durante as lições, toque no ícone de tradução no topo da tela.</p>
            </header>
            <Translator />
            <p className="muted footnote">
              Dicionário offline: vocabulário das lições e verbetes do Wikcionário e do Wiktionary (pacote @langle/en-pt), licença CC BY-SA 4.0.
            </p>
          </div>
        )}
        {state.view.name === 'game' && <GameScreen key={state.view.game} game={state.view.game} onExit={() => go('home')} />}
        {view === 'session' && <SessionScreen />}
        {view === 'bonus' && <BonusScreen />}
        {view === 'result' && <ResultScreen onNext={(id) => update((s, now) => startLesson(s, id, now))} />}
      </div>
      {!fullScreen && <TabBar current={view} onGo={go} reviewCount={due} />}
      <Toasts />
      <Sheet open={!!confirm} onClose={() => setConfirm(null)} title="Trocar de atividade?">
        <p className="muted">Você tem uma sessão em andamento. Começar outra descarta o progresso dela.</p>
        <div className="stack">
          <button className="btn primary block" onClick={() => { setConfirm(null); go('session'); }}>
            Retomar a sessão atual
          </button>
          <button
            className="btn ghost block"
            onClick={() => {
              const starter = confirm;
              setConfirm(null);
              if (starter) update(starter);
            }}
          >
            Começar a nova
          </button>
        </div>
      </Sheet>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
