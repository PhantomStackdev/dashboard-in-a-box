'use client';

import config from '../../../dashboard.config';

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold neon-text tracking-wider mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
          ⚙️ SETTINGS
        </h2>
        <p className="text-xs text-base-content/40 tracking-wider">Dashboard configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Current Config Display */}
        <div className="cyber-card p-6">
          <h3 className="text-[10px] neon-text tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
            DASHBOARD CONFIG
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-1 border-b border-[var(--dark-border)]">
              <span className="text-xs text-base-content/50 tracking-wider">Name</span>
              <span className="text-sm text-base-content/80">{config.name}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[var(--dark-border)]">
              <span className="text-xs text-base-content/50 tracking-wider">Version</span>
              <span className="text-sm text-base-content/80">{config.version}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[var(--dark-border)]">
              <span className="text-xs text-base-content/50 tracking-wider">Default Theme</span>
              <span className="text-sm text-base-content/80">{config.defaultTheme}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[var(--dark-border)]">
              <span className="text-xs text-base-content/50 tracking-wider">Nav Items</span>
              <span className="text-sm text-base-content/80">{config.nav.length}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[var(--dark-border)]">
              <span className="text-xs text-base-content/50 tracking-wider">Stat Cards</span>
              <span className="text-sm text-base-content/80">{config.statCards.length}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[var(--dark-border)]">
              <span className="text-xs text-base-content/50 tracking-wider">Charts</span>
              <span className="text-sm text-base-content/80">{config.charts.length}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[var(--dark-border)]">
              <span className="text-xs text-base-content/50 tracking-wider">Notifications</span>
              <span className={`text-sm ${config.notifications.enabled ? 'neon-text-green' : 'text-base-content/40'}`}>
                {config.notifications.enabled ? 'ENABLED' : 'DISABLED'}
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-xs text-base-content/50 tracking-wider">Activity Feed</span>
              <span className={`text-sm ${config.activityFeed.enabled ? 'neon-text-green' : 'text-base-content/40'}`}>
                {config.activityFeed.enabled ? 'ENABLED' : 'DISABLED'}
              </span>
            </div>
          </div>
        </div>

        {/* Available Themes */}
        <div className="cyber-card cyber-card-magenta p-6">
          <h3 className="text-[10px] neon-text-magenta tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
            AVAILABLE THEMES
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {config.themes.map((theme) => (
              <div key={theme.id} className="flex items-center gap-3 py-2 px-3 rounded-lg border border-[var(--dark-border)] hover:border-base-content/30 transition-colors">
                <span className="w-4 h-4 rounded-full shrink-0 border border-white/10" style={{ backgroundColor: theme.preview }} />
                <span className="text-xs text-base-content/70 tracking-wider font-semibold">{theme.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* How to Customize */}
        <div className="cyber-card cyber-card-yellow p-6 lg:col-span-2">
          <h3 className="text-[10px] neon-text-yellow tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
            HOW TO CUSTOMIZE
          </h3>
          <div className="text-sm text-base-content/60 space-y-2 leading-relaxed">
            <p>Edit <code className="text-[var(--neon-cyan)] text-xs px-1 py-0.5 bg-base-300 rounded">dashboard.config.ts</code> in the project root to customize:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Dashboard name, logo, and tagline</li>
              <li>Navigation items and external links</li>
              <li>Stat card values and labels</li>
              <li>Chart types and demo data</li>
              <li>Default theme and available themes</li>
              <li>Notification and activity feed endpoints</li>
              <li>Widget layout toggles</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
