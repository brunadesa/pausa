import type { Unit } from '../types';

/** Ilustrações originais e simples para cada unidade. */
export function UnitArt({ art }: { art: Unit['art'] }) {
  if (art === 'hello')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="16" width="56" height="34" rx="12" fill="#FFFFFF" />
        <path d="M24 50l-6 12 16-12z" fill="#FFFFFF" />
        <path d="M24 30h28M24 38h18" stroke="#FF7A66" strokeWidth="4" strokeLinecap="round" />
        <rect x="62" y="34" width="48" height="30" rx="11" fill="#6FE0BF" />
        <path d="M98 64l6 10-14-10z" fill="#6FE0BF" />
        <path d="M74 46h24M74 53h14" stroke="#14295C" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'abc')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="20" width="30" height="40" rx="6" fill="#FFFFFF" />
        <rect x="45" y="14" width="30" height="40" rx="6" fill="#FFD36E" />
        <rect x="80" y="22" width="30" height="40" rx="6" fill="#6FE0BF" />
        <path d="M18 52l7-24 7 24M21 44h8" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M54 22v24h7a6 6 0 0 0 0-12h-7 6a6 6 0 0 0 0-12z" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinejoin="round" />
        <path d="M102 34a9 9 0 1 0 0 16" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'numbers')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="28" cy="40" r="18" fill="#FFFFFF" />
        <circle cx="60" cy="40" r="18" fill="#FFD36E" />
        <circle cx="92" cy="40" r="18" fill="#FF7A66" />
        <path d="M24 33l5-4v22" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M53 34a7 7 0 0 1 14 1c0 5-14 10-14 16h14" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M86 31h12l-7 8a6 6 0 1 1-6 9" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'verbs')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="24" width="38" height="32" rx="8" fill="#FFFFFF" />
        <path d="M20 40h18" stroke="#14295C" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
        <path d="M54 40h14m-6-7 7 7-7 7" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="74" y="24" width="38" height="32" rx="8" fill="#6FE0BF" />
        <path d="M84 40h12" stroke="#14295C" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
        <circle cx="103" cy="40" r="3.5" fill="#FF7A66" />
      </svg>
    );
  if (art === 'days')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="12" y="18" width="62" height="48" rx="6" fill="#FFFFFF" />
        <path d="M12 30v-6a6 6 0 0 1 6-6h50a6 6 0 0 1 6 6v6z" fill="#FF7A66" />
        <path d="M22 41h6M34 41h6M46 41h6M58 41h6M22 52h6M34 52h6" stroke="#14295C" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
        <rect x="44" y="47" width="10" height="9" rx="2" fill="#6FE0BF" />
        <circle cx="94" cy="30" r="14" fill="#FFD36E" />
        <path d="M94 8v4M94 48v4M72 30h4M112 30h4" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'colors')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="40" cy="40" r="26" fill="#FFFFFF" />
        <circle cx="31" cy="31" r="6" fill="#FF7A66" />
        <circle cx="47" cy="28" r="6" fill="#FFD36E" />
        <circle cx="55" cy="43" r="6" fill="#6FE0BF" />
        <circle cx="30" cy="48" r="6" fill="#14295C" opacity=".55" />
        <path d="M84 14l14 14-26 26-14 4 4-14z" fill="#FFD36E" />
        <path d="M58 58l4-14 10 10z" fill="#FF7A66" />
      </svg>
    );
  if (art === 'family')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="34" cy="26" r="10" fill="#FFD36E" />
        <path d="M18 62a16 16 0 0 1 32 0z" fill="#FFFFFF" />
        <circle cx="86" cy="26" r="10" fill="#FF7A66" />
        <path d="M70 62a16 16 0 0 1 32 0z" fill="#6FE0BF" />
        <circle cx="60" cy="40" r="7" fill="#FFFFFF" />
        <path d="M49 62a11 11 0 0 1 22 0z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'pronouns')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="18" width="30" height="24" rx="8" fill="#FFFFFF" />
        <rect x="45" y="30" width="30" height="24" rx="8" fill="#FFD36E" />
        <rect x="80" y="18" width="30" height="24" rx="8" fill="#6FE0BF" />
        <path d="M20 30h10M55 42h10M90 30h10" stroke="#14295C" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
        <path d="M18 62h84" stroke="#FFFFFF" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" />
      </svg>
    );
  if (art === 'months')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="14" width="56" height="54" rx="6" fill="#FFFFFF" />
        <path d="M14 28v-8a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v8z" fill="#6FE0BF" />
        <path d="M26 9v10M58 9v10" stroke="#14295C" strokeWidth="3" strokeLinecap="round" />
        <text x="42" y="58" textAnchor="middle" fontSize="24" fontWeight="800" fill="#14295C">31</text>
        <rect x="80" y="22" width="30" height="40" rx="5" fill="#FFD36E" />
        <rect x="86" y="16" width="30" height="40" rx="5" fill="#FF7A66" />
        <path d="M93 30h16M93 38h10" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'meal')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="60" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <ellipse cx="42" cy="50" rx="30" ry="10" fill="#FFFFFF" />
        <circle cx="34" cy="40" r="9" fill="#FF7A66" />
        <path d="M34 31c1-4 4-5 6-5" stroke="#6FE0BF" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="52" cy="42" r="7" fill="#FFD36E" />
        <path d="M84 22h22l-3 38h-16z" fill="#FFFFFF" opacity=".9" />
        <path d="M86 36h18l-2 22h-14z" fill="#FFD36E" />
        <path d="M100 12l-4 24" stroke="#6FE0BF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'clothes')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M22 18l12-6h12l12 6 8 14-10 5-4-6v35H28V31l-4 6-10-5z" fill="#FFFFFF" />
        <path d="M34 12a6 6 0 0 0 12 0" stroke="#FF7A66" strokeWidth="3" fill="none" />
        <path d="M80 16h26l4 50H96l-4-30-4 30H74z" fill="#6FE0BF" />
        <rect x="80" y="14" width="26" height="6" rx="2" fill="#FFD36E" />
      </svg>
    );
  if (art === 'body')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="60" cy="16" r="9" fill="#FFD36E" />
        <path d="M48 28h24l-2 22H50z" fill="#FFFFFF" />
        <path d="M48 30l-12 16M72 30l12 16" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <path d="M54 50l-3 18M66 50l3 18" stroke="#6FE0BF" strokeWidth="6" strokeLinecap="round" />
        <circle cx="96" cy="22" r="8" fill="#FF7A66" />
        <path d="M96 17v10M91 22h10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'house')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M12 38L42 14l30 24" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="20" y="36" width="44" height="30" fill="#FFFFFF" />
        <rect x="36" y="46" width="12" height="20" rx="2" fill="#FF7A66" />
        <rect x="24" y="42" width="8" height="8" rx="1.5" fill="#6FE0BF" />
        <rect x="80" y="40" width="32" height="14" rx="5" fill="#FFD36E" />
        <rect x="76" y="34" width="8" height="22" rx="3" fill="#FFD36E" />
        <rect x="108" y="34" width="8" height="22" rx="3" fill="#FFD36E" />
        <path d="M82 56v8M110 56v8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'animals')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="40" cy="44" r="20" fill="#FFD36E" />
        <path d="M24 30l-4-14 12 8M56 30l4-14-12 8" fill="#FFD36E" />
        <circle cx="33" cy="42" r="3" fill="#14295C" />
        <circle cx="47" cy="42" r="3" fill="#14295C" />
        <path d="M37 50l3 3 3-3" stroke="#FF7A66" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M78 52c0-12 10-20 22-20 6 0 10 4 10 10s-6 10-14 10z" fill="#FFFFFF" />
        <circle cx="102" cy="40" r="2.5" fill="#14295C" />
        <path d="M110 40l7-3-6 6" fill="#FF7A66" />
        <path d="M90 52v10M98 52v10" stroke="#6FE0BF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'jobs')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="30" width="48" height="34" rx="6" fill="#FFFFFF" />
        <path d="M30 30v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <rect x="14" y="42" width="48" height="5" fill="#FFD36E" />
        <circle cx="92" cy="26" r="10" fill="#FFD36E" />
        <path d="M76 64a16 16 0 0 1 32 0z" fill="#6FE0BF" />
        <path d="M86 18h12l-2-6h-8z" fill="#FF7A66" />
      </svg>
    );
  if (art === 'town')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="24" width="24" height="40" rx="3" fill="#FFFFFF" />
        <path d="M15 32h5M24 32h5M15 41h5M24 41h5M15 50h5M24 50h5" stroke="#14295C" strokeOpacity=".35" strokeWidth="3" />
        <rect x="40" y="36" width="30" height="28" rx="3" fill="#FFD36E" />
        <path d="M38 38l17-12 17 12" fill="#FF7A66" />
        <rect x="50" y="48" width="10" height="16" fill="#FFFFFF" />
        <rect x="78" y="30" width="32" height="34" rx="3" fill="#6FE0BF" />
        <path d="M94 36v10M89 41h10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M4 66h112" stroke="#14295C" strokeOpacity=".3" strokeWidth="4" />
      </svg>
    );
  if (art === 'transport')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="20" width="52" height="36" rx="8" fill="#FFFFFF" />
        <rect x="16" y="26" width="18" height="12" rx="2" fill="#6FE0BF" />
        <rect x="38" y="26" width="18" height="12" rx="2" fill="#6FE0BF" />
        <circle cx="22" cy="58" r="6" fill="#14295C" opacity=".7" />
        <circle cx="50" cy="58" r="6" fill="#14295C" opacity=".7" />
        <circle cx="84" cy="54" r="10" fill="none" stroke="#FFD36E" strokeWidth="4" />
        <circle cx="108" cy="54" r="10" fill="none" stroke="#FFD36E" strokeWidth="4" />
        <path d="M84 54l10-16h12l2 16M94 38h-6" stroke="#FF7A66" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'weather')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="40" cy="30" r="14" fill="#FFD36E" />
        <path d="M40 8v5M40 47v5M18 30h5M57 30h5M24 14l4 4M56 14l-4 4" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round" />
        <path d="M52 52a12 12 0 0 1 4-23 16 16 0 0 1 30 4 10 10 0 0 1 2 20z" fill="#FFFFFF" />
        <path d="M66 60l-3 8M78 60l-3 8M90 60l-3 8" stroke="#6FE0BF" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'questions')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="14" width="44" height="34" rx="12" fill="#FFFFFF" />
        <path d="M22 48l-6 12 16-12z" fill="#FFFFFF" />
        <path d="M27 26a6 6 0 1 1 8 6c-2 1-3 2-3 4" stroke="#14295C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="32" cy="42" r="2.5" fill="#14295C" />
        <rect x="62" y="26" width="48" height="34" rx="12" fill="#FFD36E" />
        <path d="M98 60l6 12-16-12z" fill="#FFD36E" />
        <path d="M74 38h24M74 46h14" stroke="#14295C" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'opposites')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="64" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <rect x="14" y="20" width="36" height="44" rx="6" fill="#FFFFFF" />
        <rect x="22" y="30" width="8" height="8" rx="2" fill="#6FE0BF" />
        <rect x="34" y="30" width="8" height="8" rx="2" fill="#6FE0BF" />
        <rect x="27" y="48" width="10" height="16" rx="2" fill="#FF7A66" />
        <rect x="66" y="48" width="16" height="16" rx="4" fill="#FFD36E" />
        <path d="M88 40h20M88 40l6-5M88 40l6 5M108 52H88M108 52l-6-5M108 52l-6 5" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'routine')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="40" r="24" fill="#FFFFFF" />
        <path d="M38 24v16l10 6" stroke="#14295C" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="86" cy="26" r="10" fill="#FFD36E" />
        <path d="M100 58a14 14 0 1 1-12-20 11 11 0 0 0 12 20z" fill="#6FE0BF" />
      </svg>
    );
  if (art === 'school')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="64" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <path d="M14 22h30a6 6 0 0 1 6 6v36H20a6 6 0 0 1-6-6z" fill="#FFFFFF" />
        <path d="M50 28a6 6 0 0 1 6-6h30v36a6 6 0 0 1-6 6H50z" fill="#6FE0BF" />
        <path d="M22 34h20M22 42h16M58 34h20M58 42h14" stroke="#14295C" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
        <path d="M98 14l8 4-14 42-6 4-1-7z" fill="#FFD36E" />
        <path d="M86 57l6 3" stroke="#FF7A66" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'hobbies')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="36" cy="50" r="16" fill="#FFD36E" />
        <circle cx="36" cy="50" r="5" fill="#14295C" opacity=".6" />
        <rect x="33" y="8" width="6" height="32" rx="3" fill="#FFFFFF" />
        <path d="M30 12h12" stroke="#FF7A66" strokeWidth="4" strokeLinecap="round" />
        <circle cx="86" cy="42" r="20" fill="#FFFFFF" />
        <path d="M70 34c8 4 24 4 32 0M70 50c8-4 24-4 32 0M86 22v40" stroke="#14295C" strokeOpacity=".35" strokeWidth="3" fill="none" />
      </svg>
    );
  if (art === 'bag')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M16 30h40l-4 38H20z" fill="#FFFFFF" />
        <path d="M26 30v-6a10 10 0 0 1 20 0v6" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <path d="M60 36h34l-3 32H63z" fill="#6FE0BF" />
        <path d="M69 36v-5a8 8 0 0 1 16 0v5" stroke="#6FE0BF" strokeWidth="4" fill="none" />
        <path d="M92 10h14l6 6v12l-14 14-12-12 14-14z" fill="#FFD36E" transform="translate(-8 0)" />
        <circle cx="96" cy="18" r="2.5" fill="#14295C" />
      </svg>
    );
  if (art === 'feelings')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="40" r="24" fill="#FFD36E" />
        <circle cx="30" cy="35" r="3" fill="#14295C" />
        <circle cx="46" cy="35" r="3" fill="#14295C" />
        <path d="M28 46a12 12 0 0 0 20 0" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="86" cy="44" r="18" fill="#FFFFFF" />
        <circle cx="80" cy="40" r="2.5" fill="#14295C" />
        <circle cx="92" cy="40" r="2.5" fill="#14295C" />
        <path d="M79 53a9 9 0 0 1 14 0" stroke="#14295C" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M76 46c0 3 2 5 2 5" stroke="#6FE0BF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'medkit')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="24" width="52" height="40" rx="8" fill="#FFFFFF" />
        <path d="M30 24v-6h20v6" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <path d="M40 34v20M30 44h20" stroke="#FF7A66" strokeWidth="6" strokeLinecap="round" />
        <rect x="78" y="30" width="30" height="14" rx="7" fill="#6FE0BF" transform="rotate(-30 93 37)" />
        <path d="M86 44l12-7" stroke="#14295C" strokeOpacity=".3" strokeWidth="2" />
        <path d="M84 60a10 10 0 0 0 20 0c0-6-10-14-10-14s-10 8-10 14z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'ball')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="66" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <circle cx="40" cy="42" r="22" fill="#FFFFFF" />
        <path d="M40 31l9 6-3 10H34l-3-10z" fill="#14295C" opacity=".75" />
        <path d="M40 20v11M49 37l11-4M46 47l7 9M34 47l-7 9M31 37l-11-4" stroke="#14295C" strokeOpacity=".4" strokeWidth="2.5" />
        <path d="M78 16h28v10a14 14 0 0 1-28 0z" fill="#FFD36E" />
        <path d="M78 20h-6a6 6 0 0 0 8 10M106 20h6a6 6 0 0 1-8 10" stroke="#FFD36E" strokeWidth="3.5" fill="none" />
        <path d="M92 40v10" stroke="#FFD36E" strokeWidth="5" />
        <rect x="82" y="50" width="20" height="8" rx="2" fill="#FFD36E" />
      </svg>
    );
  if (art === 'suitcase')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="26" width="50" height="40" rx="8" fill="#FF7A66" />
        <path d="M30 26v-8h18v8" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <path d="M26 26v40M52 26v40" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="3" />
        <circle cx="24" cy="68" r="3" fill="#14295C" opacity=".5" />
        <circle cx="54" cy="68" r="3" fill="#14295C" opacity=".5" />
        <path d="M74 40l36-14-10 34-8-12z" fill="#FFFFFF" />
        <path d="M92 48l18-22" stroke="#6FE0BF" strokeWidth="3" />
      </svg>
    );
  if (art === 'leaf')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M6 66l28-34 18 20 14-14 26 28z" fill="#6FE0BF" />
        <path d="M26 42l8-10 8 9z" fill="#FFFFFF" />
        <circle cx="96" cy="18" r="9" fill="#FFD36E" />
        <path d="M82 66c0-22 12-34 30-36-2 18-12 34-30 36z" fill="#FFFFFF" />
        <path d="M82 66c8-10 16-20 26-30" stroke="#6FE0BF" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'articles')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="22" width="30" height="36" rx="8" fill="#FFFFFF" />
        <rect x="44" y="22" width="34" height="36" rx="8" fill="#FFD36E" />
        <rect x="84" y="22" width="28" height="36" rx="8" fill="#6FE0BF" />
        <path d="M17 48l6-16 6 16M19 43h8" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52 48V34m0 4a6 6 0 0 1 12 0v10M66 48h0" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M92 32v16m-5-11h10M101 32v16m0-8a5 5 0 0 1 8 0v8" stroke="#14295C" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'possessive')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="34" cy="30" r="12" fill="#FFFFFF" />
        <path d="M14 66a20 20 0 0 1 40 0z" fill="#FFFFFF" />
        <rect x="64" y="34" width="42" height="28" rx="6" fill="#FFD36E" />
        <path d="M76 34v-6a9 9 0 0 1 18 0v6" stroke="#FFD36E" strokeWidth="4" fill="none" />
        <circle cx="85" cy="48" r="4" fill="#14295C" />
        <path d="M54 46h8" stroke="#6FE0BF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'faces')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="36" cy="40" r="22" fill="#FFFFFF" />
        <path d="M14 36c2-16 16-22 30-18 8 2 14 8 14 18-10-2-18-6-22-12-6 6-14 10-22 12z" fill="#FFD36E" />
        <circle cx="29" cy="42" r="2.5" fill="#14295C" />
        <circle cx="43" cy="42" r="2.5" fill="#14295C" />
        <path d="M30 51q6 5 12 0" stroke="#FF7A66" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="88" cy="44" r="18" fill="#6FE0BF" />
        <path d="M74 50q14 18 28 0v8a14 14 0 0 1-28 0z" fill="#14295C" opacity=".55" />
        <circle cx="82" cy="42" r="2.5" fill="#14295C" />
        <circle cx="94" cy="42" r="2.5" fill="#14295C" />
      </svg>
    );
  if (art === 'thereis')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="64" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <rect x="12" y="30" width="22" height="34" rx="3" fill="#FFFFFF" />
        <rect x="38" y="18" width="26" height="46" rx="3" fill="#FFD36E" />
        <rect x="68" y="36" width="20" height="28" rx="3" fill="#FFFFFF" />
        <path d="M100 64V44m0 0a8 8 0 1 0 0-16 8 8 0 1 0 0 16z" stroke="#6FE0BF" strokeWidth="5" fill="#6FE0BF" />
        <path d="M18 38h10M18 46h10M44 26h14M44 34h14M44 42h14M74 44h8" stroke="#14295C" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'prepositions')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="34" y="22" width="52" height="34" rx="6" fill="#FFFFFF" />
        <circle cx="60" cy="14" r="7" fill="#FF7A66" />
        <circle cx="60" cy="40" r="7" fill="#FFD36E" />
        <circle cx="60" cy="68" r="7" fill="#6FE0BF" />
        <circle cx="20" cy="40" r="7" fill="#6FE0BF" opacity=".7" />
        <circle cx="100" cy="40" r="7" fill="#FF7A66" opacity=".7" />
      </svg>
    );
  if (art === 'chores')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="64" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <path d="M30 10v38" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M18 48h24l4 16H14z" fill="#FFD36E" />
        <path d="M20 54v8M26 54v8M32 54v8M38 54v8" stroke="#14295C" strokeOpacity=".4" strokeWidth="2" />
        <path d="M64 34h40l-4 30H68z" fill="#FFFFFF" />
        <circle cx="76" cy="28" r="7" fill="#6FE0BF" />
        <circle cx="88" cy="24" r="5" fill="#6FE0BF" opacity=".7" />
        <circle cx="96" cy="30" r="4" fill="#6FE0BF" opacity=".5" />
      </svg>
    );
  if (art === 'can')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="40" r="24" fill="#6FE0BF" />
        <path d="M27 40l8 8 15-16" stroke="#14295C" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="88" cy="40" r="18" fill="#FFFFFF" />
        <path d="M81 33l14 14M95 33L81 47" stroke="#FF7A66" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'past')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="58" cy="40" r="26" fill="#FFFFFF" />
        <path d="M58 24v16l-10 8" stroke="#14295C" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 26a38 38 0 0 1 10-12" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M22 16l2 10 10-2" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="90" y="46" width="22" height="22" rx="5" fill="#FF7A66" />
        <path d="M95 57h12" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'restaurant')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="62" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <ellipse cx="60" cy="50" rx="30" ry="10" fill="#FFFFFF" />
        <ellipse cx="60" cy="48" rx="18" ry="5" fill="#FFD36E" />
        <path d="M18 18v24M14 18v10a4 4 0 0 0 8 0V18M18 42v18" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M102 18c-6 4-6 16 0 20v22" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="60" cy="22" r="8" fill="#FF7A66" />
      </svg>
    );
  if (art === 'kitchen')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="64" width="104" height="5" rx="2.5" fill="#14295C" opacity=".25" />
        <path d="M24 36h48v18a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10z" fill="#FFFFFF" />
        <path d="M18 36h60M72 42h10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M38 28q4-6 0-12M50 28q4-6 0-12M62 28q4-6 0-12" stroke="#6FE0BF" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M96 14v50" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="96" cy="18" rx="6" ry="9" fill="#FFD36E" />
      </svg>
    );
  if (art === 'cash')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="12" y="22" width="62" height="36" rx="6" fill="#6FE0BF" />
        <circle cx="43" cy="40" r="10" fill="#FFFFFF" opacity=".8" />
        <path d="M43 34v12M40 37h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5" stroke="#14295C" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="90" cy="50" r="14" fill="#FFD36E" />
        <circle cx="98" cy="30" r="10" fill="#FFD36E" opacity=".8" />
        <circle cx="90" cy="50" r="8" fill="none" stroke="#14295C" strokeOpacity=".35" strokeWidth="2" />
      </svg>
    );
  if (art === 'care')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="26" width="26" height="40" rx="8" fill="#FFFFFF" />
        <rect x="22" y="16" width="14" height="10" rx="3" fill="#6FE0BF" />
        <path d="M22 44h14" stroke="#FF7A66" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 64l30-44" stroke="#FFD36E" strokeWidth="6" strokeLinecap="round" />
        <path d="M84 16l12 8-6 8-12-8z" fill="#FFFFFF" />
        <circle cx="100" cy="54" r="6" fill="#6FE0BF" opacity=".7" />
        <circle cx="108" cy="44" r="4" fill="#6FE0BF" opacity=".5" />
      </svg>
    );
  if (art === 'directions')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M60 70V14" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <path d="M60 18h34l10 8-10 8H60z" fill="#FFD36E" />
        <path d="M60 38H26l-10 8 10 8h34z" fill="#6FE0BF" />
        <path d="M70 26h20M30 46h20" stroke="#14295C" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
        <rect x="48" y="68" width="24" height="4" rx="2" fill="#14295C" opacity=".3" />
      </svg>
    );
  if (art === 'cake')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="66" width="104" height="4" rx="2" fill="#14295C" opacity=".25" />
        <rect x="28" y="42" width="64" height="24" rx="6" fill="#FFFFFF" />
        <path d="M28 50q8 6 16 0t16 0 16 0 16 0" stroke="#FF7A66" strokeWidth="4" fill="none" />
        <path d="M44 42V28M60 42V26M76 42V28" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 22q3-4 0-8-3 4 0 8zM60 20q3-4 0-8-3 4 0 8zM76 22q3-4 0-8-3 4 0 8z" fill="#FF7A66" />
        <circle cx="16" cy="24" r="3" fill="#6FE0BF" /><circle cx="104" cy="18" r="3" fill="#FFD36E" /><circle cx="102" cy="40" r="2.5" fill="#6FE0BF" />
      </svg>
    );
  if (art === 'dodoes')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="20" width="40" height="40" rx="10" fill="#FFFFFF" />
        <text x="34" y="47" textAnchor="middle" fontSize="18" fontWeight="800" fill="#14295C">do</text>
        <rect x="64" y="20" width="44" height="40" rx="10" fill="#6FE0BF" />
        <text x="86" y="47" textAnchor="middle" fontSize="16" fontWeight="800" fill="#14295C">does</text>
        <circle cx="60" cy="68" r="4" fill="#FFD36E" />
      </svg>
    );
  if (art === 'now')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="46" cy="40" r="24" fill="#FFFFFF" />
        <path d="M46 26v14h10" stroke="#14295C" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M80 30h26M80 40h20M80 50h26" stroke="#6FE0BF" strokeWidth="4" strokeLinecap="round" />
        <circle cx="74" cy="18" r="5" fill="#FF7A66" />
      </svg>
    );
  if (art === 'plans')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="18" width="52" height="46" rx="6" fill="#FFFFFF" />
        <rect x="16" y="18" width="52" height="12" rx="6" fill="#FF7A66" />
        <path d="M28 42l6 6 12-12" stroke="#14295C" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M78 52c10-2 16-10 20-24" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="4 6" />
        <path d="M92 24l8 2-2 8" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'compare')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="64" width="104" height="4" rx="2" fill="#14295C" opacity=".25" />
        <rect x="22" y="44" width="18" height="20" rx="3" fill="#FFFFFF" />
        <rect x="50" y="30" width="18" height="34" rx="3" fill="#6FE0BF" />
        <rect x="78" y="14" width="18" height="50" rx="3" fill="#FFD36E" />
        <circle cx="87" cy="8" r="4" fill="#FF7A66" />
      </svg>
    );
  if (art === 'mobile')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="40" y="10" width="34" height="60" rx="7" fill="#FFFFFF" />
        <rect x="45" y="18" width="24" height="40" rx="2" fill="#6FE0BF" />
        <circle cx="57" cy="64" r="2.5" fill="#14295C" />
        <path d="M84 30a14 14 0 0 1 0 20M90 24a22 22 0 0 1 0 32" stroke="#FFD36E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <rect x="16" y="28" width="18" height="12" rx="5" fill="#FF7A66" />
      </svg>
    );
  if (art === 'movies')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="22" width="62" height="40" rx="6" fill="#FFFFFF" />
        <path d="M38 32v20l16-10z" fill="#FF7A66" />
        <path d="M86 26v28" stroke="#6FE0BF" strokeWidth="4" strokeLinecap="round" />
        <circle cx="96" cy="54" r="7" fill="#6FE0BF" />
        <path d="M86 26l14 4" stroke="#6FE0BF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'airport')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 46l84-22c6-2 10 4 4 8L66 52l-8 16-6-2 2-12-18 6-6 8-5-2 3-10z" fill="#FFFFFF" />
        <rect x="8" y="68" width="104" height="4" rx="2" fill="#14295C" opacity=".25" />
        <circle cx="96" cy="58" r="6" fill="#FFD36E" />
      </svg>
    );
  if (art === 'meet')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="30" r="12" fill="#FFFFFF" />
        <path d="M18 66a20 20 0 0 1 40 0z" fill="#FFFFFF" />
        <circle cx="82" cy="30" r="12" fill="#6FE0BF" />
        <path d="M62 66a20 20 0 0 1 40 0z" fill="#6FE0BF" />
        <path d="M54 14h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-6l-6 4z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'didyou')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="18" width="58" height="38" rx="10" fill="#FFFFFF" />
        <path d="M30 56l-6 12 16-12" fill="#FFFFFF" />
        <text x="43" y="43" textAnchor="middle" fontSize="22" fontWeight="800" fill="#14295C">?</text>
        <path d="M86 26a16 16 0 1 0 6 12" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M84 18l2 8 8-2" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'some')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M20 34h44l-6 32H26z" fill="#FFFFFF" />
        <circle cx="32" cy="30" r="7" fill="#FF7A66" />
        <circle cx="44" cy="26" r="7" fill="#FFD36E" />
        <circle cx="54" cy="31" r="7" fill="#6FE0BF" />
        <rect x="78" y="40" width="10" height="26" rx="2" fill="#FFFFFF" opacity=".6" />
        <rect x="92" y="28" width="10" height="38" rx="2" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'polite')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="20" width="56" height="34" rx="10" fill="#FFFFFF" />
        <path d="M30 54l-4 12 14-12" fill="#FFFFFF" />
        <path d="M30 37h28M30 45h18" stroke="#14295C" strokeOpacity=".5" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M96 30c-4-8-16-4-12 6l12 12 12-12c4-10-8-14-12-6z" fill="#FF7A66" />
      </svg>
    );
  if (art === 'should')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="40" cy="36" r="20" fill="#FFD36E" />
        <path d="M34 58h12M35 64h10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 24v10" stroke="#14295C" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
        <rect x="74" y="22" width="34" height="34" rx="6" fill="#FFFFFF" />
        <path d="M82 39l6 6 12-12" stroke="#6FE0BF" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'help')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="46" cy="40" r="26" fill="#FFFFFF" />
        <path d="M40 26h12v8h8v12h-8v8H40v-8h-8V34h8z" fill="#FF7A66" />
        <path d="M86 24l8-6M90 40h10M86 56l8 6" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'holidays')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M40 12l20 30H48l14 20H18l14-20H20z" fill="#6FE0BF" />
        <rect x="36" y="62" width="8" height="8" fill="#8a6040" />
        <circle cx="40" cy="10" r="4" fill="#FFD36E" />
        <rect x="74" y="40" width="30" height="26" rx="3" fill="#FF7A66" />
        <path d="M89 40v26M74 50h30" stroke="#FFD36E" strokeWidth="3.5" />
        <path d="M89 40c-6-8-14-2-6 0M89 40c6-8 14-2 6 0" stroke="#FFD36E" strokeWidth="3" fill="none" />
      </svg>
    );
  if (art === 'repair')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M30 18a14 14 0 0 0 18 18l30 30 8-8-30-30a14 14 0 0 0-18-18l8 8-4 4z" fill="#FFFFFF" />
        <circle cx="96" cy="28" r="6" fill="#6FE0BF" />
        <path d="M96 38c0 6-6 10-6 14a6 6 0 0 0 12 0c0-4-6-8-6-14z" fill="#6FE0BF" />
      </svg>
    );
  if (art === 'opinion')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="12" y="18" width="46" height="30" rx="10" fill="#FFFFFF" />
        <path d="M24 48l-4 10 12-10" fill="#FFFFFF" />
        <rect x="62" y="32" width="46" height="30" rx="10" fill="#6FE0BF" />
        <path d="M96 62l4 10-12-10" fill="#6FE0BF" />
        <path d="M26 33l5 5 9-9" stroke="#14295C" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M78 47h14" stroke="#14295C" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'ever')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="40" cy="40" r="24" fill="#FFFFFF" />
        <path d="M24 40h32M40 18c-8 8-8 36 0 44M40 18c8 8 8 36 0 44" stroke="#6FE0BF" strokeWidth="3" fill="none" />
        <path d="M74 50l10-22 10 22-10-6z" fill="#FFD36E" />
        <circle cx="100" cy="24" r="4" fill="#FF7A66" />
      </svg>
    );
  if (art === 'will')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M20 58l18-30 14 18 10-12 18 24z" fill="#FFFFFF" />
        <circle cx="94" cy="24" r="12" fill="#FFD36E" />
        <path d="M94 6v4M94 38v4M76 24h4M108 24h4" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round" />
        <rect x="8" y="62" width="104" height="4" rx="2" fill="#14295C" opacity=".25" />
      </svg>
    );
  if (art === 'connect')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="26" cy="40" r="14" fill="#FFFFFF" />
        <circle cx="94" cy="40" r="14" fill="#6FE0BF" />
        <path d="M40 40h40" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round" />
        <circle cx="60" cy="40" r="7" fill="#FF7A66" />
      </svg>
    );
  if (art === 'pharmacy')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="28" width="44" height="22" rx="11" fill="#FFFFFF" />
        <path d="M38 28v22" stroke="#14295C" strokeOpacity=".3" strokeWidth="2" />
        <rect x="16" y="28" width="22" height="22" rx="11" fill="#FF7A66" />
        <path d="M84 20h12v12h12v12H96v12H84V44H72V32h12z" fill="#6FE0BF" />
      </svg>
    );
  if (art === 'bank')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M60 10l40 18H20z" fill="#FFFFFF" />
        <rect x="26" y="32" width="8" height="26" fill="#FFFFFF" />
        <rect x="46" y="32" width="8" height="26" fill="#FFFFFF" />
        <rect x="66" y="32" width="8" height="26" fill="#FFFFFF" />
        <rect x="86" y="32" width="8" height="26" fill="#FFFFFF" />
        <rect x="18" y="60" width="84" height="8" rx="2" fill="#FFD36E" />
      </svg>
    );
  if (art === 'delivery')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="24" width="44" height="38" rx="4" fill="#FFD36E" />
        <path d="M16 36h44M38 24v12" stroke="#8a6040" strokeWidth="3" />
        <path d="M72 30h20l12 14v14H72z" fill="#FFFFFF" />
        <circle cx="80" cy="62" r="6" fill="#14295C" />
        <circle cx="98" cy="62" r="6" fill="#14295C" />
      </svg>
    );
  if (art === 'rent')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 40l26-22 26 22v26H14z" fill="#FFFFFF" />
        <rect x="32" y="48" width="14" height="18" fill="#6FE0BF" />
        <circle cx="88" cy="32" r="10" fill="none" stroke="#FFD36E" strokeWidth="5" />
        <path d="M88 42v24M88 56h8M88 64h6" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'healthy')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="44" r="20" fill="#FF7A66" />
        <path d="M38 24c0-8 6-12 12-12-2 6-6 10-12 12z" fill="#6FE0BF" />
        <path d="M38 24v-6" stroke="#8a6040" strokeWidth="3" strokeLinecap="round" />
        <path d="M74 44h8l6-14 8 28 6-14h8" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'wasdoing')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="40" cy="40" r="22" fill="#FFFFFF" />
        <path d="M40 26v14l-9 6" stroke="#14295C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M18 40a22 22 0 0 1 6-15" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M74 40h18M86 32l8 8-8 8" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M100 26l6 6M106 26l-6 6" stroke="#FF7A66" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'edving')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="36" cy="40" r="20" fill="#FFD36E" />
        <path d="M28 36h4M40 36h4M30 50h12" stroke="#8a6040" strokeWidth="3" strokeLinecap="round" />
        <rect x="68" y="22" width="40" height="36" rx="6" fill="#FFFFFF" />
        <path d="M76 34h24M76 42h24M76 50h14" stroke="#7a8bb8" strokeWidth="3" strokeLinecap="round" />
        <path d="M58 40h6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'calendar')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="24" y="16" width="56" height="52" rx="6" fill="#FFFFFF" />
        <rect x="24" y="16" width="56" height="14" rx="6" fill="#FF7A66" />
        <path d="M36 12v10M68 12v10" stroke="#14295C" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 48l6 6 12-12" stroke="#2f8a5e" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="94" cy="50" r="14" fill="#FFD36E" />
        <path d="M94 42v8l5 3" stroke="#8a6040" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'car')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 50l8-16a6 6 0 0 1 5-3h34a6 6 0 0 1 5 3l8 16z" fill="#FF7A66" />
        <rect x="10" y="48" width="70" height="12" rx="4" fill="#FF7A66" />
        <path d="M28 46l5-10h11v10zM50 46V36h10l5 10z" fill="#FFFFFF" opacity=".85" />
        <circle cx="28" cy="62" r="7" fill="#14295C" />
        <circle cx="62" cy="62" r="7" fill="#14295C" />
        <rect x="92" y="24" width="16" height="38" rx="3" fill="#FFFFFF" />
        <rect x="95" y="28" width="10" height="8" rx="1" fill="#FFD36E" />
        <path d="M108 40h4v16" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'grocery')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 20h10l8 30h40l6-22H28" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="60" r="5" fill="#FFFFFF" />
        <circle cx="66" cy="60" r="5" fill="#FFFFFF" />
        <circle cx="46" cy="26" r="8" fill="#FF7A66" />
        <rect x="56" y="14" width="10" height="20" rx="3" fill="#6FE0BF" />
        <path d="M92 52a12 12 0 0 1 12-26c-2 10 0 18-12 26z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'beach')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="92" cy="20" r="10" fill="#FFD36E" />
        <path d="M44 22a26 18 0 0 1 52 0z" fill="#FF7A66" transform="rotate(-10 70 22)" />
        <path d="M68 20L58 62" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <path d="M6 58c10-6 18 6 28 0s18 6 28 0 18 6 28 0 18 6 28 0" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M6 70h108" stroke="#FFE3A8" strokeWidth="8" strokeLinecap="round" />
      </svg>
    );
  if (art === 'kids')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="42" cy="28" r="12" fill="#FFD36E" />
        <path d="M24 66a18 18 0 0 1 36 0z" fill="#FFFFFF" />
        <circle cx="78" cy="38" r="9" fill="#FFD36E" />
        <path d="M64 66a14 14 0 0 1 28 0z" fill="#FF7A66" />
        <path d="M100 20l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'vet')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <ellipse cx="42" cy="50" rx="14" ry="12" fill="#FFFFFF" />
        <circle cx="26" cy="32" r="6" fill="#FFFFFF" />
        <circle cx="38" cy="24" r="6" fill="#FFFFFF" />
        <circle cx="52" cy="24" r="6" fill="#FFFFFF" />
        <circle cx="62" cy="34" r="6" fill="#FFFFFF" />
        <rect x="80" y="28" width="28" height="28" rx="6" fill="#FF7A66" />
        <path d="M94 34v16M86 42h16" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'adverbs')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 30h26M8 40h30M14 50h22" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity=".7" />
        <circle cx="60" cy="40" r="16" fill="#FFD36E" />
        <path d="M54 38h4M64 38h4M55 46c3 3 7 3 10 0" stroke="#8a6040" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M86 52c4-12 10-12 14 0s10 12 14 0" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'enough')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M22 22h24l-3 42H25z" fill="#FFFFFF" opacity=".35" />
        <path d="M24 40h20l-1.5 24H25.5z" fill="#6FE0BF" />
        <path d="M70 22h24l-3 42H73z" fill="#FF7A66" />
        <path d="M66 20c4 6 10-4 14 2s10-4 16 0" stroke="#FF7A66" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M54 44h6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'already')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="18" y="18" width="50" height="46" rx="6" fill="#FFFFFF" />
        <path d="M26 32l5 5 9-9M26 50l5 5 9-9" stroke="#2f8a5e" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M46 33h14M46 51h14" stroke="#7a8bb8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="92" cy="40" r="16" fill="#FFD36E" />
        <path d="M92 31v9h7" stroke="#8a6040" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'packs')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M22 26h10v6l4 6v26H18V38l4-6z" fill="#6FE0BF" />
        <rect x="23" y="20" width="8" height="6" rx="1" fill="#FFFFFF" />
        <rect x="44" y="38" width="18" height="26" rx="4" fill="#FF7A66" />
        <path d="M44 44h18M44 58h18" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M70 30l8-8h20v42H70z" fill="#FFFFFF" />
        <path d="M78 22v8h20" stroke="#d6dcef" strokeWidth="2" fill="none" />
        <rect x="76" y="40" width="16" height="10" rx="2" fill="#FFD36E" />
      </svg>
    );
  if (art === 'salon')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="30" cy="54" r="8" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <circle cx="52" cy="54" r="8" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <path d="M34 47l26-32M48 47L22 15" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <rect x="82" y="34" width="12" height="30" rx="3" fill="#FF7A66" />
        <rect x="84" y="20" width="8" height="14" rx="2" fill="#FFD36E" />
      </svg>
    );
  if (art === 'hotel')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 52a26 26 0 0 1 52 0z" fill="#FFD36E" />
        <rect x="10" y="52" width="60" height="6" rx="3" fill="#FFFFFF" />
        <circle cx="40" cy="22" r="4" fill="#FFD36E" />
        <rect x="80" y="20" width="28" height="40" rx="4" fill="#FFFFFF" />
        <path d="M88 32h12M88 42h12" stroke="#FF7A66" strokeWidth="3" strokeLinecap="round" />
        <circle cx="94" cy="52" r="3" fill="#FF7A66" />
      </svg>
    );
  if (art === 'invite')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="22" width="54" height="38" rx="4" fill="#FFFFFF" />
        <path d="M16 26l27 18 27-18" stroke="#d6dcef" strokeWidth="3" fill="none" />
        <path d="M43 50c-6-5-8-8-5-11 2-2 5-1 5 1 0-2 3-3 5-1 3 3 1 6-5 11z" fill="#FF7A66" />
        <path d="M86 58l8-30 8 30z" fill="#FFD36E" />
        <circle cx="94" cy="24" r="3" fill="#6FE0BF" />
        <circle cx="82" cy="34" r="2.5" fill="#FFFFFF" />
        <circle cx="108" cy="40" r="2.5" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'laptop')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="26" y="16" width="56" height="36" rx="4" fill="#FFFFFF" />
        <rect x="31" y="21" width="46" height="26" rx="2" fill="#14295C" opacity=".85" />
        <path d="M16 56h76l-6 8H22z" fill="#FFFFFF" />
        <rect x="44" y="30" width="20" height="12" rx="2" fill="#FFD36E" />
        <path d="M49 30v-3a5 5 0 0 1 10 0v3" stroke="#FFD36E" strokeWidth="3" fill="none" />
        <circle cx="100" cy="30" r="8" fill="#6FE0BF" />
      </svg>
    );
  if (art === 'since')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="22" cy="40" r="8" fill="#FFD36E" />
        <path d="M30 40h58" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 8" />
        <circle cx="96" cy="40" r="14" fill="#FFFFFF" />
        <path d="M96 32v8l6 4" stroke="#14295C" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'gym')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="26" width="10" height="28" rx="3" fill="#FF7A66" />
        <rect x="28" y="31" width="8" height="18" rx="2" fill="#FFFFFF" />
        <rect x="36" y="38" width="48" height="5" rx="2.5" fill="#FFFFFF" />
        <rect x="84" y="31" width="8" height="18" rx="2" fill="#FFFFFF" />
        <rect x="94" y="26" width="10" height="28" rx="3" fill="#FF7A66" />
      </svg>
    );
  if (art === 'smalltalk')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 18h46a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H32l-10 8v-8h-8a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z" fill="#FFFFFF" />
        <path d="M60 34h40a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-4v8l-10-8H60a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z" fill="#FFD36E" />
        <circle cx="26" cy="33" r="3" fill="#7a8bb8" /><circle cx="37" cy="33" r="3" fill="#7a8bb8" /><circle cx="48" cy="33" r="3" fill="#7a8bb8" />
      </svg>
    );
  if (art === 'garden')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M30 50h28l-4 16H34z" fill="#FF7A66" />
        <path d="M44 50V28" stroke="#6FE0BF" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 38c-10 0-14-8-14-12 8 0 14 4 14 12zM44 32c8 0 12-8 12-12-8 0-12 4-12 12z" fill="#6FE0BF" />
        <path d="M76 30h18l6 8-6 4H80z" fill="#FFFFFF" />
        <path d="M100 38c2 4 4 4 6 2M102 44c2 3 4 3 5 1" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'ifclause')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M18 40a12 12 0 0 1 12-12 16 16 0 0 1 30 4 9 9 0 0 1 0 18H22a8 8 0 0 1-4-10z" fill="#FFFFFF" />
        <path d="M28 56l-3 7M40 56l-3 7M52 56l-3 7" stroke="#6FE0BF" strokeWidth="3" strokeLinecap="round" />
        <path d="M72 40h12M80 34l6 6-6 6" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M92 52l12-14 12 14z" fill="#FFD36E" />
        <rect x="96" y="52" width="16" height="12" fill="#FFD36E" />
      </svg>
    );
  if (art === 'returns')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M20 30h40l-4 34H24z" fill="#FFFFFF" />
        <path d="M30 30a10 10 0 0 1 20 0" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <path d="M78 30a18 18 0 1 1-4 20" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M70 22l8 8-10 4" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'measure')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="12" y="44" width="76" height="16" rx="3" fill="#FFD36E" />
        <path d="M22 44v8M32 44v5M42 44v8M52 44v5M62 44v8M72 44v5M82 44v8" stroke="#8a6040" strokeWidth="2" />
        <rect x="92" y="18" width="16" height="42" rx="3" fill="#FFFFFF" />
        <path d="M96 26h8M96 34h6M96 42h8M96 50h6" stroke="#7a8bb8" strokeWidth="2" />
      </svg>
    );
  if (art === 'neighbors')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="30" y="12" width="60" height="56" rx="3" fill="#FFFFFF" />
        <rect x="38" y="20" width="12" height="10" rx="1" fill="#FFD36E" />
        <rect x="70" y="20" width="12" height="10" rx="1" fill="#7a8bb8" />
        <rect x="38" y="38" width="12" height="10" rx="1" fill="#7a8bb8" />
        <rect x="70" y="38" width="12" height="10" rx="1" fill="#FFD36E" />
        <rect x="54" y="52" width="12" height="16" rx="1" fill="#FF7A66" />
      </svg>
    );
  if (art === 'usedto')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="18" width="40" height="44" rx="3" fill="#FFFFFF" transform="rotate(-6 34 40)" />
        <rect x="20" y="24" width="28" height="24" fill="#d6c3a0" transform="rotate(-6 34 40)" />
        <circle cx="34" cy="34" r="6" fill="#8a6040" transform="rotate(-6 34 40)" />
        <path d="M66 40h14M74 34l6 6-6 6" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="88" y="22" width="20" height="36" rx="4" fill="#FFD36E" />
        <circle cx="98" cy="52" r="2" fill="#8a6040" />
      </svg>
    );
  if (art === 'passive')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="18" y="30" width="44" height="34" rx="3" fill="#FFD36E" />
        <path d="M18 30l22-14 22 14" fill="#FF7A66" />
        <rect x="34" y="46" width="12" height="18" fill="#8a6040" />
        <rect x="76" y="26" width="34" height="22" rx="4" fill="#FFFFFF" />
        <path d="M76 37h34" stroke="#2f8a5e" strokeWidth="4" />
        <path d="M76 30h34" stroke="#FFD36E" strokeWidth="3" />
      </svg>
    );
  if (art === 'phrasal')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="28" width="40" height="24" rx="12" fill="#FFFFFF" />
        <circle cx="42" cy="40" r="9" fill="#6FE0BF" />
        <rect x="66" y="28" width="40" height="24" rx="12" fill="#FFFFFF" opacity=".5" />
        <circle cx="78" cy="40" r="9" fill="#FFFFFF" />
        <path d="M38 16h8M42 12v8" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'brazil')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="20" y="16" width="80" height="50" rx="4" fill="#2f9a5e" />
        <path d="M60 22l34 19-34 19-34-19z" fill="#FFD36E" />
        <circle cx="60" cy="41" r="12" fill="#1f3f8a" />
        <path d="M49 38c8-3 16-2 23 3" stroke="#FFFFFF" strokeWidth="2" fill="none" />
      </svg>
    );
  if (art === 'taxi')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="48" y="16" width="22" height="8" rx="2" fill="#FFFFFF" />
        <path d="M24 46l8-16a6 6 0 0 1 5-3h44a6 6 0 0 1 5 3l8 16z" fill="#FFD36E" />
        <rect x="18" y="44" width="82" height="14" rx="4" fill="#FFD36E" />
        <path d="M38 42l5-10h13v10zM62 42V32h13l5 10z" fill="#FFFFFF" opacity=".85" />
        <circle cx="36" cy="60" r="7" fill="#14295C" />
        <circle cx="82" cy="60" r="7" fill="#14295C" />
        <path d="M18 51h82" stroke="#14295C" strokeWidth="2" strokeDasharray="4 4" />
      </svg>
    );
  if (art === 'museum')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M24 30l36-16 36 16z" fill="#FFFFFF" />
        <rect x="28" y="32" width="64" height="4" fill="#FFFFFF" />
        <rect x="32" y="38" width="7" height="22" fill="#FFFFFF" />
        <rect x="50" y="38" width="7" height="22" fill="#FFFFFF" />
        <rect x="64" y="38" width="7" height="22" fill="#FFFFFF" />
        <rect x="82" y="38" width="7" height="22" fill="#FFFFFF" />
        <rect x="24" y="60" width="72" height="6" rx="2" fill="#FFD36E" />
      </svg>
    );
  if (art === 'sleep')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M54 16a24 24 0 1 0 22 34A20 20 0 0 1 54 16z" fill="#FFD36E" />
        <path d="M82 20h12l-12 14h12" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M96 40h8l-8 9h8" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="22" r="2" fill="#FFFFFF" />
        <circle cx="16" cy="44" r="1.5" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'texting')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="40" y="10" width="40" height="62" rx="7" fill="#FFFFFF" />
        <rect x="45" y="18" width="30" height="46" rx="2" fill="#e6f8f1" />
        <rect x="48" y="22" width="20" height="8" rx="4" fill="#6FE0BF" />
        <rect x="52" y="34" width="20" height="8" rx="4" fill="#FFD36E" />
        <rect x="48" y="46" width="16" height="8" rx="4" fill="#6FE0BF" />
        <path d="M88 26c4 0 8 3 8 8M88 18c9 0 16 7 16 16" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'superlative')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="50" width="24" height="22" rx="3" fill="#FFFFFF" opacity=".6" />
        <rect x="48" y="30" width="24" height="42" rx="3" fill="#FFD36E" />
        <rect x="82" y="42" width="24" height="30" rx="3" fill="#FFFFFF" opacity=".8" />
        <path d="M60 8l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'someone')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="40" cy="30" r="11" fill="#FFFFFF" />
        <path d="M20 70c0-13 9-22 20-22s20 9 20 22z" fill="#FFFFFF" />
        <circle cx="80" cy="30" r="11" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="4 4" />
        <path d="M60 70c0-13 9-22 20-22s20 9 20 22" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="4 4" />
        <text x="96" y="20" fontSize="16" fontWeight="700" fill="#FFD36E">?</text>
      </svg>
    );
  if (art === 'verbing')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="26" width="40" height="28" rx="8" fill="#FFFFFF" />
        <text x="22" y="45" fontSize="14" fontWeight="700" fill="#2f3f8f">-ing</text>
        <rect x="66" y="26" width="40" height="28" rx="8" fill="#FFD36E" />
        <text x="76" y="45" fontSize="14" fontWeight="700" fill="#2f3f8f">to</text>
      </svg>
    );
  if (art === 'said')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 16h56a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H36l-12 10v-10h-10a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z" fill="#FFFFFF" />
        <rect x="18" y="27" width="40" height="5" rx="2.5" fill="#c9d3ef" />
        <rect x="18" y="37" width="28" height="5" rx="2.5" fill="#c9d3ef" />
        <path d="M84 40h22a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6h-4v8l-9-8h-9a6 6 0 0 1-6-6V46a6 6 0 0 1 6-6z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'wedding')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="48" cy="44" r="16" fill="none" stroke="#FFD36E" strokeWidth="6" />
        <circle cx="72" cy="44" r="16" fill="none" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M60 10c-4-6-13-2-10 5l10 9 10-9c3-7-6-11-10-5z" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'laundry')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="30" y="10" width="60" height="62" rx="8" fill="#FFFFFF" />
        <rect x="36" y="16" width="20" height="6" rx="3" fill="#c9d3ef" />
        <circle cx="80" cy="19" r="3" fill="#FFD36E" />
        <circle cx="60" cy="47" r="18" fill="#cfe6f7" stroke="#9fb6d9" strokeWidth="3" />
        <path d="M46 50c6-5 10 4 16-1s10 3 14-1" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'train')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="28" y="12" width="64" height="50" rx="12" fill="#FFFFFF" />
        <rect x="36" y="20" width="21" height="16" rx="3" fill="#cfe6f7" />
        <rect x="63" y="20" width="21" height="16" rx="3" fill="#cfe6f7" />
        <circle cx="42" cy="50" r="4" fill="#FFD36E" />
        <circle cx="78" cy="50" r="4" fill="#FFD36E" />
        <path d="M36 62l-8 10M84 62l8 10M20 72h80" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'market')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 30l8-16h76l8 16z" fill="#FFFFFF" />
        <path d="M14 30h18v4a9 9 0 0 1-18 0zM50 30h20v4a10 10 0 0 1-20 0zM88 30h18v4a9 9 0 0 1-18 0z" fill="#FFD36E" />
        <rect x="20" y="40" width="80" height="32" rx="3" fill="#FFFFFF" opacity=".85" />
        <circle cx="36" cy="54" r="7" fill="#ff8a5c" />
        <circle cx="54" cy="56" r="6" fill="#7bc96f" />
        <circle cx="72" cy="54" r="7" fill="#FFD36E" />
        <circle cx="88" cy="56" r="6" fill="#ff8a5c" />
      </svg>
    );
  if (art === 'myself')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="60" cy="40" r="28" fill="none" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="60" cy="32" r="9" fill="#FFFFFF" />
        <path d="M44 58c2-9 8-14 16-14s14 5 16 14" fill="#FFFFFF" />
        <path d="M94 16l8-8M98 24h10" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'wish')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M60 10l6 14 15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1z" fill="#FFD36E" />
        <path d="M30 70c10-10 20-14 30-14s20 4 30 14" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeDasharray="5 5" strokeLinecap="round" />
        <circle cx="22" cy="22" r="3" fill="#FFFFFF" />
        <circle cx="98" cy="30" r="2.5" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'timeline')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M12 42h96" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <circle cx="24" cy="42" r="7" fill="#FFFFFF" opacity=".6" />
        <circle cx="60" cy="42" r="10" fill="#FFD36E" />
        <circle cx="96" cy="42" r="7" fill="#FFFFFF" />
        <path d="M100 34l8 8-8 8" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'whatlike')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="12" y="14" width="56" height="42" rx="6" fill="#FFFFFF" />
        <path d="M18 48l14-16 10 10 8-6 12 12z" fill="#7bc96f" />
        <circle cx="54" cy="24" r="5" fill="#FFD36E" />
        <circle cx="88" cy="46" r="16" fill="none" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M99 57l10 10" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'bakery')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M22 56c0-18 17-30 38-30s38 12 38 30z" fill="#f2c27a" />
        <path d="M40 34l6 16M58 30l2 18M76 34l-4 16" stroke="#c98a3e" strokeWidth="3" strokeLinecap="round" />
        <rect x="16" y="56" width="88" height="8" rx="4" fill="#FFFFFF" />
        <path d="M86 14c0 4 4 4 4 8M96 12c0 4 4 4 4 8" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'post')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="18" y="18" width="70" height="46" rx="4" fill="#FFFFFF" />
        <path d="M18 22l35 24 35-24" stroke="#c9d3ef" strokeWidth="4" fill="none" />
        <rect x="76" y="10" width="26" height="30" rx="2" fill="#FFD36E" />
        <circle cx="89" cy="25" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
      </svg>
    );
  if (art === 'recipe')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M20 44h80c0 14-18 24-40 24S20 58 20 44z" fill="#FFFFFF" />
        <rect x="14" y="40" width="92" height="6" rx="3" fill="#FFD36E" />
        <path d="M44 32c0-6 6-6 6-12M60 32c0-6 6-6 6-12M76 32c0-6 6-6 6-12" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'teacher')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="12" width="70" height="44" rx="4" fill="#2f5a46" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M24 28h26M24 38h40" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <path d="M24 46l6 4 10-10" stroke="#FFD36E" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M92 34h16v30H92z" fill="#ff8a5c" />
        <path d="M100 34c0-6 3-8 6-10" stroke="#7bc96f" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'could')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="20" y="22" width="80" height="36" rx="18" fill="#FFFFFF" />
        <circle cx="38" cy="40" r="9" fill="#7bc96f" />
        <path d="M34 40l3 3 6-6" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <text x="54" y="45" fontSize="14" fontWeight="700" fill="#2f3f8f">could</text>
      </svg>
    );
  if (art === 'tags')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 18h60a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H38l-12 10V50H14a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#FFFFFF" />
        <rect x="16" y="30" width="40" height="5" rx="2.5" fill="#c9d3ef" />
        <circle cx="98" cy="40" r="16" fill="#FFD36E" />
        <text x="91" y="47" fontSize="20" fontWeight="700" fill="#2f3f8f">?</text>
      </svg>
    );
  if (art === 'maybe')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="44" cy="40" r="24" fill="#FFFFFF" />
        <path d="M44 16a24 24 0 0 1 0 48z" fill="#FFD36E" />
        <path d="M84 28c0-8 18-8 18 2 0 6-9 7-9 14" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="93" cy="54" r="3" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'dentist')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M42 14c8 0 12 4 18 4s10-4 18-4c12 0 16 12 12 26-3 10-6 26-12 26-5 0-6-16-12-16s-7 16-12 16c-6 0-9-16-12-26-4-14 0-26 12-26z" fill="#FFFFFF" />
        <path d="M50 26c-4 0-6 3-6 7" stroke="#cfe6f7" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M96 12l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'camping')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M60 14l38 52H22z" fill="#FFFFFF" />
        <path d="M60 30l14 36H46z" fill="#2f6a4a" opacity=".5" />
        <path d="M60 14V8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <path d="M14 66h92" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <circle cx="98" cy="18" r="7" fill="#FFD36E" />
      </svg>
    );
  if (art === 'video')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="14" width="92" height="52" rx="6" fill="#FFFFFF" />
        <rect x="20" y="20" width="38" height="18" rx="3" fill="#cfe6f7" />
        <rect x="62" y="20" width="38" height="18" rx="3" fill="#FFD36E" />
        <rect x="20" y="42" width="38" height="18" rx="3" fill="#c9d3ef" />
        <rect x="62" y="42" width="38" height="18" rx="3" fill="#7bc96f" />
      </svg>
    );
  if (art === 'bills')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M30 10h48l12 12v50H30z" fill="#FFFFFF" />
        <path d="M78 10v12h12" fill="#c9d3ef" />
        <path d="M40 30h30M40 40h40M40 50h22" stroke="#c9d3ef" strokeWidth="4" strokeLinecap="round" />
        <circle cx="88" cy="60" r="12" fill="#FFD36E" />
        <path d="M88 53v14M84 57h6a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h6" stroke="#8a5a2f" strokeWidth="2" fill="none" />
      </svg>
    );
  if (art === 'thanks')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M60 66C36 50 22 38 22 26c0-8 6-14 14-14 10 0 16 8 24 16 8-8 14-16 24-16 8 0 14 6 14 14 0 12-14 24-38 40z" fill="#FFFFFF" />
        <path d="M100 10l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFD36E" />
        <path d="M14 14l2 4 4 1-3 2 1 4-4-2-4 2 1-4-3-2 4-1z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'perfect')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="60" cy="40" r="26" fill="#FFFFFF" />
        <path d="M60 22v18l12 8" stroke="#2f3f8f" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M92 18l6 6 12-12" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (art === 'who')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="30" cy="30" r="9" fill="#FFFFFF" />
        <path d="M14 60c0-10 7-16 16-16s16 6 16 16z" fill="#FFFFFF" />
        <path d="M50 40h22" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round" />
        <path d="M66 32l8 8-8 8" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="80" y="24" width="28" height="32" rx="4" fill="#FFFFFF" />
        <path d="M86 34h16M86 42h12" stroke="#c9d3ef" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'both')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="44" cy="40" r="22" fill="#FFFFFF" opacity=".85" />
        <circle cx="76" cy="40" r="22" fill="#FFD36E" opacity=".85" />
        <path d="M60 25a22 22 0 0 1 0 30a22 22 0 0 1 0-30z" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'theater')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 12h92v10H14z" fill="#FFD36E" />
        <path d="M14 22c10 0 18 20 18 44H14zM106 22c-10 0-18 20-18 44h18z" fill="#FFFFFF" />
        <circle cx="50" cy="46" r="9" fill="#FFFFFF" opacity=".8" />
        <circle cx="70" cy="46" r="9" fill="#FFFFFF" opacity=".8" />
      </svg>
    );
  if (art === 'hospital')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="22" y="18" width="76" height="52" rx="4" fill="#FFFFFF" />
        <rect x="52" y="26" width="16" height="36" rx="2" fill="#ff6b6b" />
        <rect x="42" y="36" width="36" height="16" rx="2" fill="#ff6b6b" />
        <path d="M14 70h92" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'interview')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="22" width="40" height="34" rx="6" fill="#FFFFFF" />
        <path d="M36 22v-6h-8v6" stroke="#FFFFFF" strokeWidth="3" fill="none" />
        <path d="M16 36h40" stroke="#c9d3ef" strokeWidth="3" />
        <circle cx="86" cy="28" r="10" fill="#FFFFFF" />
        <path d="M70 62c0-10 7-18 16-18s16 8 16 18z" fill="#FFFFFF" />
        <path d="M84 46l2 8 2-8z" fill="#FFD36E" />
      </svg>
    );
  if (art === 'storm')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M30 40a14 14 0 0 1 4-27 20 20 0 0 1 38-2 14 14 0 0 1 16 29z" fill="#FFFFFF" />
        <path d="M62 42l-10 14h10l-8 16 18-20H62l8-10z" fill="#FFD36E" />
        <path d="M36 48l-4 10M44 50l-4 10M84 48l-4 10" stroke="#cfe6f7" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'complain')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 14h64a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H40l-14 12V54H14a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z" fill="#FFFFFF" />
        <text x="40" y="43" fontSize="22" fontWeight="700" fill="#d9534f">!</text>
        <circle cx="98" cy="50" r="14" fill="#FFD36E" />
        <path d="M91 50l5 5 9-10" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'metoo') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="42" cy="34" r="12" fill="#FFFFFF"/><circle cx="78" cy="34" r="12" fill="#FFFFFF"/><path d="M26 66q16-18 32 0M62 66q16-18 32 0" fill="#FFFFFF"/><path d="M50 18l10-8 10 8" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>);
  if (art === 'agenda') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="30" y="16" width="60" height="52" rx="6" fill="#FFFFFF"/><rect x="30" y="16" width="60" height="12" rx="6" fill="#FFD36E"/><path d="M40 40h40M40 50h28M40 60h20" stroke="#7A8CA8" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'makedo') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="22" y="40" width="34" height="26" rx="4" fill="#FFFFFF"/><path d="M22 40q17-16 34 0" fill="#FFD36E"/><rect x="66" y="20" width="32" height="46" rx="4" fill="#FFFFFF"/><path d="M72 32l5 5 9-10M72 48l5 5 9-10" stroke="#4CAF7A" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>);
  if (art === 'get') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 40h56" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round"/><path d="M64 26l18 14-18 14" stroke="#FFFFFF" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="96" cy="40" r="10" fill="#FFD36E"/></svg>);
  if (art === 'passport') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="38" y="12" width="44" height="58" rx="5" fill="#FFFFFF"/><circle cx="60" cy="36" r="11" stroke="#FFD36E" strokeWidth="4" fill="none"/><path d="M48 56h24" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'soccer') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="60" cy="40" r="24" fill="#FFFFFF"/><path d="M60 30l9 7-3 10h-12l-3-10z" fill="#2F3A4C"/><path d="M14 70h92" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'decor') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="44" width="56" height="20" rx="6" fill="#FFFFFF"/><rect x="16" y="38" width="10" height="26" rx="4" fill="#FFFFFF"/><rect x="70" y="38" width="10" height="26" rx="4" fill="#FFFFFF"/><rect x="36" y="12" width="24" height="18" rx="2" stroke="#FFD36E" strokeWidth="4" fill="none"/><path d="M92 64V36M84 36h16l-4-14h-8z" stroke="#FFFFFF" strokeWidth="4" fill="#FFD36E"/></svg>);
  if (art === 'music') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M48 58V20l36-8v38" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinejoin="round"/><circle cx="40" cy="58" r="10" fill="#FFFFFF"/><circle cx="76" cy="50" r="10" fill="#FFD36E"/></svg>);
  if (art === 'haveto') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="34" y="14" width="52" height="56" rx="6" fill="#FFFFFF"/><path d="M44 30h32M44 42h32M44 54h20" stroke="#7A8CA8" strokeWidth="4" strokeLinecap="round"/><circle cx="84" cy="60" r="12" fill="#FFD36E"/><path d="M84 54v7M84 65v.5" stroke="#2F3A4C" strokeWidth="3.5" strokeLinecap="round"/></svg>);
  if (art === 'howlong') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="46" cy="40" r="22" fill="#FFFFFF"/><path d="M46 28v12l8 6" stroke="#2F3A4C" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M76 56h30M98 48l8 8-8 8" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>);
  if (art === 'call') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="44" y="10" width="32" height="60" rx="7" fill="#FFFFFF"/><rect x="49" y="18" width="22" height="36" rx="2" fill="#7A8CA8"/><path d="M84 24q8 8 0 16M90 18q14 14 0 28" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>);
  if (art === 'rentcar') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M24 52l8-16h44l10 16z" fill="#FFFFFF"/><rect x="18" y="50" width="76" height="14" rx="5" fill="#FFFFFF"/><circle cx="36" cy="66" r="7" fill="#2F3A4C"/><circle cx="76" cy="66" r="7" fill="#2F3A4C"/><circle cx="98" cy="22" r="8" stroke="#FFD36E" strokeWidth="4" fill="none"/><path d="M98 30v16M98 40h6" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'library') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="24" y="18" width="12" height="50" rx="2" fill="#FFFFFF"/><rect x="40" y="24" width="12" height="44" rx="2" fill="#FFD36E"/><rect x="56" y="14" width="12" height="54" rx="2" fill="#FFFFFF"/><rect x="74" y="22" width="12" height="46" rx="2" fill="#FFFFFF" transform="rotate(12 80 45)"/><path d="M18 70h86" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'office') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="30" y="16" width="60" height="38" rx="4" fill="#FFFFFF"/><rect x="36" y="22" width="48" height="26" rx="2" fill="#7A8CA8"/><path d="M52 54l-4 12h24l-4-12" fill="#FFFFFF"/><circle cx="98" cy="58" r="8" fill="#FFD36E"/><path d="M92 50h12" stroke="#FFFFFF" strokeWidth="3"/></svg>);
  if (art === 'adjorder') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="30" width="24" height="20" rx="5" fill="#FFFFFF"/><rect x="46" y="30" width="24" height="20" rx="5" fill="#FFD36E"/><rect x="76" y="30" width="28" height="20" rx="5" fill="#FFFFFF"/><path d="M28 60h64" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="4 5"/></svg>);
  if (art === 'allergy') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="56" cy="40" r="24" fill="#FFFFFF"/><path d="M40 56l32-32" stroke="#E25D5D" strokeWidth="6" strokeLinecap="round"/><path d="M50 30q6-8 12 0t0 12q-6 8-12 0t0-12" fill="#FFD36E"/><circle cx="92" cy="22" r="6" fill="#FFD36E"/></svg>);
  if (art === 'timeprep') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="60" cy="40" r="24" fill="#FFFFFF"/><path d="M60 24v16l10 7" stroke="#3B4A6B" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="92" y="18" width="20" height="20" rx="4" fill="#FFD36E"/><rect x="8" y="44" width="20" height="20" rx="4" fill="#FFD36E"/></svg>);
  if (art === 'suggest') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="16" width="58" height="34" rx="12" fill="#FFFFFF"/><path d="M30 50l-6 12 16-12z" fill="#FFFFFF"/><circle cx="34" cy="33" r="4" fill="#3B4A6B"/><circle cx="46" cy="33" r="4" fill="#3B4A6B"/><circle cx="58" cy="33" r="4" fill="#3B4A6B"/><circle cx="92" cy="44" r="16" fill="#FFD36E"/><path d="M84 44l6 6 10-12" stroke="#3B4A6B" stroke-width="4" fill="none" stroke-linecap="round"/></svg>);
  if (art === 'imperative') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="30" y="12" width="60" height="44" rx="8" fill="#FFFFFF"/><path d="M50 34h20M62 26l8 8-8 8" stroke="#3B4A6B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="56" y="56" width="8" height="18" fill="#FFD36E"/></svg>);
  if (art === 'airbnb') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 40l30-24 30 24v26H20z" fill="#FFFFFF"/><rect x="42" y="46" width="16" height="20" fill="#3B4A6B"/><circle cx="92" cy="50" r="8" fill="none" stroke="#FFD36E" stroke-width="5"/><path d="M98 54l14 12M106 60l-4 4" stroke="#FFD36E" stroke-width="5" stroke-linecap="round"/></svg>);
  if (art === 'social') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="38" y="8" width="44" height="66" rx="8" fill="#FFFFFF"/><path d="M60 50c-10-7-14-11-14-16a6 6 0 0 1 14-3 6 6 0 0 1 14 3c0 5-4 9-14 16z" fill="#E4587A"/><circle cx="96" cy="22" r="10" fill="#FFD36E"/><circle cx="22" cy="56" r="8" fill="#FFD36E"/></svg>);
  if (art === 'park') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="0" y="62" width="120" height="18" fill="#7BC47F"/><circle cx="36" cy="34" r="20" fill="#5FAE65"/><rect x="33" y="44" width="6" height="20" fill="#8A5A3C"/><circle cx="90" cy="38" r="18" fill="none" stroke="#FFFFFF" stroke-width="4"/><path d="M90 20v36M72 38h36" stroke="#FFFFFF" stroke-width="2"/><rect x="86" y="56" width="8" height="8" fill="#FFFFFF"/><circle cx="100" cy="14" r="7" fill="#FFD36E"/></svg>);
  if (art === 'elderly') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="44" cy="22" r="10" fill="#FFFFFF"/><path d="M30 70V44a14 14 0 0 1 28 0v26" fill="#FFFFFF"/><path d="M62 40v32" stroke="#FFD36E" stroke-width="4" stroke-linecap="round"/><path d="M62 40c0-6 8-6 8 0" stroke="#FFD36E" stroke-width="4" fill="none"/><path d="M94 30c-6-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-4 7-10 12z" fill="#E4587A"/></svg>);
  if (art === 'baby') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="60" cy="36" r="22" fill="#FFFFFF"/><circle cx="52" cy="34" r="2.5" fill="#3B4A6B"/><circle cx="68" cy="34" r="2.5" fill="#3B4A6B"/><path d="M54 44q6 5 12 0" stroke="#3B4A6B" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M58 14q4-6 6 0" stroke="#3B4A6B" stroke-width="2.5" fill="none"/><rect x="92" y="34" width="14" height="30" rx="5" fill="#FFD36E"/><rect x="95" y="26" width="8" height="10" rx="3" fill="#FFFFFF"/></svg>);
  if (art === 'wouldlike') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M30 30h40v24a14 14 0 0 1-14 14h-12a14 14 0 0 1-14-14z" fill="#FFFFFF"/><path d="M70 36h6a8 8 0 0 1 0 16h-6" stroke="#FFFFFF" stroke-width="5" fill="none"/><path d="M42 22q4-8 0-14M54 22q4-8 0-14" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 44c-8-6-12-10-12-14a6 6 0 0 1 12-3 6 6 0 0 1 12 3c0 4-4 8-12 14z" fill="#E4587A"/></svg>);
  if (art === 'eyes') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><ellipse cx="40" cy="40" rx="20" ry="13" fill="#FFFFFF"/><circle cx="40" cy="40" r="7" fill="#3B4A6B"/><ellipse cx="80" cy="40" rx="20" ry="13" fill="#FFFFFF"/><circle cx="80" cy="40" r="7" fill="#3B4A6B"/><circle cx="104" cy="16" r="7" fill="#FFD36E"/></svg>);
  if (art === 'still') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M40 12h40M40 68h40M44 12c0 18 32 18 32 28s-32 10-32 28M76 12c0 18-32 18-32 28s32 10 32 28" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 62h20l-10-8z" fill="#FFD36E"/></svg>);
  if (art === 'pairs') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="14" y="22" width="40" height="36" rx="8" fill="#FFFFFF"/><rect x="66" y="22" width="40" height="36" rx="8" fill="#FFD36E"/><path d="M50 14l10-6 10 6M70 66l-10 6-10-6" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/></svg>);
  if (art === 'roadtrip') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M60 14L30 76h60z" fill="#5E6B8C"/><path d="M60 22v8M60 40v10M60 60v12" stroke="#FFD36E" stroke-width="4"/><rect x="74" y="40" width="34" height="16" rx="5" fill="#FFFFFF"/><circle cx="82" cy="58" r="5" fill="#3B4A6B"/><circle cx="100" cy="58" r="5" fill="#3B4A6B"/><circle cx="20" cy="18" r="9" fill="#FFD36E"/></svg>);
  if (art === 'running') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="66" cy="14" r="8" fill="#FFFFFF"/><path d="M62 24l-8 20 14 8-6 20M54 44l-14 8M64 30l16 8" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 30h16M12 42h16M18 54h14" stroke="#FFD36E" stroke-width="4" stroke-linecap="round"/></svg>);
  if (art === 'gadgets') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="20" width="54" height="36" rx="4" fill="#FFFFFF"/><rect x="12" y="56" width="70" height="6" rx="3" fill="#FFFFFF"/><rect x="84" y="18" width="24" height="44" rx="5" fill="#FFD36E"/><rect x="88" y="24" width="16" height="30" rx="2" fill="#3B4A6B"/></svg>);
  if (art === 'volunteer') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 48l18-10h20l10 8-10 6H44" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 48v20h40l38-18a6 6 0 0 0-6-10L70 48" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 30c-8-6-12-10-12-14a6 6 0 0 1 12-3 6 6 0 0 1 12 3c0 4-4 8-12 14z" fill="#E4587A"/></svg>);
  if (art === 'beenwaiting') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="48" cy="42" r="24" fill="#FFFFFF"/><path d="M48 26v16h12" stroke="#3B4A6B" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M84 30a24 24 0 0 1 0 24M92 22a34 34 0 0 1 0 40" stroke="#FFD36E" stroke-width="4" fill="none" stroke-linecap="round"/></svg>);
  if (art === 'slang') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="12" y="14" width="56" height="32" rx="12" fill="#FFFFFF"/><path d="M26 46l-6 12 16-12z" fill="#FFFFFF"/><rect x="58" y="36" width="50" height="28" rx="12" fill="#FFD36E"/><path d="M96 64l6 10-14-10z" fill="#FFD36E"/><path d="M24 30h32M70 50h26" stroke="#3B4A6B" stroke-width="4" stroke-linecap="round"/></svg>);
  if (art === 'regret') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="54" cy="42" r="26" fill="#FFFFFF"/><circle cx="45" cy="38" r="3" fill="#3B4A6B"/><circle cx="63" cy="38" r="3" fill="#3B4A6B"/><path d="M44 54q10-8 20 0" stroke="#3B4A6B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M92 18a10 10 0 1 1 6 18v6" stroke="#FFD36E" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="98" cy="54" r="3.5" fill="#FFD36E"/></svg>);
  if (art === 'plane') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M14 46l92-24c6-2 8 6 2 8L66 46l-10 22h-8l4-18-20 6-6 10h-6l2-14z" fill="#FFFFFF"/><circle cx="24" cy="18" r="7" fill="#FFD36E"/></svg>);
  if (art === 'support') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M60 70c-22-14-34-26-34-38a14 14 0 0 1 34-6 14 14 0 0 1 34 6c0 12-12 24-34 38z" fill="#FFFFFF"/><path d="M42 40h10l5-8 6 16 5-8h10" stroke="#E4587A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>);
  if (art === 'usholidays') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M30 70V20" stroke="#FFFFFF" stroke-width="4"/><rect x="32" y="20" width="44" height="28" fill="#FFFFFF"/><path d="M32 30h44M32 40h44" stroke="#E4587A" stroke-width="4"/><rect x="32" y="20" width="16" height="12" fill="#3A55A8"/><circle cx="96" cy="50" r="14" fill="#F2A541"/><path d="M96 36v-6" stroke="#5FAE65" stroke-width="4" stroke-linecap="round"/></svg>);
  if (art === 'dinner') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="60" cy="44" r="24" fill="#FFFFFF"/><circle cx="60" cy="44" r="14" fill="none" stroke="#FFD36E" stroke-width="3"/><path d="M24 22v20M20 22v10M28 22v10M24 42v26" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><path d="M96 22c6 0 6 18 0 20v26" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/></svg>);
  if (art === 'glasses') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="40" cy="42" r="16" fill="none" stroke="#FFFFFF" stroke-width="5"/><circle cx="80" cy="42" r="16" fill="none" stroke="#FFFFFF" stroke-width="5"/><path d="M56 40q4-4 8 0M24 38l-12-8M96 38l12-8" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M32 36l8-6" stroke="#FFD36E" stroke-width="3" stroke-linecap="round"/></svg>);
  if (art === 'sosuch') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M30 18l6 14 15 1-12 9 4 15-13-8-13 8 4-15-12-9 15-1z" fill="#FFD36E"/><text x="62" y="52" font-family="Georgia,serif" font-size="30" font-weight="700" fill="#FFFFFF">so!</text></svg>);
  if (art === 'intens') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="52" width="14" height="14" rx="3" fill="#FFFFFF"/><rect x="42" y="40" width="14" height="26" rx="3" fill="#FFFFFF"/><rect x="64" y="28" width="14" height="38" rx="3" fill="#FFFFFF"/><rect x="86" y="14" width="14" height="52" rx="3" fill="#FFD36E"/></svg>);
  if (art === 'movement') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="64" y="16" width="40" height="52" rx="4" fill="#FFFFFF"/><rect x="74" y="28" width="20" height="40" fill="#3B4A6B"/><path d="M14 46h40M42 34l12 12-12 12" stroke="#FFD36E" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>);
  if (art === 'less') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="34" cy="28" r="8" fill="#FFFFFF"/><circle cx="54" cy="28" r="8" fill="#FFFFFF"/><circle cx="34" cy="50" r="8" fill="#FFFFFF"/><circle cx="54" cy="50" r="8" fill="#FFFFFF"/><circle cx="92" cy="40" r="8" fill="#FFD36E"/><path d="M68 40h10" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/></svg>);
  if (art === 'spa') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><ellipse cx="60" cy="62" rx="40" ry="8" fill="#FFFFFF"/><circle cx="44" cy="44" r="10" fill="#B8B0A0"/><circle cx="66" cy="46" r="8" fill="#D9D2C4"/><path d="M84 52c0-14 10-26 10-26s10 12 10 26a10 10 0 0 1-20 0z" fill="#7BC47F"/><path d="M60 26q6-8 0-14M70 28q6-8 0-14" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/></svg>);
  if (art === 'date') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M36 22h20l-4 22h-12z" fill="#FFFFFF"/><path d="M46 44v18M38 64h16" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><path d="M68 22h20l-4 22h-12z" fill="#FFFFFF"/><path d="M78 44v18M70 64h16" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><path d="M62 16c-5-4-8-6-8-9a4 4 0 0 1 8-2 4 4 0 0 1 8 2c0 3-3 5-8 9z" fill="#E4587A"/></svg>);
  if (art === 'swim') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M8 54q10-8 20 0t20 0 20 0 20 0 20 0 20 0" stroke="#FFFFFF" stroke-width="5" fill="none"/><path d="M8 68q10-8 20 0t20 0 20 0 20 0 20 0 20 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".6"/><circle cx="52" cy="38" r="8" fill="#FFD36E"/><path d="M62 42l26-12" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/></svg>);
  if (art === 'sweets') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M44 40l16 34 16-34z" fill="#E9B872"/><circle cx="52" cy="32" r="12" fill="#F6C1CF"/><circle cx="68" cy="32" r="12" fill="#FFFFFF"/><circle cx="60" cy="20" r="11" fill="#8A5A3C"/><circle cx="60" cy="9" r="4" fill="#E4587A"/></svg>);
  if (art === 'pastperf') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="42" cy="40" r="24" fill="#FFFFFF"/><path d="M42 24v16l10 6" stroke="#2D3B6B" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M76 40h30" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/><path d="M84 30l-10 10 10 10" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="104" cy="40" r="5" fill="#FFD36E"/></svg>);
  if (art === 'makelet') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="14" y="20" width="40" height="40" rx="10" fill="#FFFFFF"/><path d="M24 40l8 8 14-16" stroke="#3FA27A" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="86" cy="40" r="22" fill="#FFD36E"/><circle cx="79" cy="35" r="3" fill="#5A3E1B"/><circle cx="93" cy="35" r="3" fill="#5A3E1B"/><path d="M76 45q10 10 20 0" stroke="#5A3E1B" strokeWidth="3.5" fill="none" strokeLinecap="round"/></svg>);
  if (art === 'take') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 50h50l8-14h22" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M92 28l10 8-10 8" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><rect x="22" y="22" width="26" height="22" rx="4" fill="#FFD36E"/><path d="M35 22v-6" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/><circle cx="35" cy="33" r="5" fill="#8A5A3C"/></svg>);
  if (art === 'although') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="10" y="24" width="44" height="32" rx="10" fill="#FFFFFF"/><rect x="66" y="24" width="44" height="32" rx="10" fill="#2D3B6B" opacity=".55"/><path d="M50 40h20" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round"/><path d="M62 32l8 8-8 8" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="32" cy="40" r="7" fill="#FFD36E"/><path d="M80 40h16" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'bike') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="32" cy="50" r="16" stroke="#FFFFFF" strokeWidth="5" fill="none"/><circle cx="88" cy="50" r="16" stroke="#FFFFFF" strokeWidth="5" fill="none"/><path d="M32 50l18-24h26l12 24M50 26l12 24h14M60 20h-14M76 26l4-8h8" stroke="#FFD36E" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>);
  if (art === 'bbq') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M26 34h68a34 22 0 0 1-68 0z" fill="#2D2D2D"/><path d="M40 56l-8 18M80 56l8 18M60 58v16" stroke="#2D2D2D" strokeWidth="4" strokeLinecap="round"/><rect x="34" y="24" width="22" height="10" rx="5" fill="#C0574B"/><rect x="62" y="24" width="24" height="10" rx="5" fill="#A0453B"/><path d="M44 18c-2-4 2-6 0-10M66 18c-2-4 2-6 0-10" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8"/></svg>);
  if (art === 'yoga') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="14" y="64" width="92" height="6" rx="3" fill="#FFFFFF" opacity=".6"/><circle cx="60" cy="16" r="8" fill="#FFFFFF"/><path d="M60 24v20M60 30l-22-8M60 30l22-8M60 44l-18 16h40L60 44" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="96" cy="20" r="6" fill="#FFD36E"/></svg>);
  if (art === 'photo') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="24" width="80" height="46" rx="10" fill="#FFFFFF"/><rect x="44" y="16" width="26" height="12" rx="4" fill="#FFFFFF"/><circle cx="60" cy="47" r="15" fill="#2D3B6B"/><circle cx="60" cy="47" r="8" fill="#6FA8DC"/><circle cx="88" cy="34" r="4" fill="#FF7A66"/></svg>);
  if (art === 'adjprep') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="12" y="26" width="42" height="28" rx="8" fill="#FFFFFF"/><rect x="66" y="26" width="42" height="28" rx="8" fill="#FFFFFF" opacity=".55"/><circle cx="60" cy="40" r="9" fill="#FFD36E"/><path d="M22 40h22M76 40h22" stroke="#4E5E9A" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'indirect') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M14 20h62a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H38l-12 10v-10H14a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8z" fill="#FFFFFF"/><path d="M38 32a7 7 0 1 1 9 7v4" stroke="#3F6FA8" strokeWidth="4" fill="none" strokeLinecap="round"/><circle cx="47" cy="49" r="2.5" fill="#3F6FA8"/><circle cx="98" cy="30" r="12" fill="#FFD36E"/><path d="M93 30h10M98 25v10" stroke="#8A5A3C" strokeWidth="3" strokeLinecap="round"/></svg>);
  if (art === 'havedone') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M30 18l22 22-8 8-22-22z" fill="#FFFFFF"/><circle cx="26" cy="54" r="8" stroke="#FFFFFF" strokeWidth="4" fill="none"/><circle cx="44" cy="62" r="8" stroke="#FFFFFF" strokeWidth="4" fill="none"/><path d="M32 50l20-20M40 56l18-18" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/><circle cx="88" cy="40" r="20" fill="#FFD36E"/><path d="M79 40l6 6 12-12" stroke="#5A3E1B" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>);
  if (art === 'have') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="18" y="46" width="84" height="8" rx="4" fill="#FFFFFF"/><circle cx="42" cy="36" r="14" fill="#FFFFFF"/><circle cx="42" cy="36" r="8" fill="#FFD36E"/><path d="M70 22h16v20a8 8 0 0 1-16 0z" fill="#FFFFFF"/><path d="M86 28h4a5 5 0 0 1 0 10h-4" stroke="#FFFFFF" strokeWidth="3" fill="none"/></svg>);
  if (art === 'cruise') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M14 50h92l-12 16H26z" fill="#FFFFFF"/><rect x="30" y="34" width="56" height="16" rx="3" fill="#FFFFFF" opacity=".85"/><rect x="44" y="22" width="26" height="12" rx="3" fill="#FFFFFF" opacity=".7"/><rect x="72" y="16" width="8" height="18" fill="#E4587A"/><circle cx="40" cy="42" r="2.5" fill="#3A6EA5"/><circle cx="50" cy="42" r="2.5" fill="#3A6EA5"/><circle cx="60" cy="42" r="2.5" fill="#3A6EA5"/><circle cx="70" cy="42" r="2.5" fill="#3A6EA5"/><path d="M8 72q10-6 20 0t20 0 20 0 20 0 20 0" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity=".7"/></svg>);
  if (art === 'lostfound') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="30" width="44" height="34" rx="6" fill="#FFFFFF"/><path d="M28 30v-6a10 10 0 0 1 20 0v6" stroke="#FFFFFF" strokeWidth="4" fill="none"/><circle cx="82" cy="36" r="16" stroke="#FFFFFF" strokeWidth="5" fill="none"/><path d="M93 48l14 14" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round"/><path d="M77 32a6 6 0 1 1 7 6v3" stroke="#FFD36E" strokeWidth="3.5" fill="none" strokeLinecap="round"/></svg>);
  if (art === 'secondhand') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M40 18h40l12 12-10 8-6-6v36H44V32l-6 6-10-8z" fill="#FFFFFF"/><rect x="70" y="44" width="34" height="20" rx="4" fill="#FFD36E" transform="rotate(-12 87 54)"/><circle cx="76" cy="54" r="3" fill="#8A5A3C"/></svg>);
  if (art === 'boardgame') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="14" y="14" width="52" height="52" rx="6" fill="#FFFFFF"/><path d="M14 31h52M14 48h52M31 14v52M48 14v52" stroke="#C9D3E8" strokeWidth="2"/><circle cx="40" cy="40" r="6" fill="#E4587A"/><rect x="76" y="30" width="28" height="28" rx="6" fill="#FFFFFF" transform="rotate(12 90 44)"/><circle cx="84" cy="38" r="3" fill="#2D3B6B"/><circle cx="96" cy="50" r="3" fill="#2D3B6B"/><circle cx="90" cy="44" r="3" fill="#2D3B6B"/></svg>);
  if (art === 'rather') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="22" width="36" height="36" rx="8" fill="#FFFFFF"/><path d="M26 34h16v12a8 8 0 0 1-16 0z" fill="#E8B64A"/><rect x="68" y="22" width="36" height="36" rx="8" fill="#FFFFFF" opacity=".55"/><path d="M78 34h16v12a8 8 0 0 1-16 0z" fill="#8A5A3C" opacity=".6"/><path d="M28 64l6 6 12-12" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>);
  if (art === 'getused') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="18" width="40" height="48" rx="8" fill="#FFFFFF"/><path d="M28 32h24M28 42h24M28 52h16" stroke="#C9D3E8" strokeWidth="4" strokeLinecap="round"/><circle cx="86" cy="42" r="20" fill="#FFFFFF"/><path d="M76 42l7 7 13-14" stroke="#3E9A6B" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>);
  if (art === 'whatever') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="30" cy="40" r="12" fill="#FFFFFF"/><rect x="50" y="28" width="22" height="22" rx="5" fill="#FFD36E"/><path d="M90 26l14 26H76z" fill="#FFFFFF"/><path d="M24 66h72" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity=".6"/></svg>);
  if (art === 'ontime') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="46" cy="40" r="24" fill="#FFFFFF"/><path d="M46 40V26M46 40l10 6" stroke="#2D3B6B" strokeWidth="4" strokeLinecap="round"/><circle cx="46" cy="40" r="3" fill="#E4587A"/><path d="M80 52l6 6 14-16" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>);
  if (art === 'classroom') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="14" y="14" width="64" height="40" rx="4" fill="#2D3B6B"/><path d="M22 26h30M22 36h40M22 46h22" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/><rect x="40" y="56" width="12" height="10" fill="#FFFFFF" opacity=".5"/><circle cx="96" cy="32" r="9" fill="#FFFFFF"/><path d="M84 66c0-12 6-20 12-20s12 8 12 20z" fill="#FFFFFF"/></svg>);
  if (art === 'dance') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="44" cy="18" r="7" fill="#FFFFFF"/><path d="M44 26l-4 20 -12 18M40 46l14 18M42 32l-14-8M42 32l16-4" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M40 46c-8 4-12 10-10 14h22c2-4-4-10-12-14z" fill="#E4587A"/><path d="M84 22v26a6 6 0 1 1-4-5.6V28l18-4v20a6 6 0 1 1-4-5.6V22z" fill="#FFFFFF"/></svg>);
  if (art === 'snow') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M60 12v56M36 26l48 28M36 54l48-28" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/><path d="M54 18l6 6 6-6M54 62l6-6 6 6" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round"/><circle cx="18" cy="20" r="3" fill="#FFFFFF"/><circle cx="100" cy="64" r="3" fill="#FFFFFF"/><circle cx="102" cy="18" r="2.5" fill="#FFFFFF"/></svg>);
  if (art === 'pub') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M22 24h26v34a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="#FFD36E"/><path d="M22 24h26v8H22z" fill="#FFFFFF"/><path d="M48 32h5a6 6 0 0 1 0 12h-5" stroke="#FFFFFF" strokeWidth="4" fill="none"/><path d="M78 20h24l-4 22a8 8 0 0 1-16 0z" fill="#B0294F"/><path d="M90 50v12M82 64h16" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'hadbetter') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M60 12l34 58H26z" fill="#FFFFFF"/><path d="M60 32v18" stroke="#C0604C" strokeWidth="6" strokeLinecap="round"/><circle cx="60" cy="60" r="3.5" fill="#C0604C"/></svg>);
  if (art === 'mind') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="14" y="18" width="56" height="34" rx="12" fill="#FFFFFF"/><path d="M28 52l-6 12 16-12" fill="#FFFFFF"/><path d="M30 35h24" stroke="#C9D3E8" strokeWidth="4" strokeLinecap="round"/><circle cx="92" cy="44" r="16" fill="#FFFFFF" opacity=".55"/><path d="M84 44h16M92 36v16" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'supposed') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="16" width="50" height="50" rx="8" fill="#FFFFFF"/><path d="M20 30h50" stroke="#E4587A" strokeWidth="8"/><path d="M32 44l8 8M40 44l-8 8M50 44l8 8M58 44l-8 8" stroke="#2D3B6B" strokeWidth="3" strokeLinecap="round"/><path d="M84 28h20M84 40h14M84 52h20" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity=".7"/></svg>);
  if (art === 'eachother') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="38" cy="30" r="10" fill="#FFFFFF"/><path d="M22 66c0-14 7-22 16-22s16 8 16 22z" fill="#FFFFFF"/><circle cx="82" cy="30" r="10" fill="#FFFFFF"/><path d="M66 66c0-14 7-22 16-22s16 8 16 22z" fill="#FFFFFF"/><path d="M52 24h16M64 20l4 4-4 4M68 36H52M56 32l-4 4 4 4" stroke="#E4587A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>);
  if (art === 'delay') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M18 46l40-10 30-22c4-3 10 0 8 5l-18 26 12 12h-8l-12-8-30 6z" fill="#FFFFFF"/><circle cx="96" cy="58" r="14" fill="#FFD36E"/><path d="M96 50v8l5 4" stroke="#2D3B6B" strokeWidth="3" strokeLinecap="round" fill="none"/></svg>);
  if (art === 'flu') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="44" y="10" width="14" height="44" rx="7" fill="#FFFFFF"/><circle cx="51" cy="58" r="12" fill="#FFFFFF"/><circle cx="51" cy="58" r="7" fill="#E4587A"/><path d="M51 54V24" stroke="#E4587A" strokeWidth="5" strokeLinecap="round"/><path d="M78 24c8 0 14 6 14 14h-28c0-8 6-14 14-14z" fill="#FFFFFF" opacity=".7"/><path d="M72 46h20M76 54h12" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/></svg>);
  if (art === 'farm') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 40l22-18 22 18v28H20z" fill="#FFFFFF"/><path d="M34 68V52h16v16" fill="#B0294F"/><path d="M26 40h32" stroke="#B0294F" strokeWidth="4"/><circle cx="92" cy="24" r="10" fill="#FFD36E"/><path d="M72 68c4-10 10-16 18-16s14 6 18 16z" fill="#FFFFFF" opacity=".7"/></svg>);
  if (art === 'surprise') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="22" y="36" width="44" height="32" rx="4" fill="#FFFFFF"/><rect x="18" y="28" width="52" height="12" rx="3" fill="#E4587A"/><path d="M44 28v40" stroke="#FFD36E" strokeWidth="6"/><path d="M44 28c-8-10-18-6-12 0M44 28c8-10 18-6 12 0" stroke="#FFD36E" strokeWidth="4" fill="none"/><circle cx="90" cy="26" r="10" fill="#FFFFFF"/><path d="M90 36v24" stroke="#FFFFFF" strokeWidth="2"/><circle cx="104" cy="44" r="7" fill="#FFD36E"/><path d="M104 51v16" stroke="#FFFFFF" strokeWidth="2"/></svg>);
  if (art === 'whocalled') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="24" y="12" width="34" height="58" rx="6" fill="#FFFFFF"/><rect x="29" y="20" width="24" height="36" rx="2" fill="#5B7DB1"/><path d="M35 34l6-6 6 6M41 28v16" stroke="#FFFFFF" strokeWidth="3" fill="none"/><circle cx="88" cy="36" r="18" fill="#FFD36E"/><text x="88" y="44" textAnchor="middle" fontSize="24" fontWeight="700" fill="#3A4E78">?</text></svg>);
  if (art === 'gerund') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M10 56c10-8 20-8 30 0s20 8 30 0 20-8 30 0" stroke="#FFFFFF" strokeWidth="4" fill="none"/><circle cx="60" cy="28" r="7" fill="#FFD36E"/><path d="M52 40l8-4 12 6M60 36l-6 12" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round" fill="none"/><path d="M10 68c10-8 20-8 30 0s20 8 30 0 20-8 30 0" stroke="#BFE3F2" strokeWidth="3" fill="none"/></svg>);
  if (art === 'alsotoo') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="20" width="40" height="28" rx="8" fill="#FFFFFF"/><path d="M26 48l-4 10 12-10" fill="#FFFFFF"/><rect x="64" y="30" width="40" height="28" rx="8" fill="#FFD36E"/><path d="M94 58l4 10-12-10" fill="#FFD36E"/><text x="36" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4A6B5A">me</text><text x="84" y="49" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4A6B5A">too!</text></svg>);
  if (art === 'adopt') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M60 70c-22-14-34-26-34-40a14 14 0 0 1 34-6 14 14 0 0 1 34 6c0 14-12 26-34 40z" fill="#FFFFFF"/><circle cx="60" cy="40" r="10" fill="#C98B5A"/><circle cx="52" cy="32" r="4" fill="#C98B5A"/><circle cx="68" cy="32" r="4" fill="#C98B5A"/><circle cx="57" cy="39" r="1.6" fill="#3A2A1E"/><circle cx="63" cy="39" r="1.6" fill="#3A2A1E"/></svg>);
  if (art === 'packing') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="28" y="26" width="64" height="44" rx="6" fill="#FFFFFF"/><rect x="48" y="16" width="24" height="12" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="4"/><path d="M28 44h64" stroke="#E08A4A" strokeWidth="3"/><rect x="38" y="50" width="14" height="10" rx="2" fill="#FFD36E"/><rect x="58" y="50" width="22" height="10" rx="2" fill="#7FB3D5"/></svg>);
  if (art === 'binge') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="14" width="88" height="50" rx="6" fill="#FFFFFF"/><rect x="22" y="20" width="76" height="38" rx="3" fill="#3A3355"/><path d="M54 30v18l15-9z" fill="#FFD36E"/><rect x="40" y="66" width="40" height="5" rx="2" fill="#FFFFFF"/></svg>);
  if (art === 'stolen') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="44" y="12" width="32" height="56" rx="6" fill="#FFFFFF"/><rect x="49" y="19" width="22" height="36" rx="2" fill="#E4587A"/><rect x="58" y="29" width="4" height="12" rx="2" fill="#FFFFFF"/><circle cx="60" cy="46" r="2.4" fill="#FFFFFF"/><path d="M84 22l14-8M86 36h16M84 50l14 8" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'driving') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="60" cy="42" r="26" fill="none" stroke="#FFFFFF" strokeWidth="6"/><circle cx="60" cy="42" r="6" fill="#FFFFFF"/><path d="M36 42h18M66 42h18M60 48v20" stroke="#FFFFFF" strokeWidth="5"/><rect x="88" y="12" width="22" height="14" rx="3" fill="#FFD36E"/></svg>);
  if (art === 'purpose') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="60" cy="40" r="28" fill="#FFFFFF"/><circle cx="60" cy="40" r="18" fill="#E4587A"/><circle cx="60" cy="40" r="8" fill="#FFFFFF"/><path d="M96 14L64 38" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/><path d="M96 14l-2 9 9-2z" fill="#FFD36E"/></svg>);
  if (art === 'asas') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M60 14v52M34 66h52" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/><path d="M22 30h36M62 30h36" stroke="#FFFFFF" strokeWidth="3"/><path d="M26 30l-8 18h24zM94 30l-8 18h24z" fill="#FFD36E"/><circle cx="60" cy="14" r="5" fill="#FFD36E"/></svg>);
  if (art === 'whatto') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 40h28M48 40l-8-8M48 40l-8 8" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none"/><path d="M72 40h28M72 40l8-8M72 40l8 8" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none"/><circle cx="60" cy="40" r="12" fill="#FFD36E"/><text x="60" y="46" textAnchor="middle" fontSize="16" fontWeight="700" fill="#4E5E8A">?</text></svg>);
  if (art === 'wine') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M38 14h22c0 18-4 26-11 26s-11-8-11-26z" fill="#FFFFFF"/><path d="M40 24h18c-1 9-4 13-9 13s-8-4-9-13z" fill="#8E2E4E"/><path d="M49 40v22M40 64h18" stroke="#FFFFFF" strokeWidth="3"/><rect x="74" y="12" width="14" height="56" rx="5" fill="#FFFFFF"/><rect x="77" y="4" width="8" height="12" rx="2" fill="#FFFFFF"/><rect x="74" y="34" width="14" height="16" fill="#FFD36E"/></svg>);
  if (art === 'crafts') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="46" cy="46" r="22" fill="#FFFFFF"/><path d="M28 38c10 4 26 4 36 0M26 48c12 4 28 4 40 0M30 58c10 3 22 3 32 0" stroke="#E08A9A" strokeWidth="2.5" fill="none"/><path d="M76 14l26 52M92 14L74 60" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'helpers') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="24" y="30" width="40" height="38" rx="4" fill="#FFFFFF"/><path d="M20 32l24-20 24 20" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinejoin="round"/><rect x="38" y="48" width="12" height="20" fill="#7FB3D5"/><path d="M82 20v40" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/><path d="M74 60h16l4 10H70z" fill="#FFD36E"/></svg>);
  if (art === 'therapy') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="44" width="56" height="16" rx="8" fill="#FFFFFF"/><rect x="16" y="34" width="18" height="18" rx="8" fill="#FFFFFF"/><path d="M22 60v10M66 60v10" stroke="#FFFFFF" strokeWidth="4"/><path d="M86 24c0-8 14-8 14 0 0 8-14 16-14 16s-14-8-14-16c0-8 14-8 14 0z" fill="#FFD36E"/></svg>);
  if (art === 'worldfood') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="46" cy="42" r="24" fill="#FFFFFF"/><path d="M26 34c8 4 14 0 20 4s12 0 18-2M24 46c8-2 14 4 22 2s14-4 20 0" stroke="#7FB3D5" strokeWidth="3" fill="none"/><path d="M84 14l12 52M94 14l10 52" stroke="#FFD36E" strokeWidth="3.5" strokeLinecap="round"/></svg>);
  if (art === 'aboutto') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="50" cy="40" r="24" fill="#FFFFFF"/><path d="M50 40V24M50 40l10 6" stroke="#5C6B8A" strokeWidth="4" strokeLinecap="round"/><path d="M84 30l14 10-14 10z" fill="#FFD36E"/></svg>);
  if (art === 'keepstop') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M18 40h40" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round"/><path d="M52 28l14 12-14 12" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round"/><path d="M84 22h16l8 8v16l-8 8H84l-8-8V30z" fill="#FFD36E"/></svg>);
  if (art === 'cantstand') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="46" cy="40" r="24" fill="#FFFFFF"/><path d="M36 50c6-6 14-6 20 0" stroke="#5C6B8A" strokeWidth="3.5" fill="none" strokeLinecap="round"/><circle cx="38" cy="34" r="3" fill="#5C6B8A"/><circle cx="54" cy="34" r="3" fill="#5C6B8A"/><path d="M84 24l20 32M104 24L84 56" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round"/></svg>);
  if (art === 'phoneplan') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="30" y="12" width="32" height="56" rx="6" fill="#FFFFFF"/><rect x="36" y="20" width="20" height="36" rx="2" fill="#7FB3D5"/><path d="M80 52v-8M88 52V36M96 52V28M104 52V20" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round"/></svg>);
  if (art === 'guests') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 40l26-22 26 22v28H20z" fill="#FFFFFF"/><rect x="40" y="48" width="12" height="20" fill="#C9A27A"/><circle cx="90" cy="34" r="8" fill="#FFD36E"/><path d="M78 66c0-12 24-12 24 0" fill="#FFD36E"/></svg>);
  if (art === 'kidstrip') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="18" y="30" width="40" height="34" rx="6" fill="#FFFFFF"/><path d="M30 30v-8h16v8" stroke="#FFFFFF" strokeWidth="4" fill="none"/><circle cx="30" cy="68" r="4" fill="#5C6B8A"/><circle cx="48" cy="68" r="4" fill="#5C6B8A"/><circle cx="88" cy="34" r="7" fill="#FFD36E"/><path d="M78 62c0-10 20-10 20 0" fill="#FFD36E"/></svg>);
  if (art === 'tattoo') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M24 64L60 24" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round"/><path d="M60 24l8-8" stroke="#5C6B8A" strokeWidth="3" strokeLinecap="round"/><path d="M90 26c0-7 12-7 12 0 0 7-12 14-12 14s-12-7-12-14c0-7 12-7 12 0z" fill="#FFD36E" transform="translate(-6 8)"/></svg>);
  if (art === 'late') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="46" cy="40" r="24" fill="#FFFFFF"/><path d="M46 40V24M46 40h12" stroke="#5C6B8A" strokeWidth="4" strokeLinecap="round"/><path d="M82 60c6-10 12-14 18-14M86 46l8-14M100 38l6 4" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round" fill="none"/></svg>);
  if (art === 'saytell') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M14 18h52v32H34l-12 10V50h-8z" fill="#FFFFFF"/><path d="M58 30h48v28h-8v10l-12-10H58z" fill="#FFD36E"/></svg>);
  if (art === 'eachevery') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="24" cy="40" r="9" fill="#FFFFFF"/><circle cx="48" cy="40" r="9" fill="#FFFFFF"/><circle cx="72" cy="40" r="9" fill="#FFFFFF"/><circle cx="96" cy="40" r="9" fill="#FFD36E"/></svg>);
  if (art === 'sequence') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="22" cy="40" r="10" fill="#FFFFFF"/><circle cx="60" cy="40" r="10" fill="#FFFFFF"/><circle cx="98" cy="40" r="10" fill="#FFD36E"/><path d="M34 40h14M72 40h14" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/></svg>);
  if (art === 'scam') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M60 10l34 12v18c0 18-14 28-34 34-20-6-34-16-34-34V22z" fill="#FFFFFF"/><rect x="50" y="36" width="20" height="16" rx="3" fill="#FFD36E"/><path d="M54 36v-5a6 6 0 0112 0v5" stroke="#FFD36E" strokeWidth="3" fill="none"/></svg>);
  if (art === 'recycle') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M30 26h40l-4 44H34z" fill="#FFFFFF"/><rect x="26" y="20" width="48" height="6" rx="2" fill="#FFFFFF"/><path d="M92 30l10 16H82zM88 52a12 12 0 0010 6" stroke="#FFD36E" strokeWidth="4" fill="#FFD36E" strokeLinecap="round"/></svg>);
  if (art === 'firstday') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="28" width="50" height="38" rx="4" fill="#FFFFFF"/><path d="M36 28v-6h18v6" stroke="#FFFFFF" strokeWidth="4" fill="none"/><rect x="80" y="20" width="24" height="32" rx="3" fill="#FFD36E"/><circle cx="92" cy="32" r="5" fill="#FFFFFF"/></svg>);
  if (art === 'checkup') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="22" y="14" width="44" height="56" rx="4" fill="#FFFFFF"/><path d="M32 30h24M32 40h24M32 50h14" stroke="#7FB3D5" strokeWidth="3" strokeLinecap="round"/><path d="M92 22v20M82 32h20" stroke="#FFD36E" strokeWidth="6" strokeLinecap="round"/></svg>);
  if (art === 'raise') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M18 62l20-16 16 10 26-26" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M70 30h12v12" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round"/><circle cx="100" cy="54" r="10" fill="#FFD36E"/></svg>);
  if (art === 'unless') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M20 40h30" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round"/><path d="M50 40l18-18M50 40l18 18" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round"/><circle cx="88" cy="22" r="9" fill="#FFD36E"/><path d="M80 58h16" stroke="#FFD36E" strokeWidth="6" strokeLinecap="round"/></svg>);
  if (art === 'even') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="18" y="46" width="16" height="18" rx="3" fill="#FFFFFF"/><rect x="42" y="34" width="16" height="30" rx="3" fill="#FFFFFF"/><rect x="66" y="22" width="16" height="42" rx="3" fill="#FFFFFF"/><path d="M92 16l5 10 11 1-8 7 3 11-11-6-10 6 3-11-8-7 11-1z" fill="#FFD36E"/></svg>);
  if (art === 'twoobj') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="16" y="28" width="34" height="28" rx="6" fill="#FFFFFF"/><path d="M56 42h26" stroke="#FFD36E" strokeWidth="6" strokeLinecap="round"/><path d="M74 32l10 10-10 10" stroke="#FFD36E" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="100" cy="34" r="8" fill="#FFFFFF"/><path d="M88 62c2-10 22-10 24 0" fill="#FFFFFF"/></svg>);
  if (art === 'go') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M16 60c20 0 24-34 48-34s28 22 44 22" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="2 10"/><circle cx="16" cy="60" r="6" fill="#FFFFFF"/><path d="M100 30l12 18h-24z" fill="#FFD36E"/></svg>);
  if (art === 'locked') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="34" y="34" width="40" height="32" rx="6" fill="#FFFFFF"/><path d="M42 34v-8a12 12 0 0 1 24 0v8" stroke="#FFFFFF" strokeWidth="6" fill="none"/><circle cx="54" cy="50" r="5" fill="#6B5B95"/><circle cx="92" cy="30" r="8" stroke="#FFD36E" strokeWidth="5" fill="none"/><path d="M92 38v20M92 50h8" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round"/></svg>);
  if (art === 'insurance') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><path d="M50 14l26 10v16c0 16-12 26-26 30-14-4-26-14-26-30V24z" fill="#FFFFFF"/><path d="M40 42l8 8 14-16" stroke="#4A7B9D" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/><rect x="84" y="46" width="28" height="14" rx="5" fill="#FFD36E"/><circle cx="90" cy="62" r="4" fill="#FFFFFF"/><circle cx="106" cy="62" r="4" fill="#FFFFFF"/></svg>);
  if (art === 'abroad') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><circle cx="46" cy="40" r="24" fill="#FFFFFF"/><path d="M22 40h48M46 16c-10 14-10 34 0 48M46 16c10 14 10 34 0 48" stroke="#3F8F8A" strokeWidth="3" fill="none"/><path d="M80 52l28-20-6 26-8-6-6 10-2-12z" fill="#FFD36E"/></svg>);
  if (art === 'gaming') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><rect x="20" y="26" width="80" height="34" rx="17" fill="#FFFFFF"/><path d="M40 36v14M33 43h14" stroke="#5B4B8A" strokeWidth="5" strokeLinecap="round"/><circle cx="76" cy="38" r="4" fill="#FFD36E"/><circle cx="86" cy="48" r="4" fill="#FFD36E"/></svg>);
  if (art === 'futcont') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="60" cy="40" r="24" fill="none" stroke="#FFFFFF" strokeWidth="4"/><path d="M60 26v14l10 7" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M92 40h14m-6-6 6 6-6 6" stroke="#FFFFFF" strokeWidth="3" fill="none"/></g></svg>);
  if (art === 'thinkso') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="48" cy="44" r="18" fill="#FFFFFF"/><circle cx="74" cy="24" r="6" fill="#FFFFFF"/><circle cx="86" cy="14" r="4" fill="#FFFFFF"/><path d="M40 44l6 6 12-12" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'wow') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="54" y="14" width="12" height="38" rx="6" fill="#FFFFFF"/><circle cx="60" cy="64" r="7" fill="#FFD36E"/><path d="M30 20l8 8M90 20l-8 8M24 46h10M86 46h10" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></g></svg>);
  if (art === 'negq') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M48 28a12 12 0 1 1 18 10c-4 3-6 5-6 10" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round"/><circle cx="60" cy="62" r="4" fill="#FFFFFF"/><path d="M80 22l16 16M96 22 80 38" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></g></svg>);
  if (art === 'bookclub') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 22c-10-6-24-6-32-2v42c8-4 22-4 32 2z" fill="#FFFFFF"/><path d="M60 22c10-6 24-6 32-2v42c-8-4-22-4-32 2z" fill="#FFD36E"/><circle cx="22" cy="16" r="5" fill="#FFFFFF"/><circle cx="98" cy="16" r="5" fill="#FFFFFF"/></g></svg>);
  if (art === 'homeoffice') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M24 40 60 14l36 26" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinejoin="round"/><rect x="40" y="38" width="40" height="24" rx="3" fill="#FFFFFF"/><rect x="44" y="42" width="32" height="16" fill="#FFD36E"/><rect x="34" y="62" width="52" height="4" rx="2" fill="#FFFFFF"/></g></svg>);
  if (art === 'physio') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="60" cy="18" r="7" fill="#FFFFFF"/><path d="M60 26v22M60 48l-12 18M60 48l12 18M44 34h32" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/><circle cx="72" cy="58" r="9" fill="none" stroke="#FFD36E" strokeWidth="3"/></g></svg>);
  if (art === 'skincare') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="36" y="30" width="22" height="36" rx="6" fill="#FFFFFF"/><rect x="40" y="20" width="14" height="10" rx="2" fill="#FFD36E"/><rect x="66" y="42" width="24" height="24" rx="12" fill="#FFD36E"/><path d="M84 18l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#FFFFFF"/></g></svg>);
  if (art === 'themore') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="26" y="50" width="12" height="16" rx="2" fill="#FFFFFF"/><rect x="46" y="38" width="12" height="28" rx="2" fill="#FFFFFF"/><rect x="66" y="26" width="12" height="40" rx="2" fill="#FFFFFF"/><rect x="86" y="14" width="12" height="52" rx="2" fill="#FFD36E"/></g></svg>);
  if (art === 'worth') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 12l10 20 22 3-16 15 4 22-20-11-20 11 4-22-16-15 22-3z" fill="#FFD36E"/><circle cx="60" cy="40" r="6" fill="#FFFFFF"/></g></svg>);
  if (art === 'other') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="36" cy="40" r="14" fill="#FFFFFF"/><circle cx="84" cy="40" r="14" fill="#FFD36E"/><path d="M54 40h12m-4-5 5 5-5 5" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'eitheror') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 66V40M60 40 34 16M60 40l26-24" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round"/><circle cx="34" cy="16" r="6" fill="#FFD36E"/><circle cx="86" cy="16" r="6" fill="#FFD36E"/></g></svg>);
  if (art === 'pediatric') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="60" cy="30" r="14" fill="#FFFFFF"/><rect x="44" y="46" width="32" height="22" rx="10" fill="#FFFFFF"/><path d="M84 22h12M90 16v12" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></g></svg>);
  if (art === 'tripplan') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="24" y="18" width="52" height="46" rx="4" fill="#FFFFFF"/><path d="M32 32h28M32 42h20M32 52h24" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/><path d="M90 20c-8 0-12 6-12 12 0 9 12 22 12 22s12-13 12-22c0-6-4-12-12-12z" fill="#FFD36E"/></g></svg>);
  if (art === 'comedy') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="52" y="14" width="16" height="28" rx="8" fill="#FFFFFF"/><path d="M60 42v20M48 66h24" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/><path d="M26 30q6 8 12 0M82 30q6 8 12 0" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'retire') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 60q30-30 60 0" stroke="#FFFFFF" strokeWidth="5" fill="none"/><circle cx="60" cy="30" r="10" fill="#FFD36E"/><path d="M60 12v6M42 20l4 4M78 20l-4 4" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round"/><rect x="24" y="62" width="72" height="4" rx="2" fill="#FFFFFF"/></g></svg>);
  if (art === 'simplecont') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="38" cy="40" r="18" fill="none" stroke="#FFFFFF" strokeWidth="4"/><path d="M38 30v10l7 5" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round"/><circle cx="84" cy="40" r="8" fill="#FFD36E"/><circle cx="84" cy="40" r="16" fill="none" stroke="#FFD36E" strokeWidth="3"/></g></svg>);
  if (art === 'wasgoing') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M24 54h46" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/><path d="M70 54q14-24 26-8" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="6 6"/><circle cx="24" cy="54" r="6" fill="#FFFFFF"/></g></svg>);
  if (art === 'instead') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M28 30h52m-10-10 10 10-10 10" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round"/><path d="M92 54H40m10 10-10-10 10-10" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'most') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="60" cy="40" r="26" fill="#FFFFFF"/><path d="M60 40V14a26 26 0 0 1 22 40z" fill="#FFD36E"/></g></svg>);
  if (art === 'pizza') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 12 94 66H26z" fill="#FFD36E"/><path d="M26 66h68" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round"/><circle cx="56" cy="40" r="5" fill="#FFFFFF"/><circle cx="68" cy="54" r="5" fill="#FFFFFF"/><circle cx="48" cy="56" r="4" fill="#FFFFFF"/></g></svg>);
  if (art === 'buycar') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M24 52l8-18h56l8 18v10H24z" fill="#FFFFFF"/><circle cx="40" cy="62" r="7" fill="#FFD36E"/><circle cx="80" cy="62" r="7" fill="#FFD36E"/><path d="M84 14h14v12H84z" fill="#FFD36E"/></g></svg>);
  if (art === 'roomservice') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 54a30 30 0 0 1 60 0z" fill="#FFFFFF"/><rect x="24" y="54" width="72" height="6" rx="3" fill="#FFD36E"/><circle cx="60" cy="20" r="4" fill="#FFD36E"/></g></svg>);
  if (art === 'butcher') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M26 30c10-14 46-14 56 0 6 10-2 26-14 28H42c-14-2-22-16-16-28z" fill="#FFFFFF"/><path d="M80 44l18-6" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round"/><path d="M34 62q26 10 52 0" stroke="#FFD36E" strokeWidth="4" fill="none"/></g></svg>);
  if (art === 'prepend') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="22" y="28" width="60" height="24" rx="12" fill="#FFFFFF"/><circle cx="96" cy="40" r="10" fill="#FFD36E"/><path d="M84 40h-2" stroke="#FFD36E" strokeWidth="4"/></g></svg>);
  if (art === 'passive2') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="44" cy="40" r="16" fill="none" stroke="#FFFFFF" strokeWidth="5"/><path d="M44 30v10l6 4" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M70 40h26m-8-8 8 8-8 8" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'phrasal2') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="20" y="30" width="44" height="22" rx="6" fill="#FFFFFF"/><rect x="70" y="30" width="30" height="22" rx="6" fill="#FFD36E"/></g></svg>);
  if (art === 'illdo') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 46c6-14 20-20 30-12l10 8c6 4 4 12-4 10l-10-2" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M80 24l6 8 12-16" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g></svg>);
  if (art === 'callcenter') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M34 46a26 26 0 0 1 52 0" stroke="#FFFFFF" strokeWidth="5" fill="none"/><rect x="26" y="42" width="14" height="20" rx="5" fill="#FFFFFF"/><rect x="80" y="42" width="14" height="20" rx="5" fill="#FFFFFF"/><path d="M87 62q0 10-16 10h-6" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'renovation') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="30" y="20" width="44" height="18" rx="4" fill="#FFFFFF"/><path d="M74 29h10v18H56v20" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinejoin="round"/><rect x="50" y="62" width="12" height="10" rx="2" fill="#FFD36E"/><path d="M34 44h30" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></g></svg>);
  if (art === 'fishing') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M24 66 70 16" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/><path d="M70 16q10 20 6 34" stroke="#FFFFFF" strokeWidth="2" fill="none"/><path d="M66 56q12-10 24 0-12 10-24 0z" fill="#FFD36E"/><path d="M90 56l8-6v12z" fill="#FFD36E"/></g></svg>);
  if (art === 'networking') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="36" cy="30" r="9" fill="#FFFFFF"/><circle cx="84" cy="30" r="9" fill="#FFFFFF"/><path d="M22 60c0-12 28-12 28 0M70 60c0-12 28-12 28 0" fill="#FFFFFF"/><rect x="50" y="40" width="20" height="12" rx="2" fill="#FFD36E"/></g></svg>);
  if (art === 'oneones') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="34" cy="40" r="12" fill="#FFFFFF"/><circle cx="60" cy="40" r="12" fill="#FFD36E"/><circle cx="86" cy="40" r="12" fill="#FFFFFF"/><path d="M60 18v6" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></g></svg>);
  if (art === 'wantyou') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="38" cy="30" r="10" fill="#FFFFFF"/><path d="M22 64c0-14 32-14 32 0" fill="#FFFFFF"/><path d="M60 40h28m-8-8 8 8-8 8" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round"/><circle cx="98" cy="40" r="6" fill="#FFFFFF"/></g></svg>);
  if (art === 'comeexp') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="62" y="16" width="34" height="50" rx="3" fill="#FFFFFF"/><circle cx="88" cy="42" r="3" fill="#FFD36E"/><path d="M22 41h30m-8-8 8 8-8 8" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'certainty') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="22" y="50" width="16" height="14" rx="2" fill="#FFFFFF"/><rect x="44" y="38" width="16" height="26" rx="2" fill="#FFFFFF"/><rect x="66" y="26" width="16" height="38" rx="2" fill="#FFD36E"/><path d="M88 20l5 6 9-12" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g></svg>);
  if (art === 'cookclass') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M40 30a10 10 0 0 1 8-14 12 12 0 0 1 24 0 10 10 0 0 1 8 14z" fill="#FFFFFF"/><rect x="44" y="30" width="32" height="14" fill="#FFFFFF"/><path d="M30 60h60" stroke="#FFD36E" strokeWidth="6" strokeLinecap="round"/></g></svg>);
  if (art === 'jewelry') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="60" cy="50" r="18" fill="none" stroke="#FFFFFF" strokeWidth="6"/><path d="M50 26l10-12 10 12-10 8z" fill="#FFD36E"/></g></svg>);
  if (art === 'carwash') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M24 56l8-16h56l8 16v8H24z" fill="#FFFFFF"/><circle cx="40" cy="64" r="6" fill="#FFD36E"/><circle cx="80" cy="64" r="6" fill="#FFD36E"/><circle cx="44" cy="20" r="5" fill="#FFD36E"/><circle cx="62" cy="14" r="4" fill="#FFD36E"/><circle cx="78" cy="22" r="5" fill="#FFD36E"/></g></svg>);
  if (art === 'vaccine') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M34 58l34-34 10 10-34 34z" fill="#FFFFFF"/><path d="M78 24l10-10M84 30l8-8" stroke="#FFD36E" strokeWidth="5" strokeLinecap="round"/><path d="M34 58l-10 10" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></g></svg>);
  if (art === 'whileduring') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="20" y="30" width="80" height="8" rx="4" fill="#FFFFFF"/><rect x="40" y="46" width="40" height="8" rx="4" fill="#FFD36E"/></g></svg>);
  if (art === 'whose') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M36 30h32l12 12-12 12H36z" fill="#FFFFFF"/><circle cx="46" cy="42" r="4" fill="#FFD36E"/><text x="88" y="58" fontSize="26" fontWeight="700" fill="#FFD36E">?</text></g></svg>);
  if (art === 'untilby') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="30" y="20" width="44" height="44" rx="6" fill="#FFFFFF"/><rect x="30" y="20" width="44" height="10" rx="4" fill="#FFD36E"/><path d="M80 52h18m-6-6 6 6-6 6" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'hearsay') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 26h44a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H48l-12 10v-10h-6a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z" fill="#FFFFFF"/><circle cx="42" cy="42" r="3" fill="#FFD36E"/><circle cx="52" cy="42" r="3" fill="#FFD36E"/><circle cx="62" cy="42" r="3" fill="#FFD36E"/></g></svg>);
  if (art === 'makeup') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="34" y="34" width="16" height="32" rx="3" fill="#FFFFFF"/><path d="M36 34l4-16h4l4 16z" fill="#FFD36E"/><rect x="62" y="26" width="26" height="40" rx="6" fill="#FFFFFF"/><rect x="68" y="18" width="14" height="10" rx="2" fill="#FFD36E"/></g></svg>);
  if (art === 'bowling') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="44" cy="48" r="16" fill="#FFFFFF"/><circle cx="40" cy="42" r="2.5" fill="#FFD36E"/><circle cx="48" cy="42" r="2.5" fill="#FFD36E"/><path d="M82 64c-6 0-6-14-2-20-3-6 0-14 4-14s7 8 4 14c4 6 4 20-2 20z" fill="#FFFFFF"/><path d="M80 38h8" stroke="#FFD36E" strokeWidth="3"/></g></svg>);
  if (art === 'surf') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M20 58q12-10 24 0t24 0 24 0" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round"/><path d="M50 50 78 18c6 4 6 12 0 18L56 54z" fill="#FFD36E"/></g></svg>);
  if (art === 'escaperoom') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="42" y="34" width="36" height="30" rx="5" fill="#FFFFFF"/><path d="M50 34v-8a10 10 0 0 1 20 0v8" stroke="#FFFFFF" strokeWidth="5" fill="none"/><circle cx="60" cy="48" r="4" fill="#FFD36E"/><path d="M60 52v6" stroke="#FFD36E" strokeWidth="3"/></g></svg>);
  if (art === 'musthave') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="52" cy="38" r="16" fill="none" stroke="#FFFFFF" strokeWidth="5"/><path d="M64 50l16 16" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round"/><text x="46" y="45" fontSize="18" fontWeight="700" fill="#FFD36E">?</text></g></svg>);
  if (art === 'miss') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 64C40 50 30 40 30 30a12 12 0 0 1 24-2 12 12 0 0 1 24 2c0 10-10 20-18 34z" fill="#FFFFFF"/><path d="M58 28l-6 12 8 4-6 12" stroke="#FFD36E" strokeWidth="3" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'examples') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="26" y="22" width="68" height="40" rx="6" fill="#FFFFFF"/><circle cx="38" cy="34" r="3" fill="#FFD36E"/><circle cx="38" cy="44" r="3" fill="#FFD36E"/><circle cx="38" cy="54" r="3" fill="#FFD36E"/><path d="M46 34h36M46 44h30M46 54h24" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'keepexp') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="38" y="30" width="44" height="34" rx="6" fill="#FFFFFF"/><path d="M48 30v-6a12 12 0 0 1 24 0v6" stroke="#FFD36E" strokeWidth="5" fill="none"/><path d="M52 48l6 6 12-12" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g></svg>);
  if (art === 'kidsparty') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><ellipse cx="42" cy="32" rx="10" ry="13" fill="#FFFFFF"/><ellipse cx="66" cy="28" rx="10" ry="13" fill="#FFD36E"/><path d="M42 45l4 22M66 41l-4 26" stroke="#FFFFFF" strokeWidth="2"/><rect x="74" y="50" width="20" height="16" rx="2" fill="#FFFFFF"/><path d="M84 50v16M74 58h20" stroke="#FFD36E" strokeWidth="2"/></g></svg>);
  if (art === 'waterpark') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 20h10v20q0 14 20 14h30" stroke="#FFFFFF" strokeWidth="7" fill="none" strokeLinecap="round"/><path d="M24 66q10-8 20 0t20 0 20 0 20 0" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/></g></svg>);
  if (art === 'painting') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="30" y="18" width="44" height="34" rx="3" fill="#FFFFFF"/><path d="M36 46l10-12 8 8 6-6 8 10" stroke="#FFD36E" strokeWidth="3" fill="none" strokeLinejoin="round"/><path d="M40 52l-8 16M64 52l8 16" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/><path d="M82 64l12-30" stroke="#FFD36E" strokeWidth="4" strokeLinecap="round"/></g></svg>);
  if (art === 'lostbag') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="36" y="30" width="40" height="32" rx="6" fill="#FFFFFF"/><path d="M48 30v-6h16v6" stroke="#FFFFFF" strokeWidth="4" fill="none"/><circle cx="44" cy="66" r="3" fill="#FFFFFF"/><circle cx="68" cy="66" r="3" fill="#FFFFFF"/><text x="82" y="44" fontSize="24" fontWeight="700" fill="#FFD36E">?</text></g></svg>);
  if (art === 'makeexp') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="30" y="24" width="60" height="36" rx="8" fill="#FFFFFF"/><path d="M44 42l10 10 22-22" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g></svg>);
  if (art === 'mean') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="26" y="22" width="40" height="30" rx="6" fill="#FFFFFF"/><text x="38" y="44" fontSize="20" fontWeight="700" fill="#FFD36E">A</text><path d="M70 37h10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/><rect x="84" y="28" width="16" height="18" rx="4" fill="#FFD36E"/></g></svg>);
  if (art === 'turnexp') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M78 40a20 20 0 1 1-6-14" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round"/><path d="M74 16l0 12-12 0" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g></svg>);
  if (art === 'laterearlier') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="60" cy="40" r="22" fill="#FFFFFF"/><path d="M60 26v14l10 6" stroke="#FFD36E" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M28 64h16M76 64h16" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'mealprep') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="26" y="34" width="30" height="24" rx="4" fill="#FFFFFF"/><rect x="64" y="34" width="30" height="24" rx="4" fill="#FFFFFF"/><rect x="26" y="28" width="30" height="6" rx="2" fill="#FFD36E"/><rect x="64" y="28" width="30" height="6" rx="2" fill="#FFD36E"/></g></svg>);
  if (art === 'appliance') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="40" y="14" width="40" height="54" rx="5" fill="#FFFFFF"/><path d="M40 34h40" stroke="#FFD36E" strokeWidth="3"/><path d="M48 22v6M48 42v10" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round"/><path d="M86 30l6-4M86 40h8" stroke="#FFD36E" strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'picnic') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 44h60l-6 22H36z" fill="#FFFFFF"/><path d="M42 44a18 14 0 0 1 36 0" stroke="#FFFFFF" strokeWidth="4" fill="none"/><path d="M36 52h48M40 60h40" stroke="#FFD36E" strokeWidth="3"/></g></svg>);
  if (art === 'busstop') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="34" y="26" width="46" height="32" rx="6" fill="#FFFFFF"/><rect x="40" y="32" width="14" height="10" rx="2" fill="#FFD36E"/><rect x="58" y="32" width="14" height="10" rx="2" fill="#FFD36E"/><circle cx="44" cy="60" r="4" fill="#FFFFFF"/><circle cx="70" cy="60" r="4" fill="#FFFFFF"/><path d="M90 66V24" stroke="#FFFFFF" strokeWidth="3"/><rect x="84" y="16" width="12" height="10" rx="2" fill="#FFD36E"/></g></svg>);
  if (art === 'react') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="45" cy="38" r="18" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><circle cx="39" cy="33" r="2.5" fill={'#FFFFFF'}/><circle cx="51" cy="33" r="2.5" fill={'#FFFFFF'}/><path d="M37 43 Q45 51 53 43" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinecap="round"/><path d="M72 22 L80 22 L78 44" fill="none" stroke={'#FFD36E'} strokeWidth="4" strokeLinecap="round"/><circle cx="77" cy="54" r="3" fill={'#FFD36E'}/><path d="M86 30 l8 -8 M88 42 l10 0" stroke={'#FFD36E'} strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'bytheway') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M20 60 Q40 20 60 40 T100 24" fill="none" stroke={'#FFFFFF'} strokeWidth="4" strokeLinecap="round"/><path d="M92 16 L102 24 L92 32" fill="none" stroke={'#FFD36E'} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="20" cy="60" r="5" fill={'#FFD36E'}/></g></svg>);
  if (art === 'fillers') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="22" y="20" width="58" height="34" rx="12" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M36 54 L32 66 L46 54" fill={'#FFFFFF'}/><circle cx="40" cy="37" r="3" fill={'#FFD36E'}/><circle cx="51" cy="37" r="3" fill={'#FFD36E'}/><circle cx="62" cy="37" r="3" fill={'#FFD36E'}/><text x="90" y="44" fill={'#FFFFFF'} fontSize="22" fontWeight="700">?</text></g></svg>);
  if (art === 'reunion') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="42" cy="28" r="9" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M28 62 Q42 42 56 62" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><circle cx="78" cy="28" r="9" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M64 62 Q78 42 92 62" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M60 18 l0 -8 M54 20 l-4 -6 M66 20 l4 -6" stroke={'#FFD36E'} strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'inlaws') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 40 L60 18 L90 40" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinejoin="round"/><rect x="36" y="40" width="48" height="28" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><rect x="54" y="50" width="12" height="18" fill={'#FFD36E'}/><path d="M60 30 c-4 -6 -10 0 0 6 c10 -6 4 -12 0 -6z" fill={'#FFD36E'}/></g></svg>);
  if (art === 'localtips') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 14 C46 14 38 24 38 34 C38 48 60 68 60 68 C60 68 82 48 82 34 C82 24 74 14 60 14z" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><circle cx="60" cy="34" r="7" fill={'#FFD36E'}/><path d="M20 70 L100 70" stroke={'#FFFFFF'} strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'seatmate') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="26" y="22" width="26" height="34" rx="6" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><rect x="68" y="22" width="26" height="34" rx="6" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M22 56 L56 56 M64 56 L98 56" stroke={'#FFFFFF'} strokeWidth="3" strokeLinecap="round"/><path d="M50 40 L70 40" stroke={'#FFD36E'} strokeWidth="4" strokeLinecap="round"/><path d="M30 64 L30 70 M90 64 L90 70" stroke={'#FFFFFF'} strokeWidth="3"/></g></svg>);
  if (art === 'waitfor') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="60" cy="40" r="22" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M60 26 L60 40 L70 46" fill="none" stroke={'#FFD36E'} strokeWidth="4" strokeLinecap="round"/><path d="M92 30 q8 10 0 20 M100 24 q14 16 0 32" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'startend') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="24" cy="40" r="7" fill={'#FFD36E'}/><path d="M34 40 L86 40" stroke={'#FFFFFF'} strokeWidth="3" strokeDasharray="6 6"/><path d="M90 24 L90 56" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M90 24 L106 30 L90 36" fill={'#FFD36E'}/></g></svg>);
  if (art === 'actually') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="24" y="18" width="72" height="40" rx="12" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M40 64 L36 72 L50 60" fill={'#FFFFFF'}/><text x="60" y="46" textAnchor="middle" fill={'#FFD36E'} fontSize="22" fontWeight="700">!</text></g></svg>);
  if (art === 'funfunny') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="40" cy="40" r="17" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M31 44 Q40 54 49 44" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinecap="round"/><circle cx="34" cy="35" r="2.5" fill={'#FFFFFF'}/><circle cx="46" cy="35" r="2.5" fill={'#FFFFFF'}/><circle cx="82" cy="40" r="17" fill="none" stroke={'#FFD36E'} strokeWidth="3"/><path d="M72 42 Q82 58 92 42 Z" fill={'#FFD36E'}/><path d="M75 34 l5 2 M89 34 l-5 2" stroke={'#FFD36E'} strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'guitar') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="46" cy="50" r="15" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><circle cx="62" cy="38" r="11" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><circle cx="52" cy="46" r="4" fill={'#FFD36E'}/><path d="M66 34 L96 12" stroke={'#FFFFFF'} strokeWidth="4" strokeLinecap="round"/><path d="M92 10 l6 6" stroke={'#FFD36E'} strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'nutrition') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 24 C44 20 32 32 36 48 C40 62 52 68 60 62 C68 68 80 62 84 48 C88 32 76 20 60 24z" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M60 24 C60 16 64 12 70 10" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinecap="round"/><path d="M64 16 C72 10 80 14 82 18 C74 22 68 20 64 16z" fill={'#FFD36E'}/></g></svg>);
  if (art === 'boat') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M24 50 L96 50 L86 62 L34 62 Z" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinejoin="round"/><path d="M60 50 L60 16 L84 44 Z" fill={'#FFD36E'}/><path d="M18 70 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke={'#FFFFFF'} strokeWidth="2.5"/></g></svg>);
  if (art === 'newyear') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M60 40 L60 14 M60 40 L80 22 M60 40 L40 22 M60 40 L86 42 M60 40 L34 42" stroke={'#FFD36E'} strokeWidth="3" strokeLinecap="round"/><circle cx="60" cy="40" r="4" fill={'#FFFFFF'}/><path d="M20 70 Q60 58 100 70" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/></g></svg>);
  if (art === 'myown') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 44 L60 20 L90 44 L90 66 L30 66 Z" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinejoin="round"/><circle cx="60" cy="48" r="6" fill={'#FFD36E'}/><path d="M60 54 L60 66" stroke={'#FFD36E'} strokeWidth="3"/></g></svg>);
  if (art === 'becauseof') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="30" cy="40" r="10" fill={'#FFD36E'}/><path d="M44 40 L80 40" stroke={'#FFFFFF'} strokeWidth="3"/><path d="M74 32 L84 40 L74 48" fill="none" stroke={'#FFFFFF'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><rect x="88" y="30" width="20" height="20" rx="4" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/></g></svg>);
  if (art === 'whatwhich') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><circle cx="40" cy="40" r="16" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><circle cx="80" cy="40" r="16" fill={'#FFD36E'}/><text x="60" y="74" textAnchor="middle" fill={'#FFFFFF'} fontSize="16" fontWeight="700">?</text></g></svg>);
  if (art === 'senses') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M20 40 Q40 18 60 40 Q40 62 20 40 Z" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><circle cx="40" cy="40" r="5" fill={'#FFD36E'}/><path d="M78 26 q-8 8 0 16 q8 8 0 16 M92 26 q-8 8 0 16 q8 8 0 16" fill="none" stroke={'#FFD36E'} strokeWidth="3" strokeLinecap="round"/></g></svg>);
  if (art === 'fastfood') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 42 Q30 24 60 24 Q90 24 90 42 Z" fill={'#FFD36E'}/><rect x="28" y="46" width="64" height="6" rx="3" fill={'#FFFFFF'}/><path d="M30 56 L90 56 Q90 66 80 66 L40 66 Q30 66 30 56 Z" fill={'#FFD36E'}/></g></svg>);
  if (art === 'stadium') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><ellipse cx="60" cy="44" rx="44" ry="20" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><ellipse cx="60" cy="44" rx="24" ry="9" fill="none" stroke={'#FFD36E'} strokeWidth="3"/><path d="M60 35 L60 53" stroke={'#FFD36E'} strokeWidth="2"/></g></svg>);
  if (art === 'lostphone') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><rect x="42" y="12" width="32" height="56" rx="6" fill="none" stroke={'#FFFFFF'} strokeWidth="3"/><text x="58" y="48" textAnchor="middle" fill={'#FFD36E'} fontSize="22" fontWeight="700">?</text><path d="M84 22 q8 6 0 14 M92 16 q14 12 0 26" fill="none" stroke={'#FFFFFF'} strokeWidth="2.5" strokeLinecap="round"/></g></svg>);
  if (art === 'aquarium') return (<svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true"><g><path d="M30 40 Q50 22 74 40 Q50 58 30 40 Z" fill={'#FFD36E'}/><path d="M74 40 L92 28 L92 52 Z" fill={'#FFD36E'}/><circle cx="42" cy="37" r="2.5" fill={'#FFFFFF'}/><circle cx="22" cy="22" r="3" fill="none" stroke={'#FFFFFF'} strokeWidth="2"/><circle cx="28" cy="12" r="2" fill="none" stroke={'#FFFFFF'} strokeWidth="2"/></g></svg>);
  if (art === 'cafe')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="8" y="58" width="104" height="6" rx="3" fill="#14295C" opacity=".25" />
        <path d="M22 30h30v14a15 15 0 0 1-30 0z" fill="#FFFFFF" />
        <path d="M52 34h4a6 6 0 0 1 0 12h-4" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <path d="M30 22c-2-3 2-4 0-8M40 22c-2-3 2-4 0-8" stroke="#FF7A66" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="86" cy="44" r="14" fill="#FFD36E" />
        <path d="M76 44h20" stroke="#E8B64A" strokeWidth="3" />
        <rect x="70" y="14" width="34" height="14" rx="7" fill="#FF7A66" />
        <path d="M78 21h18" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'city')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="30" width="20" height="34" rx="3" fill="#FFFFFF" opacity=".9" />
        <rect x="34" y="18" width="24" height="46" rx="3" fill="#6FE0BF" />
        <rect x="62" y="36" width="18" height="28" rx="3" fill="#FFFFFF" opacity=".75" />
        <path d="M92 18a12 12 0 0 1 12 12c0 9-12 20-12 20S80 39 80 30a12 12 0 0 1 12-12z" fill="#FF7A66" />
        <circle cx="92" cy="30" r="4.5" fill="#fff" />
        <path d="M6 66h108" stroke="#14295C" strokeOpacity=".3" strokeWidth="4" strokeDasharray="8 6" />
      </svg>
    );
  if (art === 'phone')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="12" width="30" height="56" rx="7" fill="#FFFFFF" />
        <rect x="19" y="20" width="20" height="34" rx="3" fill="#6FE0BF" />
        <circle cx="29" cy="61" r="2.6" fill="#14295C" opacity=".4" />
        <rect x="56" y="24" width="54" height="36" rx="6" fill="#FFFFFF" opacity=".92" />
        <path d="M58 27l25 18 25-18" stroke="#FF7A66" strokeWidth="3.5" fill="none" strokeLinejoin="round" />
        <circle cx="106" cy="22" r="7" fill="#FF7A66" />
      </svg>
    );
  if (art === 'travel')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="16" y="30" width="44" height="34" rx="6" fill="#FFFFFF" />
        <path d="M30 30v-7a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v7" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <path d="M16 44h44" stroke="#14295C" strokeOpacity=".25" strokeWidth="4" />
        <rect x="34" y="40" width="8" height="8" rx="2" fill="#FF7A66" />
        <path d="M70 34l38-14-8 12 10 4-10 4 8 12z" fill="#6FE0BF" />
        <path d="M66 64h46" stroke="#14295C" strokeOpacity=".3" strokeWidth="4" strokeDasharray="8 6" />
      </svg>
    );
  if (art === 'meeting')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <ellipse cx="60" cy="54" rx="44" ry="12" fill="#FFFFFF" />
        <circle cx="26" cy="30" r="9" fill="#6FE0BF" />
        <circle cx="60" cy="24" r="9" fill="#FF7A66" />
        <circle cx="94" cy="30" r="9" fill="#FFD36E" />
        <rect x="44" y="47" width="32" height="8" rx="3" fill="#14295C" opacity=".25" />
      </svg>
    );
  if (art === 'legal')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="14" y="10" width="44" height="58" rx="5" fill="#FFFFFF" />
        <path d="M22 22h28M22 30h28M22 38h20" stroke="#14295C" strokeOpacity=".35" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M22 56c5-6 8 4 13-2s6 2 10-1" stroke="#FF7A66" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M88 16v46M74 62h28" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M70 24h36" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M70 24l-7 16h14zM106 24l-7 16h14z" fill="#6FE0BF" />
      </svg>
    );
  if (art === 'people')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="28" r="11" fill="#FFD36E" />
        <path d="M20 66c0-12 8-20 18-20s18 8 18 20z" fill="#FFFFFF" />
        <circle cx="80" cy="28" r="11" fill="#6FE0BF" />
        <path d="M62 66c0-12 8-20 18-20s18 8 18 20z" fill="#FF7A66" />
        <rect x="86" y="6" width="28" height="16" rx="8" fill="#FFFFFF" />
        <path d="M92 14h16" stroke="#14295C" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'home')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M18 38 50 12l32 26" stroke="#FF7A66" strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="26" y="36" width="48" height="30" rx="3" fill="#FFFFFF" />
        <rect x="44" y="46" width="12" height="20" rx="2" fill="#6FE0BF" />
        <rect x="31" y="42" width="9" height="9" rx="1.5" fill="#FFD36E" />
        <circle cx="96" cy="44" r="12" fill="#6FE0BF" />
        <rect x="94" y="54" width="4" height="12" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'shop')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M22 30h42l-4 34H26z" fill="#FFFFFF" />
        <path d="M34 30v-6a9 9 0 0 1 18 0v6" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <rect x="70" y="20" width="36" height="22" rx="5" fill="#FF7A66" transform="rotate(-10 88 31)" />
        <circle cx="78" cy="29" r="3" fill="#FFFFFF" />
        <path d="M86 50h20M86 58h14" stroke="#6FE0BF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'fun')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M18 46v-6a22 22 0 0 1 44 0v6" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="12" y="44" width="13" height="20" rx="5" fill="#FF7A66" />
        <rect x="55" y="44" width="13" height="20" rx="5" fill="#FF7A66" />
        <path d="M86 18v30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M86 18l18 -5v10l-18 5z" fill="#FFFFFF" />
        <circle cx="80" cy="50" r="7" fill="#6FE0BF" />
        <circle cx="102" cy="60" r="9" fill="#FFD36E" />
        <path d="M94 56c5 2 11 2 16 0" stroke="#E8B64A" strokeWidth="2.5" fill="none" />
      </svg>
    );
  if (art === 'nature')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="88" cy="22" r="11" fill="#FFD36E" />
        <path d="M6 66l30-38 18 22 14-14 30 30z" fill="#FFFFFF" />
        <path d="M30 36l6-8 6 8-6 3z" fill="#6FE0BF" />
        <path d="M70 66l18-20 26 20z" fill="#6FE0BF" />
        <rect x="14" y="10" width="40" height="13" rx="6.5" fill="#FFFFFF" opacity=".7" />
        <path d="M6 68h108" stroke="#14295C" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (art === 'food')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="44" cy="44" r="24" fill="#FFFFFF" />
        <circle cx="44" cy="44" r="15" fill="#6FE0BF" />
        <circle cx="39" cy="40" r="4" fill="#FF7A66" />
        <circle cx="50" cy="48" r="3.5" fill="#FFD36E" />
        <path d="M10 22v42M6 22v10a4 4 0 0 0 8 0V22" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M78 22c6 0 6 14 0 16v26" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <rect x="88" y="40" width="26" height="22" rx="5" fill="#FF7A66" />
        <path d="M86 40h30" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <path d="M96 34c-2-3 2-4 0-8M106 34c-2-3 2-4 0-8" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'story')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M10 22c14-6 26-6 40 2v42c-14-8-26-8-40-2z" fill="#FFFFFF" />
        <path d="M90 22c-14-6-26-6-40 2v42c14-8 26-8 40-2z" fill="#FFFFFF" opacity=".85" />
        <path d="M18 34c8-3 16-3 24 1M18 44c8-3 16-3 24 1M58 35c8-4 16-4 24-1" stroke="#14295C" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" />
        <rect x="88" y="10" width="26" height="30" rx="3" fill="#FFD36E" transform="rotate(8 101 25)" />
        <rect x="91" y="13" width="20" height="18" rx="2" fill="#6FE0BF" transform="rotate(8 101 25)" />
        <circle cx="104" cy="58" r="10" fill="#FF7A66" />
        <path d="M104 52v6l4 3" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (art === 'news')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="14" width="56" height="52" rx="5" fill="#FFFFFF" />
        <rect x="17" y="21" width="42" height="8" rx="2" fill="#14295C" opacity=".35" />
        <rect x="17" y="35" width="18" height="16" rx="2" fill="#6FE0BF" />
        <path d="M40 37h19M40 44h19M40 51h12M17 58h42" stroke="#14295C" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" />
        <rect x="74" y="20" width="40" height="24" rx="10" fill="#FF7A66" />
        <path d="M84 44l-3 9 11-9" fill="#FF7A66" />
        <rect x="80" y="50" width="34" height="18" rx="8" fill="#FFD36E" />
        <path d="M84 32h24M84 59h18" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'culture')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="32" width="48" height="32" rx="4" fill="#FFFFFF" />
        <path d="M10 22l46-8 2 12-46 8z" fill="#FFFFFF" opacity=".85" />
        <path d="M20 20l6 11M34 18l6 11M48 15l6 11" stroke="#14295C" strokeOpacity=".35" strokeWidth="3" />
        <path d="M28 42v14l12-7z" fill="#FF7A66" />
        <path d="M80 18v34" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M80 18l20-6v10l-20 6z" fill="#FFFFFF" />
        <circle cx="74" cy="54" r="7" fill="#6FE0BF" />
        <rect x="88" y="40" width="24" height="28" rx="3" fill="#FFD36E" />
        <path d="M94 48h12M94 54h8" stroke="#E8B64A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (art === 'health')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M40 64S12 47 12 30a14 14 0 0 1 28-4 14 14 0 0 1 28 4c0 17-28 34-28 34z" fill="#FF7A66" />
        <path d="M20 36h10l5-9 7 17 5-8h12" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="80" y="38" width="30" height="6" rx="3" fill="#FFFFFF" />
        <rect x="76" y="30" width="8" height="22" rx="3" fill="#6FE0BF" />
        <rect x="106" y="30" width="8" height="22" rx="3" fill="#6FE0BF" />
        <circle cx="96" cy="16" r="8" fill="#FFD36E" />
      </svg>
    );
  if (art === 'world')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="46" cy="42" r="26" fill="#FFFFFF" />
        <ellipse cx="46" cy="42" rx="11" ry="26" stroke="#6FE0BF" strokeWidth="3" fill="none" />
        <path d="M20 42h52M24 29h44M24 55h44" stroke="#6FE0BF" strokeWidth="3" strokeLinecap="round" />
        <path d="M76 24c12-12 24-10 32-2" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="3" fill="none" strokeDasharray="5 5" />
        <path d="M102 16l12 7-13 4 3-5z" fill="#FF7A66" />
        <circle cx="98" cy="56" r="8" fill="#FFD36E" />
      </svg>
    );
  if (art === 'dream')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M24 46a12 12 0 0 1 4-23 16 16 0 0 1 30-4 13 13 0 0 1 18 12 10 10 0 0 1-4 19H30a10 10 0 0 1-6-4z" fill="#FFFFFF" />
        <circle cx="30" cy="60" r="4.5" fill="#FFFFFF" opacity=".8" />
        <circle cx="22" cy="69" r="3" fill="#FFFFFF" opacity=".6" />
        <path d="M98 10l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#FFD36E" />
        <path d="M100 44a12 12 0 1 0 6 20 10 10 0 0 1-6-20z" fill="#6FE0BF" />
        <path d="M40 36h22" stroke="#FF7A66" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  if (art === 'fix')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 40 44 14l30 26" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="22" y="38" width="44" height="28" rx="3" fill="#FFFFFF" />
        <rect x="38" y="48" width="12" height="18" rx="2" fill="#6FE0BF" />
        <path d="M86 66l18-32" stroke="#FFD36E" strokeWidth="6" strokeLinecap="round" />
        <rect x="91" y="22" width="30" height="12" rx="3" fill="#FF7A66" transform="rotate(30 106 28)" />
      </svg>
    );
  if (art === 'mood')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="36" cy="40" r="22" fill="#FFD36E" />
        <circle cx="29" cy="35" r="2.8" fill="#14295C" />
        <circle cx="43" cy="35" r="2.8" fill="#14295C" />
        <path d="M27 45c5 6 13 6 18 0" stroke="#14295C" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="86" cy="44" r="18" fill="#FFFFFF" />
        <circle cx="80" cy="41" r="2.5" fill="#14295C" />
        <circle cx="92" cy="41" r="2.5" fill="#14295C" />
        <path d="M80 51h12" stroke="#14295C" strokeWidth="3" strokeLinecap="round" />
        <path d="M100 14c-3-5 4-8 6-3 2-5 9-2 6 3l-6 6z" fill="#FF7A66" />
      </svg>
    );
  if (art === 'party')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <ellipse cx="30" cy="28" rx="13" ry="16" fill="#FF7A66" />
        <path d="M30 44c-3 8 3 12 0 22" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        <ellipse cx="54" cy="22" rx="11" ry="14" fill="#6FE0BF" />
        <path d="M54 36c3 8-3 12 0 26" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        <rect x="74" y="40" width="36" height="26" rx="3" fill="#FFFFFF" />
        <rect x="70" y="32" width="44" height="10" rx="3" fill="#FFD36E" />
        <path d="M92 32v34" stroke="#FF7A66" strokeWidth="5" />
        <path d="M92 32c-8-10-16-4-8 0zM92 32c8-10 16-4 8 0z" fill="#FF7A66" />
      </svg>
    );
  if (art === 'sport')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="42" r="24" fill="#FFFFFF" />
        <path d="M38 32l9 7-3 11H32l-3-11z" fill="#14295C" opacity=".8" />
        <path d="M38 32V18M47 39l13-4M44 50l8 11M32 50l-8 11M29 39l-13-4" stroke="#14295C" strokeOpacity=".5" strokeWidth="2.5" />
        <path d="M80 16h26v10a13 13 0 0 1-26 0z" fill="#FFD36E" />
        <path d="M80 20h-6a7 7 0 0 0 7 9M106 20h6a7 7 0 0 1-7 9" stroke="#FFD36E" strokeWidth="3" fill="none" />
        <rect x="89" y="38" width="8" height="12" fill="#FFD36E" />
        <rect x="81" y="50" width="24" height="8" rx="2" fill="#FF7A66" />
      </svg>
    );
  if (art === 'money')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="10" y="20" width="56" height="36" rx="6" fill="#FFFFFF" />
        <rect x="10" y="28" width="56" height="7" fill="#14295C" opacity=".3" />
        <rect x="17" y="43" width="18" height="6" rx="2" fill="#6FE0BF" />
        <ellipse cx="92" cy="62" rx="16" ry="5" fill="#E8B64A" />
        <rect x="76" y="50" width="32" height="12" fill="#E8B64A" />
        <ellipse cx="92" cy="50" rx="16" ry="5" fill="#FFD36E" />
        <ellipse cx="92" cy="40" rx="16" ry="5" fill="#E8B64A" />
        <rect x="76" y="34" width="32" height="6" fill="#E8B64A" />
        <ellipse cx="92" cy="34" rx="16" ry="5" fill="#FFD36E" />
        <circle cx="104" cy="16" r="7" fill="#FF7A66" />
      </svg>
    );
  if (art === 'clock')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="38" cy="42" r="25" fill="#FFD36E" />
        <circle cx="38" cy="42" r="20" fill="#FFFFFF" />
        <path d="M38 25v4M38 55v4M21 42h4M51 42h4" stroke="#14295C" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
        <path d="M38 42V31M38 42l8 5" stroke="#14295C" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="38" cy="42" r="2.8" fill="#FF7A66" />
        <rect x="74" y="22" width="38" height="42" rx="4" fill="#FFFFFF" />
        <path d="M74 33V26a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v7z" fill="#FF7A66" />
        <path d="M84 17v9M102 17v9" stroke="#14295C" strokeWidth="3" strokeLinecap="round" />
        <path d="M81 41h6M91 41h6M101 41h4M81 49h6M91 49h6M81 57h6" stroke="#6FE0BF" strokeWidth="4" strokeLinecap="round" />
        <rect x="99" y="46" width="8" height="7" rx="2" fill="#FF7A66" />
      </svg>
    );
  if (art === 'pets')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <ellipse cx="40" cy="52" rx="15" ry="12" fill="#FFFFFF" />
        <ellipse cx="23" cy="36" rx="5.5" ry="7" fill="#FFFFFF" />
        <ellipse cx="33" cy="25" rx="5.5" ry="7.5" fill="#FFFFFF" />
        <ellipse cx="47" cy="25" rx="5.5" ry="7.5" fill="#FFFFFF" />
        <ellipse cx="57" cy="36" rx="5.5" ry="7" fill="#FFFFFF" />
        <g transform="rotate(-25 90 50)">
          <rect x="76" y="45" width="28" height="10" fill="#FFD36E" />
          <circle cx="76" cy="44" r="6" fill="#FFD36E" />
          <circle cx="76" cy="56" r="6" fill="#FFD36E" />
          <circle cx="104" cy="44" r="6" fill="#FFD36E" />
          <circle cx="104" cy="56" r="6" fill="#FFD36E" />
        </g>
        <path d="M96 14c-3-5 4-8 6-3 2-5 9-2 6 3l-6 6z" fill="#FF7A66" />
      </svg>
    );
  if (art === 'study')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M12 26c14-5 28-4 40 3v38c-12-7-26-8-40-3z" fill="#FFFFFF" />
        <path d="M92 26c-14-5-28-4-40 3v38c12-7 26-8 40-3z" fill="#FFFFFF" opacity=".85" />
        <path d="M52 29v38" stroke="#14295C" strokeOpacity=".35" strokeWidth="2" />
        <path d="M19 36c9-3 18-2 26 2M19 45c9-3 18-2 26 2M19 54c9-3 18-2 26 2M59 38c8-4 17-5 26-2M59 47c8-4 17-5 26-2" stroke="#14295C" strokeOpacity=".3" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <g transform="rotate(25 106 40)">
          <rect x="101" y="18" width="10" height="38" fill="#FFD36E" />
          <rect x="101" y="12" width="10" height="7" rx="2" fill="#FF7A66" />
          <path d="M101 56l5 10 5-10z" fill="#E8B64A" />
          <path d="M104.5 63l1.5 3 1.5-3z" fill="#14295C" />
        </g>
      </svg>
    );
  if (art === 'planet')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <circle cx="102" cy="17" r="9" fill="#FFD36E" />
        <rect x="56" y="34" width="16" height="34" fill="#FFFFFF" />
        <rect x="74" y="24" width="14" height="44" fill="#FFFFFF" opacity=".85" />
        <rect x="90" y="40" width="18" height="28" fill="#FFFFFF" />
        <path d="M61 41h6M61 49h6M61 57h6M79 31h4M79 39h4M79 47h4M79 55h4M95 47h8M95 55h8" stroke="#14295C" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" />
        <path d="M14 66C12 40 30 22 52 18c2 26-12 46-38 48z" fill="#6FE0BF" />
        <path d="M16 64L46 26" stroke="#14295C" strokeOpacity=".35" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="10" y="67" width="100" height="4" rx="2" fill="#6FE0BF" opacity=".6" />
      </svg>
    );
  if (art === 'wifi')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <rect x="18" y="10" width="36" height="60" rx="7" fill="#FFFFFF" />
        <rect x="23" y="18" width="26" height="40" rx="2" fill="#14295C" opacity=".12" />
        <rect x="26" y="23" width="17" height="8" rx="4" fill="#6FE0BF" />
        <rect x="30" y="35" width="16" height="8" rx="4" fill="#FF7A66" />
        <rect x="26" y="47" width="12" height="7" rx="3.5" fill="#6FE0BF" />
        <circle cx="36" cy="64" r="2.5" fill="#14295C" opacity=".35" />
        <path d="M70 40a26 26 0 0 1 36 0M76 47a17 17 0 0 1 24 0M82 54a8 8 0 0 1 12 0" stroke="#FFD36E" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="88" cy="62" r="3.5" fill="#FFD36E" />
        <rect x="92" y="10" width="16" height="9" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="108" y="12.5" width="2.5" height="4" rx="1" fill="#FFFFFF" />
        <rect x="94" y="12" width="6" height="5" fill="#FF7A66" />
      </svg>
    );
  if (art === 'move')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M14 34l8-12h34l8 12z" fill="#FFD36E" />
        <rect x="14" y="34" width="50" height="34" rx="3" fill="#E8B64A" />
        <rect x="34" y="34" width="10" height="34" fill="#FFFFFF" opacity=".35" />
        <rect x="19" y="45" width="11" height="8" rx="1.5" fill="#FFFFFF" />
        <path d="M76 42l17-15 17 15v26H76z" fill="#FFFFFF" />
        <rect x="88" y="52" width="10" height="16" rx="1.5" fill="#6FE0BF" />
        <g transform="rotate(-30 96 14)">
          <circle cx="86" cy="14" r="5" fill="none" stroke="#FF7A66" strokeWidth="3" />
          <path d="M91 14h15M102 14v4M106 14v3" stroke="#FF7A66" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    );
  if (art === 'friends')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <g transform="rotate(12 40 48)">
          <path d="M24 40c-9 0-9 14 0 14" stroke="#FFFFFF" strokeWidth="4" fill="none" />
          <rect x="24" y="30" width="28" height="36" rx="5" fill="#FFFFFF" />
          <rect x="24" y="30" width="28" height="7" rx="3" fill="#FFD36E" />
        </g>
        <g transform="rotate(-12 80 48)">
          <path d="M96 40c9 0 9 14 0 14" stroke="#6FE0BF" strokeWidth="4" fill="none" />
          <rect x="68" y="30" width="28" height="36" rx="5" fill="#6FE0BF" />
          <rect x="68" y="30" width="28" height="7" rx="3" fill="#FFD36E" />
        </g>
        <path d="M60 6l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFD36E" />
        <circle cx="20" cy="16" r="5" fill="#FF7A66" />
        <circle cx="102" cy="14" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  if (art === 'science')
    return (
      <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
        <path d="M30 12h16v4h-2v16l14 26a6 6 0 0 1-5 9H23a6 6 0 0 1-5-9l14-26V16h-2z" fill="#FFFFFF" />
        <path d="M23.4 48h29.2L58 58a6 6 0 0 1-5 9H23a6 6 0 0 1-5-9z" fill="#6FE0BF" />
        <circle cx="33" cy="57" r="2.6" fill="#FFFFFF" />
        <circle cx="42" cy="61" r="2" fill="#FFFFFF" />
        <circle cx="38" cy="40" r="1.8" fill="#14295C" opacity=".3" />
        <ellipse cx="90" cy="42" rx="22" ry="8" fill="none" stroke="#FFD36E" strokeWidth="3" />
        <ellipse cx="90" cy="42" rx="22" ry="8" fill="none" stroke="#FFD36E" strokeWidth="3" transform="rotate(60 90 42)" />
        <ellipse cx="90" cy="42" rx="22" ry="8" fill="none" stroke="#FFD36E" strokeWidth="3" transform="rotate(-60 90 42)" />
        <circle cx="90" cy="42" r="5" fill="#FF7A66" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 80" className="unit-art" aria-hidden="true">
      <rect x="10" y="14" width="58" height="30" rx="12" fill="#FFFFFF" />
      <path d="M22 44l-4 10 14-10" fill="#FFFFFF" />
      <path d="M22 26h34M22 33h22" stroke="#14295C" strokeOpacity=".35" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="52" y="36" width="58" height="28" rx="12" fill="#6FE0BF" />
      <path d="M98 64l4 9-14-9" fill="#6FE0BF" />
      <path d="M64 47h34M64 54h18" stroke="#14295C" strokeOpacity=".35" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="104" cy="18" r="8" fill="#FF7A66" />
    </svg>
  );
}
