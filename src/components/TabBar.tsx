import type { View } from '../types';
import { Icon, type IconName } from './Icon';

const TABS: { name: View['name']; label: string; icon: IconName }[] = [
  { name: 'home', label: 'Início', icon: 'home' },
  { name: 'map', label: 'Trilha', icon: 'map' },
  { name: 'review', label: 'Revisar', icon: 'review' },
  { name: 'translate', label: 'Traduzir', icon: 'translate' },
  { name: 'profile', label: 'Perfil', icon: 'user' },
];

export function TabBar({ current, onGo, reviewCount }: { current: View['name']; onGo: (v: View['name']) => void; reviewCount: number }) {
  return (
    <nav className="tabbar" aria-label="Navegação principal">
      {TABS.map((t) => (
        <button key={t.name} className={`tab ${current === t.name ? 'active' : ''}`} aria-current={current === t.name ? 'page' : undefined} onClick={() => onGo(t.name)}>
          <span className="tab-icon">
            <Icon name={t.icon} />
            {t.name === 'review' && reviewCount > 0 && (
              <span className="badge" aria-hidden="true">
                {reviewCount > 9 ? '9+' : reviewCount}
              </span>
            )}
          </span>
          <span>
            {t.label}
            {t.name === 'review' && reviewCount > 0 && <span className="sr-only"> ({reviewCount} para hoje)</span>}
          </span>
        </button>
      ))}
    </nav>
  );
}
