'use client';

import config from '../../dashboard.config';

const accentColors = {
  cyan:    'var(--neon-cyan)',
  magenta: 'var(--neon-magenta)',
  yellow:  'var(--neon-yellow)',
  green:   'var(--neon-green)',
  orange:  'var(--neon-orange)',
};

const accentTextMap = {
  cyan:    'neon-text',
  magenta: 'neon-text-magenta',
  yellow:  'neon-text-yellow',
  green:   'neon-text-green',
  orange:  'neon-text-yellow',
};

const accentCardMap = {
  cyan:    '',
  magenta: 'cyber-card-magenta',
  yellow:  'cyber-card-yellow',
  green:   'cyber-card-green',
  orange:  'cyber-card-orange',
};

function BarChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="flex items-end gap-2 h-40">
      {data.map((d) => (
        <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full rounded-t relative overflow-hidden" style={{ height: `${(d.value / max) * 100}%`, minHeight: '4px' }}>
            <div className="absolute inset-0 rounded-t" style={{ backgroundColor: color, opacity: 0.7 }} />
          </div>
          <span className="text-[9px] text-base-content/40 tracking-wider">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const colors = [color, 'var(--neon-magenta)', 'var(--neon-yellow)', 'var(--neon-green)', 'var(--neon-orange)'];

  return (
    <div className="flex items-center gap-6">
      {/* Simple ring placeholder */}
      <div className="relative w-28 h-28 shrink-0">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--dark-border)" strokeWidth="3" />
          {(() => {
            let offset = 0;
            return data.map((d, i) => {
              const pct = (d.value / total) * 100;
              const el = (
                <circle
                  key={d.label}
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke={colors[i % colors.length]}
                  strokeWidth="3"
                  strokeDasharray={`${pct} ${100 - pct}`}
                  strokeDashoffset={-offset}
                  style={{ opacity: 0.8 }}
                />
              );
              offset += pct;
              return el;
            });
          })()}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-base-content/70" style={{ fontFamily: 'var(--font-orbitron)' }}>{total}</span>
        </div>
      </div>
      {/* Legend */}
      <div className="space-y-2">
        {data.map((d, i) => (
          <div key={d.label} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: colors[i % colors.length] }} />
            <span className="text-xs text-base-content/60 tracking-wider">{d.label}</span>
            <span className="text-xs text-base-content/40 ml-auto">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AreaChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const max = Math.max(...data.map(d => d.value), 1);
  const w = 300;
  const h = 120;
  const padX = 0;
  const padY = 10;
  const points = data.map((d, i) => ({
    x: padX + (i / (data.length - 1)) * (w - 2 * padX),
    y: padY + (1 - d.value / max) * (h - 2 * padY),
  }));
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const area = `${line} L${points[points.length - 1].x},${h} L${points[0].x},${h} Z`;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-32">
        <defs>
          <linearGradient id={`grad-${color.replace(/[^a-z]/g, '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#grad-${color.replace(/[^a-z]/g, '')})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2" opacity="0.8" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} opacity="0.9" />
        ))}
      </svg>
      <div className="flex justify-between mt-1">
        {data.map((d) => (
          <span key={d.label} className="text-[9px] text-base-content/40 tracking-wider">{d.label}</span>
        ))}
      </div>
    </div>
  );
}

export default function ChartWidgets() {
  if (!config.layout.charts || config.charts.length === 0) return null;

  return (
    <div className={`grid grid-cols-1 ${config.charts.length > 1 ? 'lg:grid-cols-2' : ''} gap-3 md:gap-5 mb-6`}>
      {config.charts.map((chart) => {
        const color = accentColors[chart.accent] || accentColors.cyan;
        const textClass = accentTextMap[chart.accent] || accentTextMap.cyan;
        const cardClass = accentCardMap[chart.accent] || '';
        const data = chart.demoData || [];

        return (
          <div key={chart.id} className={`cyber-card ${cardClass} p-5`}>
            <h3 className={`text-[10px] ${textClass} tracking-[0.2em] mb-4`} style={{ fontFamily: 'var(--font-orbitron)' }}>
              {chart.title}
            </h3>
            {data.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-base-content/30 text-xs tracking-wider">
                NO DATA — CONFIGURE ENDPOINT
              </div>
            ) : chart.type === 'donut' || chart.type === 'pie' ? (
              <DonutChart data={data} color={color} />
            ) : chart.type === 'area' || chart.type === 'line' ? (
              <AreaChart data={data} color={color} />
            ) : (
              <BarChart data={data} color={color} />
            )}
          </div>
        );
      })}
    </div>
  );
}
