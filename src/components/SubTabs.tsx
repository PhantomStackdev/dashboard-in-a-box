'use client';

interface Tab {
  id: string;
  label: string;
}

interface SubTabsProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
}

export default function SubTabs({ tabs, active, onChange }: SubTabsProps) {
  return (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-4 py-2.5 md:py-1.5 rounded-full text-xs font-bold tracking-widest transition-all duration-200 whitespace-nowrap min-h-[44px] md:min-h-0
              ${isActive
                ? 'border border-[var(--neon-cyan)] text-[var(--neon-cyan)] shadow-[0_0_12px_var(--neon-cyan),inset_0_0_8px_rgba(0,255,245,0.1)] bg-[rgba(0,255,245,0.08)]'
                : 'border border-[var(--dark-border)] text-base-content/50 hover:text-base-content/70 hover:border-base-content/50 bg-transparent'
              }`}
            style={{ fontFamily: 'var(--font-orbitron), sans-serif' }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
