'use client';

import config from '../../dashboard.config';

/**
 * Quick actions bar — placeholder buttons that can be wired to API endpoints.
 * Customize by adding quickActions to dashboard.config.ts.
 */

const defaultActions = [
  { key: 'refresh', icon: '🔄', label: 'Refresh Data' },
  { key: 'export', icon: '📤', label: 'Export CSV' },
  { key: 'report', icon: '📊', label: 'Generate Report' },
  { key: 'settings', icon: '⚙️', label: 'Settings' },
];

export default function QuickActions() {
  if (!config.layout.quickActions) return null;

  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold neon-text tracking-wider mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
        ◈ QUICK ACTIONS
      </h3>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
        {defaultActions.map((action) => (
          <button
            key={action.key}
            onClick={() => {
              // Wire up your action handlers here
              console.log(`Action: ${action.key}`);
            }}
            className="cyber-card px-4 py-3 min-h-[48px] flex items-center gap-2 transition-all w-full sm:w-auto
              hover:border-[var(--neon-cyan)] hover:shadow-[0_0_12px_var(--neon-cyan)] cursor-pointer active:scale-95"
          >
            <span className="text-lg">{action.icon}</span>
            <span className="text-xs font-bold tracking-wider whitespace-nowrap">
              {action.label.toUpperCase()}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
