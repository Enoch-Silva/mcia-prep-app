import { useEffect, useState, useSyncExternalStore } from 'react';

// Tema claro/escuro. As cores vivem em styles.css com light-dark(): basta mudar o color-scheme da raiz.
// Sem escolha guardada a app segue o sistema; ao carregar no botão a escolha fica neste navegador.
// O index.html aplica a escolha guardada antes do primeiro desenho (mesma chave), para não piscar.

export type Theme = 'light' | 'dark';

const KEY = 'ia-prep-theme-v1';
const DARK = '(prefers-color-scheme: dark)';

function loadTheme(): Theme | null {
  try {
    const t = localStorage.getItem(KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
}

function saveTheme(t: Theme | null): void {
  try {
    if (t) localStorage.setItem(KEY, t);
    else localStorage.removeItem(KEY);
  } catch {
    /* armazenamento indisponível: o tema vale só nesta sessão */
  }
}

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(DARK);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const systemTheme = (): Theme => (window.matchMedia(DARK).matches ? 'dark' : 'light');

/** Tema em uso e função para alternar entre claro e escuro. */
export function useTheme() {
  const [choice, setChoice] = useState<Theme | null>(loadTheme);
  const system = useSyncExternalStore(subscribe, systemTheme);
  const theme = choice ?? system;

  useEffect(() => {
    const root = document.documentElement;
    if (choice) root.dataset.theme = choice;
    else delete root.dataset.theme;
    saveTheme(choice);
  }, [choice]);

  return { theme, toggle: () => setChoice(theme === 'dark' ? 'light' : 'dark') };
}
