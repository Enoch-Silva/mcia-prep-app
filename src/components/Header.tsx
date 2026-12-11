import { useEffect, useRef } from 'react';
import type { View } from '../types';
import { useTheme } from '../lib/theme';
import { BrandMark, UiIcon } from './Icons';

const NAV: { v: View; label: string; short?: string }[] = [
  { v: 'home', label: 'Início' },
  { v: 'exam', label: 'Simulado' },
  { v: 'practice', label: 'Prática' },
  { v: 'review', label: 'Revisão' },
  { v: 'guide', label: 'Guia de estudo', short: 'Guia' },
];

export default function Header({ active, onGo }: { active: View; onGo: (v: View) => void }) {
  const { theme, toggle } = useTheme();
  const next = theme === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro';
  const navRef = useRef<HTMLElement>(null);

  // Em ecrãs estreitos a navegação desliza: esbate o lado onde há mais itens escondidos.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const update = () => {
      const fade = [nav.scrollLeft > 1 && 'l', nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 1 && 'r'].filter(Boolean).join(' ');
      if (fade) nav.dataset.fade = fade;
      else delete nav.dataset.fade;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(nav);
    nav.addEventListener('scroll', update, { passive: true });
    return () => {
      ro.disconnect();
      nav.removeEventListener('scroll', update);
    };
  }, []);

  // Mantém o item ativo à vista (por exemplo, ao abrir a app em #guia num telemóvel).
  useEffect(() => {
    const nav = navRef.current;
    const b = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !b) return;
    const n = nav.getBoundingClientRect();
    const r = b.getBoundingClientRect();
    if (r.left < n.left || r.right > n.right) nav.scrollLeft += r.left - n.left - (n.width - r.width) / 2;
  }, [active]);

  return (
    <header className="top">
      <div className="wrap">
        <button className="brand" onClick={() => onGo('home')} aria-label="Ir para o início">
          <BrandMark size={40} />
          <span>
            <b>Integration Architect</b>
            <small>Preparação offline</small>
          </span>
        </button>
        <nav ref={navRef} className="nav" aria-label="Secções da app">
          {NAV.map((n) => (
            <button key={n.v} aria-current={active === n.v ? 'page' : undefined} onClick={() => onGo(n.v)}>
              {n.short ? (
                <>
                  {n.short}
                  <span className="lg">{n.label.slice(n.short.length)}</span>
                </>
              ) : (
                n.label
              )}
            </button>
          ))}
        </nav>
        <button className="theme" onClick={toggle} aria-label={next} title={next}>
          <UiIcon name={theme === 'dark' ? 'sun' : 'moon'} size={22} />
        </button>
      </div>
    </header>
  );
}
