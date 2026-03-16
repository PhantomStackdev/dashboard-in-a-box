'use client';

import config from '../../dashboard.config';

const accentMap = {
  cyan:    { text: 'neon-text',          card: '' },
  magenta: { text: 'neon-text-magenta',  card: 'cyber-card-magenta' },
  yellow:  { text: 'neon-text-yellow',   card: 'cyber-card-yellow' },
  green:   { text: 'neon-text-green',    card: 'cyber-card-green' },
  orange:  { text: 'neon-text-orange',   card: 'cyber-card-orange' },
};

export default function StatCards() {
  if (!config.layout.statCards || config.statCards.length === 0) return null;

  const cols = config.statCards.length <= 3 ? 'sm:grid-cols-3' :
               config.statCards.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' :
               'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className={`grid grid-cols-1 ${cols} gap-3 md:gap-5 mb-6`}>
      {config.statCards.map((card) => {
        const accent = accentMap[card.accent] || accentMap.cyan;
        return (
          <div key={card.id} className={`cyber-card ${accent.card} p-4 md:p-6`}>
            <div className="text-[10px] text-base-content/50 tracking-[0.2em] mb-2 md:mb-3" style={{ fontFamily: 'var(--font-orbitron)' }}>
              {card.label}
            </div>
            <div className={`text-3xl md:text-4xl font-bold ${accent.text} mb-1`} style={{ fontFamily: 'var(--font-orbitron)' }}>
              {card.value}
            </div>
            <div className="text-xs text-base-content/40 tracking-wider">{card.subtitle}</div>
          </div>
        );
      })}
    </div>
  );
}
