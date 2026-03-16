'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import config from '../../dashboard.config';

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string | null;
  read: boolean;
  time: string;
}

const typeConfig = {
  info:    { icon: 'ℹ️', color: 'text-info' },
  warning: { icon: '⚠️', color: 'text-warning' },
  success: { icon: '✅', color: 'text-success' },
  error:   { icon: '🔴', color: 'text-error' },
};

// Demo notifications when no endpoint is configured
const demoNotifications: Notification[] = [
  { id: '1', type: 'success', title: 'Deployment complete', message: 'Production build deployed successfully', read: false, time: '2m ago' },
  { id: '2', type: 'info', title: 'New user signup', message: 'user@example.com registered', read: false, time: '15m ago' },
  { id: '3', type: 'warning', title: 'High memory usage', message: 'Server memory at 85%', read: true, time: '1h ago' },
  { id: '4', type: 'info', title: 'Scheduled backup', message: 'Daily backup completed', read: true, time: '3h ago' },
];

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<Notification[]>(demoNotifications);
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const fetchNotifications = useCallback(async () => {
    if (!config.notifications.endpoint) return;
    try {
      const res = await fetch(config.notifications.endpoint);
      const data = await res.json();
      setNotifications(data.data || []);
    } catch {
      // silently fail, keep demo data
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
    if (config.notifications.endpoint) {
      const interval = setInterval(fetchNotifications, config.notifications.pollInterval || 30000);
      return () => clearInterval(interval);
    }
  }, [fetchNotifications]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClick);
      return () => document.removeEventListener('mousedown', handleClick);
    }
  }, [isOpen]);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const dismiss = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="relative" ref={panelRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-1.5 rounded-lg transition-all hover:bg-base-content/10"
        aria-label="Notifications"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className={`w-4 h-4 ${unreadCount > 0 ? 'text-[var(--neon-cyan)]' : 'text-base-content/50'}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
          />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 flex items-center justify-center rounded-full bg-error text-[10px] font-bold text-white px-1">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 max-h-[420px] flex flex-col rounded-lg border border-[var(--dark-border)] bg-[var(--dark-surface)] shadow-[0_0_20px_rgba(0,0,0,0.5)] z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--dark-border)]">
            <span
              className="text-[10px] tracking-[0.15em] text-base-content/60 font-semibold"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              NOTIFICATIONS
            </span>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[10px] text-[var(--neon-cyan)] hover:text-[var(--neon-cyan)]/80 tracking-wider transition-colors"
              >
                MARK ALL READ
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="flex items-center justify-center py-10 text-xs text-base-content/30">
                No notifications
              </div>
            ) : (
              notifications.map((n) => {
                const cfg = typeConfig[n.type] || typeConfig.info;
                return (
                  <div
                    key={n.id}
                    onClick={() => !n.read && markAsRead(n.id)}
                    className={`group flex gap-3 px-4 py-3 border-b border-[var(--dark-border)]/50 cursor-pointer transition-all hover:bg-base-content/5 ${
                      !n.read ? 'bg-base-content/[0.03]' : ''
                    }`}
                  >
                    <div className="shrink-0 pt-0.5 text-sm">{cfg.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-xs font-semibold leading-tight ${!n.read ? 'text-base-content' : 'text-base-content/60'}`}>
                          {n.title}
                        </span>
                        {!n.read && (
                          <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--neon-cyan)] mt-1 shadow-[0_0_4px_var(--neon-cyan)]" />
                        )}
                      </div>
                      {n.message && (
                        <p className="text-[11px] text-base-content/40 leading-snug mt-0.5 line-clamp-2">{n.message}</p>
                      )}
                      <span className="text-[10px] text-base-content/30 mt-1 block">{n.time}</span>
                    </div>
                    <button
                      onClick={(e) => dismiss(n.id, e)}
                      className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-base-content/30 hover:text-base-content/60 text-xs mt-0.5"
                      aria-label="Dismiss"
                    >
                      ✕
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
