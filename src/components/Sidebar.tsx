'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import config from '../../dashboard.config';

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (item: typeof config.nav[0]) => {
    const match = item.match || item.href;
    if (item.href === '/') return pathname === '/' || pathname === '';
    return pathname.startsWith(match);
  };

  return (
    <aside className="w-64 min-h-screen flex flex-col bg-[var(--dark-surface)] border-r border-[var(--dark-border)]">
      {/* Header */}
      <div className="p-5 border-b border-[var(--dark-border)]">
        <Link href="/" className="block">
          <h1 className="text-lg font-bold neon-text tracking-wider" style={{ fontFamily: 'var(--font-orbitron)' }}>
            {config.logo} {config.name}
          </h1>
          <p className="text-[10px] text-base-content/40 mt-1 tracking-[0.25em]" style={{ fontFamily: 'var(--font-orbitron)' }}>
            {config.version} // {config.tagline}
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {config.nav.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold tracking-wider transition-all duration-200
                ${active
                  ? 'text-[var(--neon-cyan)] bg-[rgba(0,255,245,0.08)] border border-[var(--neon-cyan)]/30 shadow-[0_0_10px_rgba(0,255,245,0.15)]'
                  : 'text-base-content/50 hover:text-base-content/70 hover:bg-[rgba(255,255,255,0.03)] border border-transparent'
                }`}
              style={{ fontFamily: 'var(--font-rajdhani), sans-serif' }}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* External Links */}
      {config.externalLinks.length > 0 && (
        <div className="px-4 pt-3 pb-2 border-t border-[var(--dark-border)]">
          <div className="text-[10px] text-base-content/40 tracking-[0.2em] mb-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
            LINKS
          </div>
          {config.externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2 text-sm text-base-content/50 hover:text-[var(--neon-cyan)] transition-colors rounded-lg"
              style={{ fontFamily: 'var(--font-rajdhani), sans-serif' }}
            >
              <span className="text-lg">{link.icon}</span>
              <span className="tracking-wide font-semibold">{link.label}</span>
              <span className="ml-auto text-base-content/30 text-xs">↗</span>
            </a>
          ))}
        </div>
      )}

      {/* Status */}
      <div className="p-4 border-t border-[var(--dark-border)]">
        <div className="flex items-center gap-2 text-xs text-base-content/50 font-semibold">
          <span className="status-online"></span>
          <span>{config.statusText}</span>
        </div>
        <div className="text-[10px] text-base-content/40 mt-1 tracking-wider">
          {config.statusSubtext}
        </div>
      </div>
    </aside>
  );
}
