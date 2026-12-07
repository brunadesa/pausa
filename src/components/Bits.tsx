import type { ReactNode } from 'react';

export function Bar({ value, label, tone = 'mint' }: { value: number; label: string; tone?: 'mint' | 'coral' | 'navy' }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className={`bar bar--${tone}`} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
      <div className="bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

/** Pequena explosão de confete (desligada com movimento reduzido via CSS). */
export function Burst() {
  const colors = ['#6FE0BF', '#FF7A66', '#FFD36E', '#8FB3FF'];
  return (
    <div className="burst" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} style={{ ['--a' as string]: `${(i / 18) * 360}deg`, ['--d' as string]: `${70 + (i % 4) * 18}px`, background: colors[i % 4] }} />
      ))}
    </div>
  );
}
