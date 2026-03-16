# Dashboard-in-a-Box 📦

A configurable, cyberpunk-themed dashboard template built with **Next.js 16**, **Tailwind CSS 4**, and **DaisyUI 5**.

Derived from [Mission Control](https://github.com/PhantomStackdev/mission-control), stripped of application-specific logic and rebuilt as a generic, drop-in dashboard.

![Cyberpunk Default Theme](https://img.shields.io/badge/theme-cyberpunk-ff00ff?style=flat-square)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square)

## Features

- 🎛️ **Single config file** — `dashboard.config.ts` controls everything
- 🎨 **10 DaisyUI themes** — cyberpunk (default), dark, night, synthwave, dracula, luxury, business, forest, black, dim
- 📱 **Responsive layout** — desktop sidebar + mobile bottom tab bar
- 📊 **Stat cards** — configurable metrics with neon accent colors
- 📈 **Chart widgets** — bar, area/line, donut/pie with SVG rendering (no chart library needed)
- 🔔 **Notification bell** — with demo data, wire to your own API
- 📋 **Activity feed** — real-time event stream with configurable endpoint
- ⚡ **Quick actions** — placeholder action buttons
- 🌙 **Theme switcher** — persisted to localStorage

## Quick Start

```bash
# Clone / copy the project
cd dashboard-in-a-box

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Everything is controlled by `dashboard.config.ts` in the project root:

```typescript
const config: DashboardConfig = {
  name: 'MY DASHBOARD',
  tagline: 'CONTROL CENTER',
  version: 'v1.0',
  logo: '◈',
  defaultTheme: 'cyberpunk',

  nav: [
    { href: '/', label: 'Dashboard', icon: '◈' },
    { href: '/analytics', label: 'Analytics', icon: '📊' },
    // ... add your pages
  ],

  statCards: [
    { id: 'users', label: 'ACTIVE USERS', value: '1,284', subtitle: 'Currently online', accent: 'cyan' },
    // ... add your metrics
  ],

  charts: [
    { id: 'traffic', title: 'TRAFFIC', type: 'area', accent: 'cyan', demoData: [...] },
    // ... add your charts
  ],

  // Wire to live APIs:
  notifications: { enabled: true, endpoint: '/api/notifications', pollInterval: 30000 },
  activityFeed:  { enabled: true, endpoint: '/api/events', pollInterval: 15000 },
};
```

### Config Options

| Key | Description |
|-----|-------------|
| `name` | Dashboard title (sidebar + browser tab) |
| `tagline` | Subtitle shown under the name |
| `version` | Version badge in sidebar |
| `logo` | Emoji or text logo |
| `defaultTheme` | DaisyUI theme ID |
| `themes` | Available themes for the switcher |
| `nav` | Sidebar navigation items (first 5 shown on mobile) |
| `externalLinks` | External service links in sidebar footer |
| `statCards` | Metric cards on dashboard home |
| `charts` | Chart widgets (bar, area, donut) |
| `notifications` | Notification bell config with optional API endpoint |
| `activityFeed` | Event feed config with optional API endpoint |
| `layout` | Toggle widget sections on/off |

### Accent Colors

Stat cards and charts support: `cyan`, `magenta`, `yellow`, `green`, `orange`

### Chart Types

- `bar` — vertical bar chart
- `area` / `line` — area chart with gradient fill
- `donut` / `pie` — ring chart with legend

## Project Structure

```
dashboard-in-a-box/
├── dashboard.config.ts      # ← THE config file
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout (reads config)
│   │   ├── page.tsx         # Dashboard home
│   │   ├── analytics/       # Analytics page
│   │   ├── reports/         # Reports page
│   │   ├── settings/        # Settings / config viewer
│   │   └── globals.css      # Tailwind + neon theme styles
│   └── components/
│       ├── DashboardLayout   # Main layout wrapper
│       ├── Sidebar           # Desktop sidebar (config-driven)
│       ├── StatCards          # Metric cards
│       ├── ChartWidgets       # SVG chart placeholders
│       ├── ActivityFeed       # Event stream
│       ├── QuickActions       # Action buttons
│       ├── NotificationBell   # Notification dropdown
│       ├── ThemeSwitcher      # Theme selector
│       └── SubTabs            # Tab component
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

## Connecting Live Data

Replace demo data with real API endpoints:

1. **Stat cards**: Set `endpoint` and `jsonPath` on each card
2. **Charts**: Set `endpoint` on each chart (expects `{ data: [{label, value}] }`)
3. **Notifications**: Set `notifications.endpoint` (expects `{ data: Notification[], unread_count: number }`)
4. **Activity feed**: Set `activityFeed.endpoint` (expects `{ events: Event[] }`)

## Tech Stack

- [Next.js 16](https://nextjs.org/) — App Router
- [Tailwind CSS 4](https://tailwindcss.com/)
- [DaisyUI 5](https://daisyui.com/) — Component library + themes
- [TypeScript](https://www.typescriptlang.org/) — Strict mode
- Zero chart libraries — pure SVG rendering

## License

MIT
