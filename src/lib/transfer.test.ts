import { describe, expect, it } from 'vitest';
import { defaultState } from './engine';
import { exportCode, importCode } from './transfer';

describe('código de progresso', () => {
  it('leva e traz o progresso', () => {
    const s = { ...defaultState(), xp: 321, onboarded: true };
    const back = importCode('  ' + exportCode(s) + '\n');
    expect(back?.xp).toBe(321);
    expect(back?.onboarded).toBe(true);
    expect(back?.view.name).toBe('home');
  });
  it('recusa código inválido', () => {
    expect(importCode('abc')).toBeNull();
    expect(importCode('PAUSA1:%%%')).toBeNull();
  });
});
