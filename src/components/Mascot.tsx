/** Tico, a xícara — mascote original do Pausa. */
export type Mood = 'happy' | 'cheer' | 'think' | 'calm';

export function Mascot({ mood = 'happy', size = 96, className = '' }: { mood?: Mood; size?: number; className?: string }) {
  const eyes =
    mood === 'cheer' ? (
      <>
        <path d="M38 52q4-5 8 0" />
        <path d="M58 52q4-5 8 0" />
      </>
    ) : mood === 'calm' ? (
      <>
        <path d="M38 53q4 3 8 0" />
        <path d="M58 53q4 3 8 0" />
      </>
    ) : (
      <>
        <circle cx="42" cy="52" r="3.6" fill="#14295C" stroke="none" />
        <circle cx="62" cy="52" r="3.6" fill="#14295C" stroke="none" />
      </>
    );
  const mouth =
    mood === 'think' ? <path d="M47 64h10" /> : mood === 'cheer' ? <path d="M44 61q8 9 16 0z" fill="#14295C" /> : <path d="M45 62q7 6 14 0" />;
  return (
    <svg className={`mascot mascot--${mood} ${className}`} width={size} height={size} viewBox="0 0 110 110" aria-hidden="true">
      <g className="mascot-steam" fill="none" stroke="#FF7A66" strokeWidth="4" strokeLinecap="round">
        <path d="M42 26c-4-5 4-7 0-13" />
        <path d="M55 24c-4-5 4-7 0-13" />
        <path d="M68 26c-4-5 4-7 0-13" />
      </g>
      <ellipse cx="53" cy="98" rx="36" ry="6" fill="#14295C" opacity=".12" />
      <path d="M20 36h66v28a33 33 0 0 1-66 0z" fill="#6FE0BF" />
      <path d="M20 36h66v8H20z" fill="#4CC9A2" />
      <path d="M86 46h6a11 11 0 0 1 0 22h-8" fill="none" stroke="#6FE0BF" strokeWidth="8" />
      <circle cx="35" cy="60" r="5" fill="#FF9C8C" opacity=".85" />
      <circle cx="69" cy="60" r="5" fill="#FF9C8C" opacity=".85" />
      <g fill="none" stroke="#14295C" strokeWidth="3.2" strokeLinecap="round">
        {eyes}
        {mouth}
      </g>
      {mood === 'think' && <circle cx="92" cy="22" r="6" fill="#FFD36E" />}
    </svg>
  );
}
