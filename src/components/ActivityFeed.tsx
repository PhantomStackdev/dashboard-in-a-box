'use client';

import { useEffect, useState } from 'react';
import config from '../../dashboard.config';

interface Event {
  id: string;
  timestamp: string;
  type: 'success' | 'info' | 'warning' | 'error';
  source: string;
  message: string;
}

const typeConfig: Record<string, { color: string; icon: string }> = {
  success: { color: 'neon-text-green', icon: '✓' },
  info:    { color: 'neon-text', icon: '●' },
  warning: { color: 'neon-text-yellow', icon: '⚠' },
  error:   { color: 'text-error', icon: '✗' },
};

// Demo events when no endpoint is configured
const demoEvents: Event[] = [
  { id: '1', timestamp: new Date(Date.now() - 120000).toISOString(), type: 'success', source: 'deploy', message: 'Production deployment completed successfully' },
  { id: '2', timestamp: new Date(Date.now() - 300000).toISOString(), type: 'info', source: 'system', message: 'Automated backup started' },
  { id: '3', timestamp: new Date(Date.now() - 600000).toISOString(), type: 'warning', source: 'monitor', message: 'API response time exceeding 500ms threshold' },
  { id: '4', timestamp: new Date(Date.now() - 1800000).toISOString(), type: 'success', source: 'auth', message: 'New user registered: user@example.com' },
  { id: '5', timestamp: new Date(Date.now() - 3600000).toISOString(), type: 'info', source: 'cron', message: 'Scheduled task "cleanup-logs" completed' },
  { id: '6', timestamp: new Date(Date.now() - 7200000).toISOString(), type: 'error', source: 'api', message: 'Rate limit exceeded on /api/search endpoint' },
  { id: '7', timestamp: new Date(Date.now() - 10800000).toISOString(), type: 'info', source: 'system', message: 'SSL certificate renewed for *.example.com' },
  { id: '8', timestamp: new Date(Date.now() - 14400000).toISOString(), type: 'success', source: 'ci', message: 'Build #482 passed all tests (127/127)' },
];

export default function ActivityFeed() {
  const [events, setEvents] = useState<Event[]>(demoEvents);

  useEffect(() => {
    if (!config.activityFeed.endpoint) return;
    const load = () =>
      fetch(config.activityFeed.endpoint!)
        .then(r => r.json())
        .then(d => setEvents(d.events || []))
        .catch(() => {});
    load();
    const interval = setInterval(load, config.activityFeed.pollInterval || 15000);
    return () => clearInterval(interval);
  }, []);

  if (!config.layout.activityFeed) return null;

  return (
    <div className="cyber-card cyber-card-magenta p-5 mb-6">
      <h3 className="text-sm font-bold neon-text-magenta tracking-wider mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
        ▤ ACTIVITY FEED
      </h3>
      <div className="space-y-1 max-h-80 overflow-y-auto">
        {events.map((event) => {
          const cfg = typeConfig[event.type] || typeConfig.info;
          return (
            <div key={event.id} className="flex items-start gap-3 text-xs py-2 border-b border-base-300 last:border-0">
              <span className={`${cfg.color} text-sm mt-0.5`}>{cfg.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`font-bold ${cfg.color} tracking-wider text-[10px] uppercase`}>{event.source}</span>
                  <span className="text-base-content/40 text-[10px]">
                    {new Date(event.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}{' '}
                    {new Date(event.timestamp).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <span className="text-base-content/70">{event.message}</span>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <div className="text-base-content/40 text-center py-4">No events recorded</div>
        )}
      </div>
    </div>
  );
}
