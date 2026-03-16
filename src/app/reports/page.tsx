'use client';

import SubTabs from '@/components/SubTabs';
import { useState } from 'react';

const demoReports = [
  { id: '1', title: 'Monthly Performance Report', date: 'Mar 2026', status: 'complete' },
  { id: '2', title: 'Q1 Financial Summary', date: 'Mar 2026', status: 'complete' },
  { id: '3', title: 'User Engagement Analysis', date: 'Feb 2026', status: 'complete' },
  { id: '4', title: 'Infrastructure Audit', date: 'Feb 2026', status: 'in-progress' },
  { id: '5', title: 'Security Compliance Check', date: 'Jan 2026', status: 'complete' },
];

export default function ReportsPage() {
  const [tab, setTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Reports' },
    { id: 'complete', label: 'Complete' },
    { id: 'pending', label: 'In Progress' },
  ];

  const filtered = tab === 'all' ? demoReports :
    tab === 'complete' ? demoReports.filter(r => r.status === 'complete') :
    demoReports.filter(r => r.status === 'in-progress');

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold neon-text tracking-wider mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
          📋 REPORTS
        </h2>
        <p className="text-xs text-base-content/40 tracking-wider">Generated reports and documents</p>
      </div>

      <SubTabs tabs={tabs} active={tab} onChange={setTab} />

      <div className="space-y-3">
        {filtered.map((report) => (
          <div key={report.id} className="cyber-card p-4 flex items-center justify-between hover:border-[var(--neon-cyan)]/30 transition-all cursor-pointer">
            <div>
              <h4 className="text-sm text-base-content/80 font-semibold tracking-wide">{report.title}</h4>
              <span className="text-[10px] text-base-content/40 tracking-widest">{report.date}</span>
            </div>
            <span className={`text-[10px] tracking-widest font-bold ${
              report.status === 'complete' ? 'neon-text-green' : 'neon-text-yellow'
            }`}>
              {report.status === 'complete' ? '✓ COMPLETE' : '◌ IN PROGRESS'}
            </span>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="cyber-card p-8 text-center text-base-content/40 text-sm tracking-wider">
            NO REPORTS FOUND
          </div>
        )}
      </div>
    </div>
  );
}
