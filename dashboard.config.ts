/**
 * Dashboard-in-a-Box Configuration
 *
 * This single file controls the entire dashboard: name, branding,
 * navigation, widgets, theme, and external links.
 */

export interface NavItem {
  href: string;
  label: string;
  icon: string;
  /** Pattern to match for active state. Defaults to href. */
  match?: string;
}

export interface ExternalLink {
  href: string;
  label: string;
  icon: string;
}

export interface StatCardConfig {
  id: string;
  label: string;
  value: string;
  subtitle: string;
  accent: 'cyan' | 'magenta' | 'yellow' | 'green' | 'orange';
  /** Optional: fetch value from this endpoint. Response JSON path via `jsonPath`. */
  endpoint?: string;
  jsonPath?: string;
}

export interface ChartWidgetConfig {
  id: string;
  title: string;
  type: 'bar' | 'line' | 'pie' | 'area' | 'donut';
  accent: 'cyan' | 'magenta' | 'yellow' | 'green' | 'orange';
  /** Optional: data endpoint */
  endpoint?: string;
  /** Placeholder data for demo */
  demoData?: { label: string; value: number }[];
}

export interface NotificationFeedConfig {
  enabled: boolean;
  /** Endpoint that returns { data: Notification[], unread_count: number } */
  endpoint?: string;
  /** Poll interval in milliseconds */
  pollInterval?: number;
}

export interface ActivityFeedConfig {
  enabled: boolean;
  /** Endpoint that returns { events: Event[] } */
  endpoint?: string;
  pollInterval?: number;
}

export interface WidgetLayoutConfig {
  /** Show stat cards row */
  statCards: boolean;
  /** Show chart widgets row */
  charts: boolean;
  /** Show activity feed */
  activityFeed: boolean;
  /** Show quick actions row */
  quickActions: boolean;
}

export interface DashboardConfig {
  /** Dashboard name shown in sidebar header and browser tab */
  name: string;
  /** Short tagline under the name */
  tagline: string;
  /** Version string */
  version: string;
  /** Logo emoji or text displayed in the sidebar */
  logo: string;

  /** DaisyUI theme ID — must be listed in `themes` */
  defaultTheme: string;
  /** Available DaisyUI themes */
  themes: { id: string; name: string; preview: string }[];
  /** localStorage key for persisting theme */
  themeStorageKey: string;

  /** Sidebar navigation items */
  nav: NavItem[];
  /** External service links in sidebar footer */
  externalLinks: ExternalLink[];

  /** Stat cards on the dashboard home */
  statCards: StatCardConfig[];
  /** Chart widget placeholders */
  charts: ChartWidgetConfig[];

  /** Notification bell configuration */
  notifications: NotificationFeedConfig;
  /** Activity feed configuration */
  activityFeed: ActivityFeedConfig;

  /** Toggle widget sections on/off */
  layout: WidgetLayoutConfig;

  /** Status footer text */
  statusText: string;
  statusSubtext: string;
}

// ─── Default Configuration ──────────────────────────────────────────

const config: DashboardConfig = {
  name: 'NEXUS',
  tagline: 'OPERATIONS COMMAND CENTER',
  version: 'v2.4.1',
  logo: '◈',

  defaultTheme: 'cyberpunk',
  themes: [
    { id: 'cyberpunk', name: 'Cyberpunk', preview: '#ff00ff' },
    { id: 'dark', name: 'Dark', preview: '#2a303c' },
    { id: 'night', name: 'Night', preview: '#0f1729' },
    { id: 'synthwave', name: 'Synthwave', preview: '#e779c1' },
    { id: 'dracula', name: 'Dracula', preview: '#bd93f9' },
    { id: 'luxury', name: 'Luxury', preview: '#dca54c' },
    { id: 'business', name: 'Business', preview: '#1c4e80' },
    { id: 'forest', name: 'Forest', preview: '#1eb854' },
    { id: 'black', name: 'Black', preview: '#000000' },
    { id: 'dim', name: 'Dim', preview: '#373d49' },
  ],
  themeStorageKey: 'dash-theme',

  nav: [
    { href: '/', label: 'Dashboard', icon: '◈' },
    { href: '/analytics', label: 'Analytics', icon: '📊' },
    { href: '/reports', label: 'Reports', icon: '📋' },
    { href: '/settings', label: 'Settings', icon: '⚙️' },
  ],

  externalLinks: [
    { href: 'https://github.com/PhantomStackdev/dashboard-in-a-box', label: 'GitHub', icon: '🐙' },
    { href: 'https://github.com/PhantomStackdev/dashboard-in-a-box#readme', label: 'Docs', icon: '📖' },
  ],

  statCards: [
    {
      id: 'users',
      label: 'ACTIVE USERS',
      value: '12,847',
      subtitle: '+18% from last week',
      accent: 'cyan',
    },
    {
      id: 'revenue',
      label: 'REVENUE',
      value: '$284.5K',
      subtitle: '↑ $32K vs last month',
      accent: 'magenta',
    },
    {
      id: 'uptime',
      label: 'UPTIME',
      value: '99.97%',
      subtitle: 'Last 90 days',
      accent: 'green',
    },
    {
      id: 'deploys',
      label: 'DEPLOYMENTS',
      value: '147',
      subtitle: 'This sprint · 0 failures',
      accent: 'yellow',
    },
    {
      id: 'latency',
      label: 'AVG LATENCY',
      value: '42ms',
      subtitle: 'P95: 128ms',
      accent: 'orange',
    },
  ],

  charts: [
    {
      id: 'traffic',
      title: 'TRAFFIC OVERVIEW',
      type: 'area',
      accent: 'cyan',
      demoData: [
        { label: 'Mon', value: 4200 },
        { label: 'Tue', value: 3800 },
        { label: 'Wed', value: 5100 },
        { label: 'Thu', value: 4700 },
        { label: 'Fri', value: 6200 },
        { label: 'Sat', value: 3400 },
        { label: 'Sun', value: 2900 },
      ],
    },
    {
      id: 'categories',
      title: 'RESOURCE ALLOCATION',
      type: 'donut',
      accent: 'magenta',
      demoData: [
        { label: 'Compute', value: 38 },
        { label: 'Storage', value: 24 },
        { label: 'Network', value: 20 },
        { label: 'Database', value: 18 },
      ],
    },
  ],

  notifications: {
    enabled: true,
    pollInterval: 30000,
  },

  activityFeed: {
    enabled: true,
    pollInterval: 15000,
  },

  layout: {
    statCards: true,
    charts: true,
    activityFeed: true,
    quickActions: true,
  },

  statusText: 'ALL SYSTEMS OPERATIONAL',
  statusSubtext: 'CLUSTER: US-EAST-1 · 6 NODES',
};

export default config;
