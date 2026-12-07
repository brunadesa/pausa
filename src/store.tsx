import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { AppState } from './types';
import { hydrate, loadState, localSavedAt, saveState } from './lib/storage';
import { cloudPossible, connectCloud, flushCloud, saveCloud } from './lib/cloud';
import { Mascot } from './components/Mascot';

type Updater = (s: AppState, now: number) => AppState;
interface Store {
  state: AppState;
  update: (fn: Updater) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  // Sem progresso local e dentro do claude.ai: espera a conta antes de mostrar o onboarding.
  const [ready, setReady] = useState(() => state.onboarded || !cloudPossible());
  const latest = useRef(state);
  latest.current = state;

  useEffect(() => {
    let alive = true;
    const fallback = setTimeout(() => alive && setReady(true), 6000);
    connectCloud().then((remote) => {
      if (!alive) return;
      const localAt = localSavedAt();
      if (remote && remote.savedAt > localAt) {
        const s = hydrate(remote.state);
        saveState(s, remote.savedAt);
        setState(s);
      } else if (latest.current.onboarded) {
        // Conta vazia ou mais antiga: envia o que está no aparelho.
        saveCloud(latest.current, localAt || Date.now());
      }
      setReady(true);
      clearTimeout(fallback);
    });
    const onHide = () => document.visibilityState === 'hidden' && flushCloud();
    document.addEventListener('visibilitychange', onHide);
    return () => {
      alive = false;
      clearTimeout(fallback);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, []);

  const update = useCallback((fn: Updater) => {
    setState((prev) => {
      const next = fn(prev, Date.now());
      // Grava a cada mudança (inclusive a cada resposta) para permitir retomar.
      if (next !== prev) {
        const at = Date.now();
        saveState(next, at);
        saveCloud(next, at);
      }
      return next;
    });
  }, []);

  if (!ready)
    return (
      <div className="screen center loading">
        <Mascot mood="calm" size={96} />
        <p className="muted">Buscando seu progresso…</p>
      </div>
    );
  return <Ctx.Provider value={{ state, update }}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('StoreProvider ausente');
  return s;
}
