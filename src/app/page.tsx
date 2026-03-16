'use client';

import StatCards from '@/components/StatCards';
import ChartWidgets from '@/components/ChartWidgets';
import QuickActions from '@/components/QuickActions';
import ActivityFeed from '@/components/ActivityFeed';
import config from '../../dashboard.config';

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold neon-text tracking-wider mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
          {config.logo} {config.name}
        </h2>
        <p className="text-xs text-base-content/40 tracking-wider">{config.tagline}</p>
      </div>

      <StatCards />
      <ChartWidgets />
      <QuickActions />
      <ActivityFeed />
    </div>
  );
}
