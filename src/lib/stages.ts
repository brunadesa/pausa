import type { AppState, Unit } from '../types';
import { ALL_UNITS, isPro } from './content';
import { unitProgress } from './engine';

export interface Stage {
  key: string;
  n: number;
  /** Seção da trilha (basics, A1… B2 ou pro). */
  sec: string;
  units: { unit: Unit; ui: number }[];
  done: number;
  total: number;
}

export const STAGE_SIZE = 10;

/** Etapas: blocos de até 10 unidades, na ordem da trilha, dentro de cada seção. */
export function buildStages(state: AppState): Stage[] {
  const list: Stage[] = [];
  let n = 0;
  ALL_UNITS.forEach((unit, ui) => {
    if (isPro(unit) && !state.prefs.workTheme) return;
    const sec = isPro(unit) ? 'pro' : unit.section ?? unit.level;
    const last = list[list.length - 1];
    if (!last || last.sec !== sec || (sec !== 'pro' && last.units.length >= STAGE_SIZE)) {
      list.push({ key: `${sec}-${list.length}`, n: sec === 'pro' ? 0 : ++n, sec, units: [], done: 0, total: 0 });
    }
    const st = list[list.length - 1];
    const p = unitProgress(state, unit.id);
    st.units.push({ unit, ui });
    st.done += p.done;
    st.total += p.total;
  });
  return list;
}

export const stageName = (st: Stage) => (st.sec === 'pro' ? 'Unidades profissionais' : `Etapa ${st.n}`);
