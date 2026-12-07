/**
 * Sincronização opcional com a conta Claude, quando o app roda como página
 * publicada no claude.ai. Fora dali (npm run dev), window.claude não existe e
 * o app usa só o armazenamento do navegador.
 */
import type { AppState } from '../types';

interface DocRef {
  get(): Promise<{ exists: boolean; data(): Record<string, unknown> | undefined }>;
  set(data: Record<string, unknown>): Promise<void>;
}
interface ClaudeRuntime {
  use(name: string): Promise<unknown>;
}

export type CloudStatus = 'local' | 'connecting' | 'synced' | 'saving' | 'error';

let docRef: DocRef | null = null;
let status: CloudStatus = 'local';
const listeners = new Set<(s: CloudStatus) => void>();
const setStatus = (s: CloudStatus) => {
  status = s;
  listeners.forEach((l) => l(s));
};
export const getCloudStatus = () => status;
export function onCloudStatus(fn: (s: CloudStatus) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function runtime(): ClaudeRuntime | null {
  const c = (window as unknown as { claude?: ClaudeRuntime }).claude;
  return c && typeof c.use === 'function' ? c : null;
}

export const cloudPossible = () => !!runtime();

const withTimeout = <T,>(p: Promise<T>, ms: number) =>
  Promise.race([p, new Promise<null>((r) => setTimeout(() => r(null), ms))]);

/** Conecta e devolve o estado salvo na conta (ou null). */
export async function connectCloud(): Promise<{ state: AppState; savedAt: number } | null> {
  const rt = runtime();
  if (!rt) return null;
  setStatus('connecting');
  try {
    const [db, user] = (await withTimeout(Promise.all([rt.use('db'), rt.use('user')]), 10000)) ?? [];
    const dbx = db as { collection(p: string): { doc(id: string): DocRef } } | null;
    const usr = user as { id(): Promise<string | null> } | null;
    const id = dbx && usr ? await usr.id() : null;
    if (!dbx || !id) {
      setStatus('local');
      return null;
    }
    docRef = dbx.collection('data/users/' + id).doc('pausa');
    const snap = await withTimeout(docRef.get(), 10000);
    setStatus('synced');
    const body = snap && snap.exists ? snap.data() : undefined;
    if (body && typeof body.state === 'string') {
      return { state: JSON.parse(body.state) as AppState, savedAt: Number(body.savedAt) || 0 };
    }
    return null;
  } catch {
    docRef = null;
    setStatus('local');
    return null;
  }
}

// Uma gravação por vez; rajadas de mudanças viram uma gravação só.
let pending: { state: AppState; savedAt: number } | null = null;
let writing = false;
let timer: ReturnType<typeof setTimeout> | null = null;

async function flush() {
  if (timer) clearTimeout(timer);
  timer = null;
  if (!docRef || writing || !pending) return;
  const job = pending;
  pending = null;
  writing = true;
  setStatus('saving');
  try {
    await docRef.set({ state: JSON.stringify(job.state), savedAt: job.savedAt });
    setStatus('synced');
  } catch (e) {
    const code = (e as { code?: string })?.code;
    if (code === 'unavailable' && !pending) pending = job; // tenta de novo na próxima
    setStatus(code === 'revoked' || code === 'not_granted' ? 'local' : 'error');
    if (code === 'revoked' || code === 'invalid_argument' || code === 'not_granted') docRef = null;
  } finally {
    writing = false;
    if (pending) timer = setTimeout(flush, 1200);
  }
}

export function saveCloud(state: AppState, savedAt: number) {
  if (!docRef) return;
  pending = { state, savedAt };
  if (timer) clearTimeout(timer);
  timer = setTimeout(flush, 700);
}

export function flushCloud() {
  void flush();
}
