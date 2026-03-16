# Changelog

All notable changes to Dashboard-in-a-Box will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-03-16

### 🎉 Initial Release

The first public release of Dashboard-in-a-Box — a fully configurable dashboard template derived from a production system.

### Added

- **Single-file configuration** — `dashboard.config.ts` controls the entire dashboard (name, branding, navigation, widgets, theme, and external links)
- **Dashboard layout** — Responsive sidebar + content area with mobile bottom navigation
- **Stat cards** — Configurable metric cards with 5 accent colors and optional API endpoint support
- **Chart widgets** — Bar, line, pie, area, and donut chart types with demo data or live data endpoints
- **Notification bell** — Polling-based notification feed with unread count badge
- **Activity feed** — Real-time event stream with configurable polling interval
- **Quick actions** — Customizable action button grid on the dashboard home
- **Theme system** — 10 built-in DaisyUI themes with user switching and localStorage persistence
- **Theme switcher** — Dropdown in the top bar for instant theme changes
- **Navigation** — Configurable sidebar nav with active state detection and external service links
- **Pages** — Dashboard home, Analytics, Reports, and Settings
- **Sub-tabs** — Reusable tab navigation component for page sections
- **Responsive design** — Desktop sidebar collapses to mobile bottom navigation
- **Cyberpunk fonts** — Orbitron and Rajdhani loaded via `next/font/google`
- **TypeScript** — Fully typed configuration with exported interfaces
- **Next.js 16** — App Router with React 19
- **Tailwind CSS 4** — Utility-first styling with DaisyUI 5 components

[1.0.0]: https://github.com/your-org/dashboard-in-a-box/releases/tag/v1.0.0
