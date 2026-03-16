'use client';

import { useEffect, useRef, useState } from 'react';
import config from '../../dashboard.config';

function getStoredTheme(): string {
  if (typeof window === 'undefined') return config.defaultTheme;
  return localStorage.getItem(config.themeStorageKey) || config.defaultTheme;
}

function applyTheme(theme: string) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(config.themeStorageKey, theme);
}

export default function ThemeSwitcher() {
  const [current, setCurrent] = useState(config.defaultTheme);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = getStoredTheme();
    setCurrent(saved);
    applyTheme(saved);
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  const select = (themeId: string) => {
    setCurrent(themeId);
    applyTheme(themeId);
    setOpen(false);
  };

  const currentTheme = config.themes.find((t) => t.id === current);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2 py-1 rounded border border-[var(--dark-border)] bg-[var(--dark-bg)] hover:border-[var(--neon-cyan)] transition-colors text-[10px] tracking-wider text-base-content/60 hover:text-base-content/80"
        style={{ fontFamily: 'var(--font-orbitron)' }}
      >
        <span>🎨</span>
        <span className="hidden sm:inline uppercase">{currentTheme?.name ?? 'Theme'}</span>
      </button>

      <div
        className={`absolute right-0 top-full mt-1.5 z-50 min-w-[160px] rounded-lg border border-[var(--dark-border)] bg-[var(--dark-surface)] shadow-xl shadow-black/40 origin-top transition-all duration-150 ${
          open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className="py-1.5 max-h-[320px] overflow-y-auto">
          {config.themes.map((theme) => {
            const active = theme.id === current;
            return (
              <button
                key={theme.id}
                onClick={() => select(theme.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-left text-xs tracking-wide transition-colors ${
                  active
                    ? 'text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/5'
                    : 'text-base-content/60 hover:text-base-content/80 hover:bg-base-content/5'
                }`}
                style={{ fontFamily: 'var(--font-rajdhani)' }}
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-white/10"
                  style={{ backgroundColor: theme.preview }}
                />
                <span className="flex-1 font-semibold">{theme.name}</span>
                {active && <span className="text-[var(--neon-cyan)] text-sm">✓</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
