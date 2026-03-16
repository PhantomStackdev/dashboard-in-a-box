'use client';

import ChartWidgets from '@/components/ChartWidgets';

export default function AnalyticsPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold neon-text tracking-wider mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
          📊 ANALYTICS
        </h2>
        <p className="text-xs text-base-content/40 tracking-wider">Data insights and trends</p>
      </div>

      <ChartWidgets />

      {/* Placeholder for additional analytics content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="cyber-card p-6">
          <h3 className="text-[10px] neon-text tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
            TOP PERFORMERS
          </h3>
          <div className="space-y-3">
            {['Alpha Team', 'Beta Squad', 'Gamma Unit', 'Delta Force'].map((name, i) => (
              <div key={name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-base-content/40 font-mono w-5">{i + 1}.</span>
                  <span className="text-sm text-base-content/70 tracking-wide">{name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 bg-base-300 rounded-full w-24 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${95 - i * 15}%`,
                        backgroundColor: 'var(--neon-cyan)',
                        opacity: 0.7,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-base-content/50 w-8 text-right">{95 - i * 15}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cyber-card cyber-card-magenta p-6">
          <h3 className="text-[10px] neon-text-magenta tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
            RECENT TRENDS
          </h3>
          <div className="space-y-3">
            {[
              { label: 'User Growth', change: '+12.5%', positive: true },
              { label: 'Response Time', change: '-8.3%', positive: true },
              { label: 'Error Rate', change: '-2.1%', positive: true },
              { label: 'Page Views', change: '+24.7%', positive: true },
            ].map((trend) => (
              <div key={trend.label} className="flex items-center justify-between py-1">
                <span className="text-sm text-base-content/70 tracking-wide">{trend.label}</span>
                <span className={`text-xs font-bold tracking-wider ${trend.positive ? 'neon-text-green' : 'text-error'}`}>
                  {trend.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
