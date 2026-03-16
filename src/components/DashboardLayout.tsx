'use client';

import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import ThemeSwitcher from './ThemeSwitcher';
import NotificationBell from './NotificationBell';
import config from '../../dashboard.config';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname === '';
    return pathname.startsWith(href);
  };

  // Use first 5 nav items for mobile bottom bar
  const mobileNav = config.nav.slice(0, 5);

  return (
    <div className="fixed inset-0 z-[100] flex bg-[var(--dark-bg)]">
      {/* Desktop sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="h-12 flex items-center justify-between px-5 bg-[var(--dark-surface)] border-b border-[var(--dark-border)] shrink-0">
          <div className="flex items-center gap-3">
            <span className="md:hidden text-lg neon-text" style={{ fontFamily: 'var(--font-orbitron)' }}>
              {config.logo}
            </span>
            <span className="text-[10px] text-base-content/40 tracking-[0.2em]" style={{ fontFamily: 'var(--font-orbitron)' }}>
              {config.name} {config.version}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {config.notifications.enabled && <NotificationBell />}
            <ThemeSwitcher />
            <span className="text-[10px] text-base-content/40 tracking-widest">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </span>
            <span className="status-online" />
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-3 md:p-8 pb-24 md:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[101] bg-[var(--dark-surface)] border-t border-[var(--dark-border)] flex items-center justify-around px-2 pb-[env(safe-area-inset-bottom,0px)]" style={{ minHeight: '64px' }}>
        {mobileNav.map((item) => {
          const active = isActive(item.href);
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 py-2 px-4 rounded-lg transition-all min-w-[56px] min-h-[48px] justify-center
                ${active
                  ? 'text-[var(--neon-cyan)]'
                  : 'text-base-content/40 hover:text-base-content/60'
                }`}
            >
              <span className={`text-xl ${active ? 'drop-shadow-[0_0_6px_var(--neon-cyan)]' : ''}`}>{item.icon}</span>
              <span className="text-[10px] tracking-wider font-bold" style={{ fontFamily: 'var(--font-rajdhani)' }}>
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
