// Modular Widget Registry & Dashboard Presets for NOVA

const WIDGET_CATEGORIES = [
  "Personal",
  "Productivity",
  "Lifestyle",
  "Business",
  "Developer",
  "AI & Automation",
  "Finance"
];

const WIDGET_REGISTRY = {
  developer: {
    id: "developer",
    name: "Developer Stats",
    category: "Developer",
    description: "Track laptop usage, coding time and development activity.",
    iconBg: "rgba(168, 107, 255, 0.18)",
    iconColor: "#c18aff",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1",
    builtin: true
  },
  laptop_activity: {
    id: "laptop_activity",
    name: "Laptop Activity Tracker",
    category: "Developer",
    description: "Live Windows companion breakdown of active, coding and browser time.",
    iconBg: "rgba(74, 222, 128, 0.16)",
    iconColor: "#4ade80",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  github: {
    id: "github",
    name: "GitHub Activity",
    category: "Developer",
    description: "Monitor commits, open pull requests, issues and repo sync.",
    iconBg: "rgba(255, 255, 255, 0.12)",
    iconColor: "#ffffff",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.27a11 11 0 00-3.48 21.46c.55.09.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.29-1.21-1.63-1.21-1.63-.99-.68.08-.67.08-.67 1.09.08 1.67 1.12 1.67 1.12.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.4 0-1.19.42-2.17 1.12-2.93-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 1.12a10.4 10.4 0 015.5 0c2.08-1.41 3-1.12 3-1.12.6 1.5.22 2.61.11 2.89.7.76 1.12 1.74 1.12 2.93 0 4.2-2.55 5.13-4.98 5.4.39.34.74 1.01.74 2.04v3.02c0 .29.19.63.74.53A11 11 0 0012 1.27z"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1",
    builtin: true
  },
  localhost: {
    id: "localhost",
    name: "Localhost Monitor",
    category: "Developer",
    description: "Real-time availability checks for your local dev servers.",
    iconBg: "rgba(96, 165, 250, 0.16)",
    iconColor: "#60a5fa",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1",
    builtin: true
  },
  ai: {
    id: "ai",
    name: "AI Usage",
    category: "AI & Automation",
    description: "Track organization token usage across Claude and OpenAI APIs.",
    iconBg: "rgba(244, 114, 182, 0.16)",
    iconColor: "#f472b6",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2.5"/><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1",
    builtin: true
  },
  code_snippets: {
    id: "code_snippets",
    name: "Code Snippets",
    category: "Developer",
    description: "Save reusable shell commands and code snippets with 1-click copy.",
    iconBg: "rgba(56, 189, 248, 0.16)",
    iconColor: "#38bdf8",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  analytics: {
    id: "analytics",
    name: "Website Analytics",
    category: "Business",
    description: "Monitor live GA4 or Plausible visitors, views and revenue.",
    iconBg: "rgba(168, 107, 255, 0.18)",
    iconColor: "#c084fc",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><rect x="7" y="10" width="3" height="7" rx="1"/><rect x="12" y="6" width="3" height="11" rx="1"/><rect x="17" y="13" width="3" height="4" rx="1"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1",
    builtin: true
  },
  bookmarks: {
    id: "bookmarks",
    name: "Bookmarks",
    category: "Productivity",
    description: "Quick-access grid of your favorite tools and websites.",
    iconBg: "rgba(251, 146, 60, 0.16)",
    iconColor: "#fb923c",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1",
    builtin: true
  },
  quick_notes: {
    id: "quick_notes",
    name: "Quick Notes",
    category: "Productivity",
    description: "Capture ideas, tasks and important notes instantly.",
    iconBg: "rgba(250, 204, 21, 0.16)",
    iconColor: "#facc15",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  todo_list: {
    id: "todo_list",
    name: "To-do List",
    category: "Productivity",
    description: "Manage your daily tasks with priorities and completion state.",
    iconBg: "rgba(52, 211, 153, 0.16)",
    iconColor: "#34d399",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 12l2 2 4-4"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  calendar: {
    id: "calendar",
    name: "Calendar",
    category: "Productivity",
    description: "View your monthly schedule, today's date and upcoming events.",
    iconBg: "rgba(96, 165, 250, 0.16)",
    iconColor: "#60a5fa",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  focus_timer: {
    id: "focus_timer",
    name: "Focus Timer",
    category: "Productivity",
    description: "Pomodoro timer to stay focused and productive.",
    iconBg: "rgba(248, 113, 113, 0.16)",
    iconColor: "#f87171",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  countdown: {
    id: "countdown",
    name: "Countdown",
    category: "Personal",
    description: "Count down days and hours to exams, launches or trips.",
    iconBg: "rgba(192, 132, 252, 0.16)",
    iconColor: "#c084fc",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  habit_tracker: {
    id: "habit_tracker",
    name: "Habit Tracker",
    category: "Lifestyle",
    description: "Build good habits and track your daily streaks.",
    iconBg: "rgba(74, 222, 128, 0.16)",
    iconColor: "#4ade80",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  study_progress: {
    id: "study_progress",
    name: "Study Progress",
    category: "Productivity",
    description: "Track courses, chapters and study completion.",
    iconBg: "rgba(129, 140, 248, 0.16)",
    iconColor: "#818cf8",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  revenue_tracker: {
    id: "revenue_tracker",
    name: "Revenue Tracker",
    category: "Finance",
    description: "Log monthly revenue, MRR targets and income entries.",
    iconBg: "rgba(52, 211, 153, 0.16)",
    iconColor: "#34d399",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  client_tracker: {
    id: "client_tracker",
    name: "Client Tracker",
    category: "Business",
    description: "Keep track of active clients, status and follow-ups.",
    iconBg: "rgba(56, 189, 248, 0.16)",
    iconColor: "#38bdf8",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  project_manager: {
    id: "project_manager",
    name: "Project Manager",
    category: "Business",
    description: "Track active projects, milestones and delivery progress.",
    iconBg: "rgba(167, 139, 250, 0.16)",
    iconColor: "#a78bfa",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  invoice_manager: {
    id: "invoice_manager",
    name: "Invoice Manager",
    category: "Finance",
    description: "Track sent invoices, paid totals and pending payments.",
    iconBg: "rgba(251, 191, 36, 0.16)",
    iconColor: "#fbbf24",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="13" x2="14" y2="13"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  weather: {
    id: "weather",
    name: "Weather",
    category: "Lifestyle",
    description: "Live weather, temperature and forecast for your location.",
    iconBg: "rgba(250, 204, 21, 0.16)",
    iconColor: "#fde047",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  music_player: {
    id: "music_player",
    name: "Music Player",
    category: "Lifestyle",
    description: "Ambient focus sounds and quick music service controls.",
    iconBg: "rgba(168, 85, 247, 0.16)",
    iconColor: "#c084fc",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  },
  daily_journal: {
    id: "daily_journal",
    name: "Daily Journal",
    category: "Personal",
    description: "Write daily reflections and gratitude notes privately.",
    iconBg: "rgba(244, 114, 182, 0.16)",
    iconColor: "#f472b6",
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    sizes: ["1x1", "2x1"],
    defaultSize: "1x1"
  }
};

const DASHBOARD_PRESETS = [
  {
    id: "student",
    name: "Student",
    description: "Study, plan, focus and track your academic progress.",
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    widgets: ["quick_notes", "todo_list", "calendar", "focus_timer", "countdown", "habit_tracker", "study_progress"]
  },
  {
    id: "developer",
    name: "Developer",
    description: "Code, build, track activity and manage your dev workflow.",
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    widgets: ["developer", "laptop_activity", "github", "localhost", "ai", "code_snippets", "quick_notes", "focus_timer"]
  },
  {
    id: "business",
    name: "Business Owner",
    description: "Track revenue, clients, projects and grow your business.",
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    widgets: ["revenue_tracker", "client_tracker", "project_manager", "analytics", "calendar", "todo_list", "quick_notes"]
  },
  {
    id: "freelancer",
    name: "Freelancer",
    description: "Manage clients, projects, invoices and your daily work.",
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    widgets: ["client_tracker", "project_manager", "invoice_manager", "todo_list", "calendar", "focus_timer", "quick_notes"]
  },
  {
    id: "personal",
    name: "Personal User",
    description: "Stay organized, build habits and manage your daily life.",
    iconSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    widgets: ["weather", "quick_notes", "habit_tracker", "calendar", "music_player", "countdown", "daily_journal"]
  }
];
