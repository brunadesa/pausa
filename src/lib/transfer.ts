/**
 * Código de progresso: leva XP, fases e conquistas de um lugar para outro
 * (por exemplo, da página no claude.ai para o app instalado no celular),
 * copiando e colando um texto. Nada sai do aparelho sem a pessoa copiar.
 */
import type { AppState } from '../types';
import { hydrate } from './storage';

const PREFIX = 'PAUSA1:';

const toB64 = (text: string) => {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
};
const fromB64 = (b64: string) => new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));

export function exportCode(s: AppState): string {
  const { activeSession: _a, lastResult: _r, ...rest } = s;
  return PREFIX + toB64(JSON.stringify({ ...rest, view: { name: 'home' } }));
}

/** Estado a partir do código colado, ou null se o código não for válido. */
export function importCode(code: string): AppState | null {
  const clean = code.replace(/\s+/g, '');
  const i = clean.indexOf(PREFIX);
  if (i < 0) return null;
  try {
    const data = JSON.parse(fromB64(clean.slice(i + PREFIX.length))) as Partial<AppState>;
    if (typeof data !== 'object' || data === null || typeof data.xp !== 'number') return null;
    return hydrate({ ...data, view: { name: 'home' }, activeSession: null, lastResult: null } as Partial<AppState>);
  } catch {
    return null;
  }
}
