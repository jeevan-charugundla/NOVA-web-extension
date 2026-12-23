const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Recognizable crisp brand SVG icons
const BRAND_ICONS = {
  gmail: `<svg width="22" height="22" viewBox="0 0 24 24"><path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>`,
  drive: `<svg width="22" height="22" viewBox="0 0 24 24"><path fill="#0066DA" d="M4.433 22l-3.1-5.367L8.533 4h6.2L7.533 16.633z"/><path fill="#00AC47" d="M15.467 4L22.667 16.633 19.567 22H7.533l3.1-5.367h8.934z"/><path fill="#FFBA00" d="M8.533 4h6.934l7.2 12.633H15.467z"/></svg>`,
  notion: `<svg width="22" height="22" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#fff"/><path fill="#111" d="M7 7h2.4l4.8 7.1V7H16.8v10h-2.3l-4.9-7.2V17H7V7z"/></svg>`,
  figma: `<svg width="22" height="22" viewBox="0 0 24 24"><path fill="#F24E1E" d="M8.5 2a3.5 3.5 0 0 0 0 7H12V2H8.5z"/><path fill="#FF7262" d="M12 2v7h3.5a3.5 3.5 0 0 0 0-7H12z"/><path fill="#A259FF" d="M8.5 9a3.5 3.5 0 0 0 0 7H12V9H8.5z"/><path fill="#1ABCFE" d="M15.5 9a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/><path fill="#0ACF83" d="M8.5 16a3.5 3.5 0 1 0 3.5 3.5V16H8.5z"/></svg>`,
  youtube: `<svg width="22" height="22" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000"/><polygon points="10,9 16,12 10,15" fill="#fff"/></svg>`,
  github: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 1.27a11 11 0 00-3.48 21.46c.55.09.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.29-1.21-1.63-1.21-1.63-.99-.68.08-.67.08-.67 1.09.08 1.67 1.12 1.67 1.12.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.4 0-1.19.42-2.17 1.12-2.93-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 1.12a10.4 10.4 0 015.5 0c2.08-1.41 3-1.12 3-1.12.6 1.5.22 2.61.11 2.89.7.76 1.12 1.74 1.12 2.93 0 4.2-2.55 5.13-4.98 5.4.39.34.74 1.01.74 2.04v3.02c0 .29.19.63.74.53A11 11 0 0012 1.27z"/></svg>`,
  vercel: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 3L22 20H2L12 3z"/></svg>`,
  chatgpt: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#19c37d" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4.5 4.5 0 0 0-3.89 2.25A4.5 4.5 0 0 0 4.5 11.5a4.5 4.5 0 0 0 1.61 6.14A4.5 4.5 0 0 0 12 22a4.5 4.5 0 0 0 3.89-2.25 4.5 4.5 0 0 0 3.61-7.25 4.5 4.5 0 0 0-1.61-6.14A4.5 4.5 0 0 0 12 2z"/><circle cx="12" cy="12" r="2.2"/></svg>`,
  vscode: `<svg width="22" height="22" viewBox="0 0 24 24"><path fill="#007ACC" d="M17.5 2L7.7 10.9 3.6 7.8 2 8.7v6.6l1.6.9 4.1-3.1L17.5 22l4.5-2.2V4.2L17.5 2zm0 4.7v10.6L11 12l6.5-5.3z"/></svg>`,
  terminal: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 8 10 12 5 16"/><line x1="12" y1="16" x2="18" y2="16"/></svg>`,
  spotify: `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1DB954"/><path d="M7.5 9.5c3-.9 6.5-.7 9.2.7M8.2 12.5c2.4-.7 5.2-.5 7.4.6M8.8 15.3c1.9-.5 4-.4 5.7.5" stroke="#111" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`,
  discord: `<svg width="22" height="22" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="18" rx="5" fill="#5865F2"/><path fill="#fff" d="M15.8 8.3a11 11 0 0 0-2.4-.7l-.3.6a10 10 0 0 0-2.2 0l-.3-.6a11 11 0 0 0-2.4.7C6.8 10.4 6.4 12.5 6.6 14.5a11 11 0 0 0 3 1.5l.6-.9a7 7 0 0 1-1-.5l.2-.2a7.5 7.5 0 0 0 5.2 0l.2.2a7 7 0 0 1-1 .5l.6.9a11 11 0 0 0 3-1.5c.3-2.3-.3-4.4-1.6-6.2zM10.1 13.4c-.6 0-1-.5-1-1.1s.4-1.1 1-1.1 1 .5 1 1.1-.4 1.1-1 1.1zm3.8 0c-.6 0-1-.5-1-1.1s.4-1.1 1-1.1 1 .5 1 1.1-.4 1.1-1 1.1z"/></svg>`
};

const DEFAULT_ORDER = ["developer", "ai", "localhost", "github", "analytics", "bookmarks"];

const DEFAULT_BOOKMARKS = [
  { name: "Gmail", url: "https://mail.google.com/", iconKey: "gmail" },
  { name: "Drive", url: "https://drive.google.com/", iconKey: "drive" },
  { name: "Notion", url: "https://www.notion.so/", iconKey: "notion" },
  { name: "Figma", url: "https://www.figma.com/", iconKey: "figma" },
  { name: "YouTube", url: "https://www.youtube.com/", iconKey: "youtube" },
  { name: "GitHub", url: "https://github.com/", iconKey: "github" },
  { name: "Vercel", url: "https://vercel.com/", iconKey: "vercel" },
  { name: "ChatGPT", url: "https://chatgpt.com/", iconKey: "chatgpt" }
];

const DEFAULT_DOCK = [
  { name: "VS Code", url: "https://vscode.dev/", iconKey: "vscode" },
  { name: "Terminal", url: "http://localhost:7681/", iconKey: "terminal" },
  { name: "Spotify", url: "https://open.spotify.com/", iconKey: "spotify" },
  { name: "Notion", url: "https://www.notion.so/", iconKey: "notion" },
  { name: "Figma", url: "https://www.figma.com/", iconKey: "figma" },
  { name: "Discord", url: "https://discord.com/app", iconKey: "discord" },
  { name: "GitHub", url: "https://github.com/", iconKey: "github" }
];

const WALLPAPERS = [
  {
    id: "anime-moon",
    label: "Crimson Moon (Default)",
    img: "assets/wallpaper-default.jpg",
    bg: "radial-gradient(ellipse at 82% 38%, rgba(130, 24, 42, 0.35), transparent 42%), linear-gradient(120deg, #07080e 0%, #100f1a 55%, #180b14 100%)"
  },
  {
    id: "midnight-blue",
    label: "Midnight Ocean",
    img: null,
    bg: "radial-gradient(ellipse at 80% 28%, rgba(24, 59, 90, 0.55), transparent 42%), linear-gradient(120deg, #070b14 0%, #0f1b2b 58%, #0c0e18 100%)"
  },
  {
    id: "violet-nebula",
    label: "Violet Nebula",
    img: null,
    bg: "radial-gradient(ellipse at 80% 25%, rgba(83, 48, 109, 0.55), transparent 42%), linear-gradient(120deg, #0a0812 0%, #190f26 58%, #0e0c16 100%)"
  },
  {
    id: "ember-dusk",
    label: "Ember Dusk",
    img: null,
    bg: "radial-gradient(ellipse at 78% 35%, rgba(122, 60, 31, 0.48), transparent 42%), linear-gradient(120deg, #0d0a0a 0%, #221410 58%, #0f0d12 100%)"
  }
];

const defaults = {
  name: "Jeevan",
  tagline: "Build · Ship · Repeat",
  wallpaper: "anime-moon",
  customWallpaper: "",
  hidden: [],
  order: [...DEFAULT_ORDER],
  locals: ["http://localhost:3000", "http://localhost:5173", "http://localhost:8000"],
  bookmarks: structuredClone(DEFAULT_BOOKMARKS),
  dock: structuredClone(DEFAULT_DOCK),
  github: {
    username: "",
    token: "",
    period: "7d",
    selectedRepos: [],
    cached: null,
    lastSync: 0
  },
  aiUsage: {
    period: "month",
    claudeKey: "",
    claudeBudget: 1000000,
    openaiKey: "",
    openaiBudget: 1000000,
    cached: null,
    lastSync: 0
  },
  analytics: {
    provider: "ga4",
    period: "7d",
    propertyId: "",
    token: "",
    plausibleSite: "",
    plausibleKey: "",
    cached: null,
    lastSync: 0
  },
  coding: {
    wakatimeKey: "",
    cached: null,
    lastSync: 0
  },
  activeProfile: "developer",
  profiles: {},
  widgetData: {}
};

let state = structuredClone(defaults);
let localStatuses = {}; // url -> "checking" | "up" | "down"
let companionData = null; // live data from http://127.0.0.1:47821/api/activity
let companionOnline = false;
let companionInterval = null;
let localInterval = null;

// --- Storage ---
function save() {
  try {
    if (typeof chrome !== "undefined" && chrome?.storage?.local) {
      chrome.storage.local.set({ novaState: state });
    } else {
      localStorage.setItem("novaState", JSON.stringify(state));
    }
  } catch {
    localStorage.setItem("novaState", JSON.stringify(state));
  }
}

function load(cb) {
  const mergeState = (raw) => {
    if (!raw) return structuredClone(defaults);
    return {
      ...structuredClone(defaults),
      ...raw,
      github: { ...defaults.github, ...(raw.github || {}) },
      aiUsage: { ...defaults.aiUsage, ...(raw.aiUsage || {}) },
      analytics: { ...defaults.analytics, ...(raw.analytics || {}) },
      coding: { ...defaults.coding, ...(raw.coding || {}) },
      activeProfile: raw.activeProfile || "developer",
      profiles: raw.profiles && typeof raw.profiles === "object" ? raw.profiles : {},
      widgetData: raw.widgetData && typeof raw.widgetData === "object" ? raw.widgetData : {},
      order: Array.isArray(raw.order) && raw.order.length ? raw.order : [...DEFAULT_ORDER],
      hidden: Array.isArray(raw.hidden) ? raw.hidden : [],
      locals: Array.isArray(raw.locals) ? raw.locals : [...defaults.locals],
      bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks : structuredClone(DEFAULT_BOOKMARKS),
      dock: Array.isArray(raw.dock) ? raw.dock : structuredClone(DEFAULT_DOCK)
    };
  };

  try {
    if (typeof chrome !== "undefined" && chrome?.storage?.local) {
      chrome.storage.local.get("novaState", (res) => {
        state = mergeState(res?.novaState);
        cb();
      });
      return;
    }
  } catch {}

  try {
    const raw = JSON.parse(localStorage.getItem("novaState") || "null");
    state = mergeState(raw);
  } catch {
    state = structuredClone(defaults);
  }
  cb();
}

// --- Helpers ---
function safeUrl(u) {
  try {
    const x = new URL(u);
    return ["http:", "https:", "vscode:"].includes(x.protocol) ? x.href : "#";
  } catch {
    return "#";
  }
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function todayKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatDuration(sec) {
  const totalMins = Math.floor((sec || 0) / 60);
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return `${h}h ${m}m`;
}

function formatCompact(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return "—";
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2400);
}

// --- Clock & Greeting ---
function updateClock() {
  const d = new Date();
  const hours24 = d.getHours();
  const ampm = hours24 >= 12 ? "PM" : "AM";
  const h12 = hours24 % 12 || 12;
  $("#clock").innerHTML = `${String(h12).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} <small>${ampm}</small>`;
  $("#date").textContent = d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  const part = hours24 < 12 ? "Morning" : hours24 < 17 ? "Afternoon" : "Evening";
  $("#greeting").textContent = `Good ${part}, ${state.name || "Developer"} 👋`;
  $("#tagline").textContent = state.tagline || "Build · Ship · Repeat";
}

// --- Wallpaper ---
function renderWallpaper() {
  const wpEl = $("#wallpaper");
  const imgEl = $("#wallpaperImg");
  if (state.wallpaper === "custom" && state.customWallpaper) {
    wpEl.style.background = "#08080d";
    imgEl.style.backgroundImage = `url("${state.customWallpaper}")`;
    imgEl.style.opacity = "1";
    return;
  }
  const preset = WALLPAPERS.find((w) => w.id === state.wallpaper) || WALLPAPERS[0];
  wpEl.style.background = preset.bg;
  if (preset.img) {
    imgEl.style.backgroundImage = `url("${preset.img}")`;
    imgEl.style.opacity = "1";
  } else {
    imgEl.style.backgroundImage = "none";
    imgEl.style.opacity = "0";
  }
}

// --- Automatic Windows Companion Activity Tracker ---
async function pollCompanion() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1400);
  try {
    const healthRes = await fetch("http://127.0.0.1:47821/api/health", {
      cache: "no-store",
      signal: controller.signal
    });
    if (!healthRes.ok) throw new Error(`Health HTTP ${healthRes.status}`);
    const res = await fetch("http://127.0.0.1:47821/api/activity", {
      cache: "no-store",
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`Activity HTTP ${res.status}`);
    companionData = await res.json();
    companionOnline = true;
  } catch {
    clearTimeout(timer);
    companionOnline = false;
  }
  renderDeveloperStats();
  if (getActiveProfile().widgets.includes("laptop_activity")) {
    renderDynamicWidget("laptop_activity");
  }
}

function renderDeveloperStats() {
  const pill = $("#trackerStatusPill");
  const statusText = $("#trackerStatusText");

  if (companionOnline && companionData?.today) {
    const st = companionData.status || "Active";
    const t = companionData.today;
    statusText.textContent = st === "Active" ? "Companion Online" : `Online · ${st}`;
    pill.className = "pill green";

    $("#codingTimeVal").textContent = formatDuration(t.codingSeconds || 0);
    const activeStr = formatDuration(t.totalActiveSeconds || 0);
    const browserStr = formatDuration(t.browserSeconds || 0);
    const fg = companionData.foregroundApp ? ` · ${companionData.foregroundApp}` : "";
    $("#codingTimeSub").textContent = `Active ${activeStr} · Browser ${browserStr}${fg}`;

    // Today's activity graph: bucket 24 hours into 7 recent/active 2-hour or hourly bars up to current hour
    const hourly = Array.isArray(t.hourlyActiveSeconds) ? t.hourlyActiveSeconds : new Array(24).fill(0);
    const curHour = new Date().getHours();
    const slice = [];
    for (let i = 6; i >= 0; i--) {
      const h = (curHour - i + 24) % 24;
      slice.push(hourly[h] || 0);
    }
    const maxVal = Math.max(...slice, 1);
    const bars = $$("#devBars i");
    bars.forEach((bar, idx) => {
      const val = slice[idx] || 0;
      const pct = val > 0 ? Math.max(22, Math.round((val / maxVal) * 100)) : 16;
      bar.style.height = `${pct}%`;
      bar.style.opacity = val > 0 ? "0.95" : "0.28";
    });
  } else {
    statusText.textContent = "Companion Offline";
    pill.className = "pill red";
    $("#codingTimeVal").textContent = "—";
    $("#codingTimeSub").textContent = "Start NovaActivityTracker for live tracking";
    $$("#devBars i").forEach((bar) => {
      bar.style.height = "16%";
      bar.style.opacity = "0.22";
    });
  }

  // Synced GitHub stats
  const gh = state.github.cached;
  if (gh) {
    $("#devCommits").textContent = gh.stats?.commits ?? gh.commits ?? "0";
    $("#devPrs").textContent = gh.stats?.prs ?? gh.prs ?? "0";
    $("#devIssues").textContent = gh.stats?.issues ?? gh.issues ?? "0";
  } else {
    $("#devCommits").textContent = "—";
    $("#devPrs").textContent = "—";
    $("#devIssues").textContent = "—";
  }
}

// --- Localhost Health Checks ---
async function checkEndpoint(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1800);
  try {
    await fetch(url, { mode: "no-cors", cache: "no-store", signal: controller.signal });
    clearTimeout(timer);
    return "up";
  } catch {
    clearTimeout(timer);
    return "down";
  }
}

async function refreshLocalhost(showToast = false) {
  if (!state.locals.length) {
    renderLocalhost();
    return;
  }
  state.locals.forEach((u) => {
    if (!localStatuses[u]) localStatuses[u] = "checking";
  });
  renderLocalhost();

  await Promise.all(
    state.locals.map(async (u) => {
      localStatuses[u] = await checkEndpoint(u);
    })
  );
  renderLocalhost();
  if (showToast) toast("Localhost endpoints checked");
}

function renderLocalhost() {
  const list = $("#localList");
  const upCount = state.locals.filter((u) => localStatuses[u] === "up").length;
  const pill = $("#localStatusPill");
  $("#localRunningCount").textContent = `${upCount} Running`;
  pill.className = `pill status-pill ${upCount > 0 ? "green" : state.locals.length ? "red" : "neutral"}`;

  if (!state.locals.length) {
    list.innerHTML = `<p class="muted" style="margin:auto 0;text-align:center;">No endpoints configured. Click + to add.</p>`;
    return;
  }

  list.innerHTML = state.locals
    .map((url, i) => {
      const st = localStatuses[url] || "checking";
      return `
        <div class="local-item">
          <span class="dot ${st}" title="${st === "up" ? "Reachable" : st === "down" ? "Unavailable" : "Checking..."}"></span>
          <a href="${safeUrl(url)}" target="_blank" rel="noopener">${esc(url)}</a>
          <button class="local-del" title="Remove" data-remove-local="${i}">×</button>
          <a class="local-ext" href="${safeUrl(url)}" target="_blank" rel="noopener" title="Open in new tab">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>`;
    })
    .join("");
}

// --- GitHub OAuth Device Flow & API Integration ---
let ghDeviceFlow = null; // { userCode, verificationUri, expiresAt, abortCtrl }
let ghDeviceCountdownId = null;

async function beginGitHubDeviceFlow() {
  if (ghDeviceFlow) return;
  const syncPill = $("#githubSyncPill");
  syncPill.textContent = "Starting…";
  syncPill.className = "pill neutral pill-btn";

  try {
    const dev = await GitHubService.startDeviceFlow();
    const abortCtrl = new AbortController();
    ghDeviceFlow = {
      userCode: dev.user_code,
      verificationUri: dev.verification_uri || "https://github.com/login/device",
      expiresAt: Date.now() + (dev.expires_in || 900) * 1000,
      abortCtrl
    };

    renderGitHub();
    clearInterval(ghDeviceCountdownId);
    ghDeviceCountdownId = setInterval(() => {
      if (!ghDeviceFlow) return clearInterval(ghDeviceCountdownId);
      if (Date.now() >= ghDeviceFlow.expiresAt) {
        cancelGitHubDeviceFlow("Device code expired. Please try again.");
      } else {
        const el = $("#ghCountdownText");
        if (el) {
          const rem = Math.max(0, Math.floor((ghDeviceFlow.expiresAt - Date.now()) / 1000));
          el.textContent = `${String(Math.floor(rem / 60)).padStart(2, "0")}:${String(rem % 60).padStart(2, "0")}`;
        }
      }
    }, 1000);

    const token = await GitHubService.pollForToken(dev.device_code, dev.interval || 5, abortCtrl.signal);
    clearInterval(ghDeviceCountdownId);
    ghDeviceFlow = null;

    state.github.token = token;
    state.github.lastSync = 0;
    save();
    toast("GitHub connected!");
    await syncGitHub(true);
  } catch (err) {
    clearInterval(ghDeviceCountdownId);
    ghDeviceFlow = null;
    if (err.name !== "AbortError") {
      toast(err.message || "GitHub authorization failed");
    }
    renderGitHub();
  }
}

function cancelGitHubDeviceFlow(msg = "GitHub authorization cancelled") {
  if (ghDeviceFlow) {
    ghDeviceFlow.abortCtrl.abort();
    ghDeviceFlow = null;
  }
  clearInterval(ghDeviceCountdownId);
  renderGitHub();
  if (msg) toast(msg);
}

async function syncGitHub(force = false) {
  const { username, token, lastSync, period = "7d", selectedRepos = [] } = state.github;
  if (!token && !username) {
    renderGitHub();
    return;
  }
  if (!force && state.github.cached && Date.now() - lastSync < 5 * 60 * 1000) {
    renderGitHub();
    return;
  }

  const syncPill = $("#githubSyncPill");
  syncPill.textContent = "Syncing…";
  syncPill.className = "pill neutral pill-btn";

  try {
    const data = await GitHubService.fetchFullDashboardData({ token, username, period, selectedRepos });
    state.github.username = data.profile.login;
    state.github.cached = data;
    state.github.lastSync = Date.now();
    save();
    renderGitHub();
    renderDeveloperStats();
    if (force) toast("GitHub synced");
  } catch (err) {
    if (err.code === "UNAUTHORIZED") {
      state.github.token = "";
      state.github.cached = null;
      save();
      renderGitHub();
      renderDeveloperStats();
    } else {
      syncPill.textContent = "Error";
      syncPill.className = "pill red pill-btn";
    }
    toast(err.message || "GitHub sync failed");
  }
}

function renderGitHub() {
  const body = $("#ghWidgetBody");
  if (!body) return;

  const { username, token, cached, period = "7d", lastSync } = state.github;
  const syncPill = $("#githubSyncPill");
  const refreshBtn = $("#refreshGithubBtn");
  const periodBtn = $("#ghPeriodBtn");

  // Connecting state (Device Flow)
  if (ghDeviceFlow) {
    syncPill.textContent = "Authorizing";
    syncPill.className = "pill neutral pill-btn";
    refreshBtn.hidden = true;
    periodBtn.hidden = true;
    const rem = Math.max(0, Math.floor((ghDeviceFlow.expiresAt - Date.now()) / 1000));
    const mmss = `${String(Math.floor(rem / 60)).padStart(2, "0")}:${String(rem % 60).padStart(2, "0")}`;
    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:7px 11px">
          <code style="font-size:15px;font-weight:600;letter-spacing:1.5px;color:#fff">${esc(ghDeviceFlow.userCode)}</code>
          <button class="w-mini-btn" id="ghCopyCodeBtn">Copy</button>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <a class="w-mini-btn primary-sm" style="flex:1;display:inline-flex;align-items:center;justify-content:center;text-decoration:none" href="${safeUrl(ghDeviceFlow.verificationUri)}" target="_blank" rel="noopener">Open GitHub ↗</a>
          <button class="w-mini-btn" id="ghCancelFlowBtn">Cancel</button>
        </div>
        <div class="muted" style="font-size:11px;display:flex;justify-content:space-between">
          <span>Waiting for authorization…</span>
          <span id="ghCountdownText">${mmss}</span>
        </div>
      </div>`;
    $("#ghCopyCodeBtn").onclick = () => {
      navigator.clipboard?.writeText(ghDeviceFlow.userCode);
      toast("Code copied");
    };
    $("#ghCancelFlowBtn").onclick = () => cancelGitHubDeviceFlow();
    return;
  }

  // Disconnected state
  if (!token && !username) {
    syncPill.textContent = "Not connected";
    syncPill.className = "pill neutral pill-btn";
    refreshBtn.hidden = true;
    periodBtn.hidden = true;
    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:10px;margin:auto 0">
        <div class="muted" style="margin:0">Connect with GitHub OAuth to view real commits, PRs, issues and repositories.</div>
        <div style="display:flex;gap:7px">
          <button class="w-mini-btn primary-sm" style="flex:1;height:33px" id="ghStartOAuthBtn">Connect GitHub</button>
          <button class="w-mini-btn" style="height:33px" id="ghPatSetupBtn" title="Advanced: Use Personal Access Token">PAT</button>
        </div>
      </div>`;
    $("#ghStartOAuthBtn").onclick = beginGitHubDeviceFlow;
    $("#ghPatSetupBtn").onclick = openGitHubModal;
    return;
  }

  // Connected state
  refreshBtn.hidden = false;
  periodBtn.hidden = false;
  $("#ghPeriodLabel").textContent = period === "30d" ? "30d" : "7d";
  syncPill.textContent = cached ? "Connected" : "Pending";
  syncPill.className = `pill ${cached ? "green" : "neutral"} pill-btn`;
  if (lastSync) {
    syncPill.title = `Last synced ${new Date(lastSync).toLocaleTimeString()}`;
  }

  const p = cached?.profile || { login: username, avatar: "" };
  const s = cached?.stats || { commits: "—", prs: "—", issues: "—" };
  body.innerHTML = `
    <div class="gh-profile-bar" id="githubProfileBar" role="button" tabindex="0" title="View profile, repositories & settings">
      <span class="gh-avatar">${p.avatar ? `<img src="${esc(p.avatar)}" alt="${esc(p.login)}">` : ""}</span>
      <span class="gh-username">${esc(p.login || username)}</span>
      <svg class="gh-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
    </div>
    <div class="stat-row gh-stats">
      <div>
        <b class="gh-stat-val"><span class="gh-stat-ico purple-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.6 8.6L15.4 15.4"/><circle cx="18" cy="6" r="3"/><path d="M18 9v6"/></svg></span><span>${s.commits}</span></b>
        <small>Commits</small>
      </div>
      <div>
        <b class="gh-stat-val"><span class="gh-stat-ico green-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg></span><span>${s.prs}</span></b>
        <small>PRs</small>
      </div>
      <div>
        <b class="gh-stat-val"><span class="gh-stat-ico pink-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></span><span>${s.issues}</span></b>
        <small>Issues</small>
      </div>
    </div>`;
  $("#githubProfileBar").onclick = openGitHubModal;
}

// --- AI Usage API Integration ---
function getPeriodBounds(period) {
  const end = new Date();
  const start = new Date();
  if (period === "today") {
    start.setHours(0, 0, 0, 0);
  } else if (period === "week") {
    start.setDate(end.getDate() - 7);
  } else {
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
  }
  return { start, end };
}

async function syncAiUsage(force = false) {
  const { period, claudeKey, openaiKey, lastSync } = state.aiUsage;
  if (!claudeKey && !openaiKey) {
    renderAiUsage();
    return;
  }
  if (!force && state.aiUsage.cached && Date.now() - lastSync < 10 * 60 * 1000) {
    renderAiUsage();
    return;
  }

  const { start, end } = getPeriodBounds(period);
  const nextCache = { claudeTokens: null, openaiTokens: null, claudeError: null, openaiError: null };

  if (claudeKey) {
    try {
      const url = `https://api.anthropic.com/v1/organizations/usage_report/messages?starting_at=${encodeURIComponent(start.toISOString())}&ending_at=${encodeURIComponent(end.toISOString())}`;
      const res = await fetch(url, {
        headers: {
          "x-api-key": claudeKey,
          "anthropic-version": "2023-06-01"
        }
      });
      if (!res.ok) throw new Error(`Anthropic ${res.status}`);
      const data = await res.json();
      let total = 0;
      for (const bucket of data.data || []) {
        for (const r of bucket.results || []) {
          total += (r.uncached_input_tokens || 0) + (r.cache_read_input_tokens || 0) + (r.output_tokens || 0);
        }
      }
      nextCache.claudeTokens = total;
    } catch (e) {
      nextCache.claudeError = e.message;
    }
  }

  if (openaiKey) {
    try {
      const startSec = Math.floor(start.getTime() / 1000);
      const endSec = Math.floor(end.getTime() / 1000);
      const url = `https://api.openai.com/v1/organization/usage/completions?start_time=${startSec}&end_time=${endSec}&bucket_width=1d`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${openaiKey}` }
      });
      if (!res.ok) throw new Error(`OpenAI ${res.status}`);
      const data = await res.json();
      let total = 0;
      for (const bucket of data.data || []) {
        for (const r of bucket.results || []) {
          total += (r.input_tokens || 0) + (r.output_tokens || 0);
        }
      }
      nextCache.openaiTokens = total;
    } catch (e) {
      nextCache.openaiError = e.message;
    }
  }

  state.aiUsage.cached = nextCache;
  state.aiUsage.lastSync = Date.now();
  save();
  renderAiUsage();
}

function renderAiUsage() {
  const { period, claudeKey, claudeBudget, openaiKey, openaiBudget, cached } = state.aiUsage;
  const labels = { today: "Today", week: "This Week", month: "This Month" };
  $("#aiPeriodLabel").textContent = labels[period] || "This Month";

  // Claude
  if (!claudeKey) {
    $("#claudeTokens").textContent = "Not connected";
    $("#claudePct").textContent = "—";
    $("#claudeBar").style.width = "0%";
  } else if (cached?.claudeError) {
    $("#claudeTokens").textContent = cached.claudeError;
    $("#claudePct").textContent = "!";
    $("#claudeBar").style.width = "0%";
  } else if (typeof cached?.claudeTokens === "number") {
    const pct = Math.min(100, Math.round((cached.claudeTokens / Math.max(1, claudeBudget)) * 100));
    $("#claudeTokens").textContent = `${formatCompact(cached.claudeTokens)} tokens`;
    $("#claudePct").textContent = `${pct}%`;
    $("#claudeBar").style.width = `${pct}%`;
  } else {
    $("#claudeTokens").textContent = "Syncing…";
    $("#claudePct").textContent = "—";
  }

  // OpenAI
  if (!openaiKey) {
    $("#chatgptTokens").textContent = "Not connected";
    $("#chatgptPct").textContent = "—";
    $("#chatgptBar").style.width = "0%";
  } else if (cached?.openaiError) {
    $("#chatgptTokens").textContent = cached.openaiError;
    $("#chatgptPct").textContent = "!";
    $("#chatgptBar").style.width = "0%";
  } else if (typeof cached?.openaiTokens === "number") {
    const pct = Math.min(100, Math.round((cached.openaiTokens / Math.max(1, openaiBudget)) * 100));
    $("#chatgptTokens").textContent = `${formatCompact(cached.openaiTokens)} tokens`;
    $("#chatgptPct").textContent = `${pct}%`;
    $("#chatgptBar").style.width = `${pct}%`;
  } else {
    $("#chatgptTokens").textContent = "Syncing…";
    $("#chatgptPct").textContent = "—";
  }
}

// --- Website Analytics Integration ---
async function syncAnalytics(force = false) {
  const { provider, period, propertyId, token, plausibleSite, plausibleKey, lastSync } = state.analytics;
  const configured = (provider === "ga4" && propertyId && token) || (provider === "plausible" && plausibleSite && plausibleKey);
  if (!configured) {
    renderAnalytics();
    return;
  }
  if (!force && state.analytics.cached && Date.now() - lastSync < 10 * 60 * 1000) {
    renderAnalytics();
    return;
  }

  const days = period === "30d" ? 30 : 7;
  try {
    if (provider === "ga4") {
      const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          dateRanges: [{ startDate: `${days}daysAgo`, endDate: "today" }],
          dimensions: [{ name: "date" }],
          metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }, { name: "totalRevenue" }],
          orderBys: [{ dimension: { dimensionName: "date" } }]
        })
      });
      if (!res.ok) throw new Error(`GA4 ${res.status}`);
      const data = await res.json();
      let visitors = 0, views = 0, revenue = 0;
      const series = [];
      for (const row of data.rows || []) {
        const u = Number(row.metricValues?.[0]?.value || 0);
        const v = Number(row.metricValues?.[1]?.value || 0);
        const r = Number(row.metricValues?.[2]?.value || 0);
        visitors += u;
        views += v;
        revenue += r;
        series.push(v);
      }
      state.analytics.cached = { visitors, views, revenue, series };
    } else if (provider === "plausible") {
      const p = period === "30d" ? "30d" : "7d";
      const headers = { Authorization: `Bearer ${plausibleKey}` };
      const [aggRes, tsRes] = await Promise.all([
        fetch(`https://plausible.io/api/v1/stats/aggregate?site_id=${encodeURIComponent(plausibleSite)}&period=${p}&metrics=visitors,pageviews`, { headers }),
        fetch(`https://plausible.io/api/v1/stats/timeseries?site_id=${encodeURIComponent(plausibleSite)}&period=${p}&metrics=pageviews`, { headers })
      ]);
      if (!aggRes.ok) throw new Error(`Plausible ${aggRes.status}`);
      const agg = await aggRes.json();
      const ts = tsRes.ok ? await tsRes.json() : { results: [] };
      state.analytics.cached = {
        visitors: agg.results?.visitors?.value ?? 0,
        views: agg.results?.pageviews?.value ?? 0,
        revenue: null,
        series: (ts.results || []).map((r) => r.pageviews || 0)
      };
    }
    state.analytics.lastSync = Date.now();
    save();
    renderAnalytics();
  } catch (err) {
    toast(err.message || "Analytics sync failed");
  }
}

function renderAnalytics() {
  const { period, cached } = state.analytics;
  $("#analyticsPeriodLabel").textContent = period === "30d" ? "Last 30 Days" : "Last 7 Days";

  if (!cached) {
    $("#anVisitors").textContent = "—";
    $("#anViews").textContent = "—";
    $("#anRevenue").textContent = "—";
    $("#anVisitorsDelta").textContent = "Not connected";
    $("#anVisitorsDelta").className = "delta neutral";
    $("#anViewsDelta").textContent = "Click to connect";
    $("#anViewsDelta").className = "delta neutral";
    $("#anRevenueDelta").textContent = "—";
    $("#anRevenueDelta").className = "delta neutral";
    $("#anLinePath").setAttribute("d", "M0 54 L420 54");
    $("#anAreaPath").setAttribute("d", "M0 54 L420 54 L420 62 L0 62 Z");
    return;
  }

  $("#anVisitors").textContent = formatCompact(cached.visitors);
  $("#anViews").textContent = formatCompact(cached.views);
  $("#anRevenue").textContent = typeof cached.revenue === "number" ? `$${cached.revenue.toFixed(1)}` : "—";
  $("#anVisitorsDelta").textContent = "Live";
  $("#anVisitorsDelta").className = "delta up";
  $("#anViewsDelta").textContent = "Live";
  $("#anViewsDelta").className = "delta up";
  $("#anRevenueDelta").textContent = typeof cached.revenue === "number" ? "Live" : "N/A";
  $("#anRevenueDelta").className = "delta neutral";

  const pts = cached.series?.length ? cached.series : [0, 0];
  const max = Math.max(...pts, 1);
  const coords = pts.map((v, i) => {
    const x = pts.length === 1 ? 210 : (i / (pts.length - 1)) * 420;
    const y = 54 - (v / max) * 44;
    return [x, y];
  });
  const lineD = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L420 62 L0 62 Z`;
  $("#anLinePath").setAttribute("d", lineD);
  $("#anAreaPath").setAttribute("d", areaD);
}

// --- Bookmarks & Dock ---
function renderIconHtml(item) {
  if (item.iconKey && BRAND_ICONS[item.iconKey]) {
    return BRAND_ICONS[item.iconKey];
  }
  if (item.customIcon && /^https?:|^data:image\//i.test(item.customIcon)) {
    return `<img src="${esc(item.customIcon)}" alt="">`;
  }
  if (item.customIcon) {
    return esc(item.customIcon);
  }
  return esc((item.name || "↗").slice(0, 2));
}

function renderBookmarks() {
  $("#bookmarkGrid").innerHTML = state.bookmarks
    .map(
      (b, i) => `
      <div class="bookmark-wrap">
        <a class="bookmark" href="${safeUrl(b.url)}" title="${esc(b.name)}">
          <span class="tile">${renderIconHtml(b)}</span>
          <span>${esc(b.name)}</span>
        </a>
        <button class="bm-edit-btn" data-edit-bookmark="${i}" title="Edit bookmark">✎</button>
      </div>`
    )
    .join("");
}

function renderDock() {
  const dock = $("#dock");
  dock.innerHTML =
    state.dock
      .map(
        (d, i) => `
      <div class="dock-item">
        <a href="${safeUrl(d.url)}" title="${esc(d.name)}" target="_blank" rel="noopener">${renderIconHtml(d)}</a>
        <button class="dock-del" data-remove-dock="${i}" title="Remove shortcut">×</button>
      </div>`
      )
      .join("") +
    `<button class="dock-add" id="addDock" title="Add shortcut">+</button>`;
}

// --- Layout & Visibility ---
function renderLayout() {
  syncDynamicWidgetsInDom();
}

// --- Modal System ---
function openModal(title, html, onSave) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = html;
  $("#modalBackdrop").classList.add("open");
  $("#modalBody").querySelector("[data-save]")?.addEventListener("click", () => {
    onSave?.();
    closeModal();
  });
}

function closeModal() {
  $("#modalBackdrop").classList.remove("open");
}

// --- Full Render ---
function renderAll() {
  updateClock();
  renderWallpaper();
  renderLayout();
  renderDeveloperStats();
  renderAiUsage();
  renderLocalhost();
  renderGitHub();
  renderAnalytics();
  renderBookmarks();
  renderDock();
}

// --- Event Listeners ---
$("#closeModal").onclick = closeModal;
$("#modalBackdrop").onclick = (e) => {
  if (e.target.id === "modalBackdrop") closeModal();
};

$("#refreshLocalBtn").onclick = () => refreshLocalhost(true);

$('[data-action="add-local"]').onclick = () => {
  openModal(
    "Add Localhost Endpoint",
    `<label class="field">Endpoint URL or Port
      <input id="localUrl" placeholder="http://localhost:3001 or 3001" autofocus>
    </label>
    <p class="muted">NOVA checks endpoint availability directly from the extension.</p>
    <div class="modal-actions">
      <button class="secondary" data-cancel>Cancel</button>
      <button class="primary" data-save>Add Endpoint</button>
    </div>`,
    () => {
      let v = $("#localUrl").value.trim();
      if (!v) return;
      if (/^\d+$/.test(v)) v = `http://localhost:${v}`;
      else if (!/^https?:\/\//i.test(v)) v = `http://${v}`;
      if (safeUrl(v) !== "#" && !state.locals.includes(v)) {
        state.locals.push(v);
        save();
        refreshLocalhost();
        toast("Endpoint added");
      } else {
        toast("Enter a valid URL or port");
      }
    }
  );
};

// GitHub modal (Profile + Repositories + Preferred Repo Selection + PAT fallback)
function openGitHubModal() {
  const { username, token, cached, selectedRepos = [] } = state.github;
  const isConnected = Boolean(cached?.profile);

  if (isConnected) {
    const p = cached.profile;
    const repos = cached.repos || [];
    const activity = cached.recentActivity || [];
    openModal(
      `GitHub · @${p.login}`,
      `<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
        <img src="${esc(p.avatar)}" alt="" style="width:46px;height:46px;border-radius:50%">
        <div style="flex:1;min-width:0">
          <div style="font-weight:600;font-size:15px">${esc(p.name)}</div>
          <div class="muted" style="margin-top:2px">${esc(p.bio || "No bio")}</div>
          <div class="muted" style="margin-top:3px">${p.publicRepos} repos · ${p.followers} followers · ${p.following} following</div>
        </div>
        <a class="w-mini-btn" style="text-decoration:none;display:inline-flex;align-items:center" href="${safeUrl(p.url)}" target="_blank" rel="noopener">Profile ↗</a>
      </div>
      <div class="field">Preferred Repositories (for commit stats)
        <div style="max-height:175px;overflow-y:auto;display:grid;gap:6px;margin-top:4px">
          ${repos.slice(0, 15).map((r) => `
            <label class="toggle-row" style="margin:0;padding:7px 10px">
              <div style="min-width:0;flex:1">
                <div style="font-size:12.5px;font-weight:500">${esc(r.name)} ${r.isPrivate ? '<span class="market-cat">Private</span>' : ""}</div>
                <div class="muted" style="font-size:11px;margin:0">${esc(r.language)} · ★ ${r.stars} · ⑂ ${r.forks}</div>
              </div>
              <input type="checkbox" data-gh-repo="${esc(r.fullName)}" ${selectedRepos.includes(r.fullName) ? "checked" : ""}>
            </label>`).join("")}
        </div>
      </div>
      ${activity.length ? `<div class="muted" style="margin-top:8px">Recent: ${activity.slice(0, 3).map((a) => `${esc(a.type.replace("Event", ""))} (${esc(a.repo)})`).join(" · ")}</div>` : ""}
      <div class="modal-actions">
        <button class="danger" id="ghDisconnect">Disconnect</button>
        <button class="primary" data-save>Save &amp; Sync</button>
      </div>`,
      () => {
        state.github.selectedRepos = [...$("#modalBody").querySelectorAll("[data-gh-repo]:checked")].map((c) => c.dataset.ghRepo);
        state.github.lastSync = 0;
        save();
        syncGitHub(true);
      }
    );
    $("#ghDisconnect").onclick = () => {
      state.github = { ...defaults.github };
      save();
      renderGitHub();
      renderDeveloperStats();
      closeModal();
      toast("GitHub disconnected");
    };
    return;
  }

  openModal(
    "Connect GitHub (Advanced PAT)",
    `<p class="muted">Recommended: use <b>Connect GitHub</b> on the card for OAuth Device Flow. Optionally enter a Personal Access Token or public username below.</p>
    <label class="field">GitHub Username (optional if PAT provided)
      <input id="ghUserIn" value="${esc(username)}" placeholder="octocat">
    </label>
    <label class="field">Personal Access Token (stored only in chrome.storage.local)
      <input id="ghTokenIn" type="password" value="${esc(token)}" placeholder="ghp_...">
    </label>
    <div class="modal-actions">
      <button class="secondary" id="ghModalOAuth">Use OAuth Device Flow</button>
      <button class="primary" data-save>Save &amp; Sync</button>
    </div>`,
    () => {
      state.github.username = $("#ghUserIn").value.trim();
      state.github.token = $("#ghTokenIn").value.trim();
      state.github.lastSync = 0;
      save();
      syncGitHub(true);
    }
  );
  $("#ghModalOAuth").onclick = () => {
    closeModal();
    beginGitHubDeviceFlow();
  };
}

$("#githubSyncPill").onclick = () => {
  if (state.github.cached || state.github.token || state.github.username) openGitHubModal();
  else beginGitHubDeviceFlow();
};
$("#refreshGithubBtn").onclick = () => syncGitHub(true);
$("#ghPeriodBtn").onclick = () => {
  state.github.period = state.github.period === "30d" ? "7d" : "30d";
  state.github.lastSync = 0;
  save();
  syncGitHub(true);
};

// AI Usage modal
function openAiModal() {
  openModal(
    "AI Usage Integration",
    `<label class="field">Period
      <select id="aiPeriodIn">
        <option value="today" ${state.aiUsage.period === "today" ? "selected" : ""}>Today</option>
        <option value="week" ${state.aiUsage.period === "week" ? "selected" : ""}>This Week</option>
        <option value="month" ${state.aiUsage.period === "month" ? "selected" : ""}>This Month</option>
      </select>
    </label>
    <label class="field">Anthropic Admin API Key (Claude)
      <input id="claudeKeyIn" type="password" value="${esc(state.aiUsage.claudeKey)}" placeholder="sk-ant-admin-...">
    </label>
    <label class="field">Claude Monthly Token Budget (for %)
      <input id="claudeBudgetIn" type="number" value="${state.aiUsage.claudeBudget}">
    </label>
    <label class="field">OpenAI Admin API Key (ChatGPT)
      <input id="openaiKeyIn" type="password" value="${esc(state.aiUsage.openaiKey)}" placeholder="sk-admin-...">
    </label>
    <label class="field">ChatGPT Monthly Token Budget (for %)
      <input id="openaiBudgetIn" type="number" value="${state.aiUsage.openaiBudget}">
    </label>
    <p class="muted">Retrieves real organization usage via official Anthropic & OpenAI Admin Usage APIs. Consumer web subscriptions without an Admin API key remain disconnected.</p>
    <div class="modal-actions">
      <button class="primary" data-save>Save & Sync</button>
    </div>`,
    () => {
      state.aiUsage.period = $("#aiPeriodIn").value;
      state.aiUsage.claudeKey = $("#claudeKeyIn").value.trim();
      state.aiUsage.claudeBudget = Number($("#claudeBudgetIn").value) || 1000000;
      state.aiUsage.openaiKey = $("#openaiKeyIn").value.trim();
      state.aiUsage.openaiBudget = Number($("#openaiBudgetIn").value) || 1000000;
      state.aiUsage.lastSync = 0;
      save();
      renderAiUsage();
      syncAiUsage(true);
    }
  );
}

$("#aiPeriodBtn").onclick = openAiModal;
$("#claudeRow").onclick = openAiModal;
$("#chatgptRow").onclick = openAiModal;

// Analytics modal
function openAnalyticsModal() {
  openModal(
    "Website Analytics",
    `<label class="field">Provider
      <select id="anProviderIn">
        <option value="ga4" ${state.analytics.provider === "ga4" ? "selected" : ""}>Google Analytics 4 (GA4)</option>
        <option value="plausible" ${state.analytics.provider === "plausible" ? "selected" : ""}>Plausible Analytics</option>
      </select>
    </label>
    <label class="field">Time Range
      <select id="anPeriodIn">
        <option value="7d" ${state.analytics.period === "7d" ? "selected" : ""}>Last 7 Days</option>
        <option value="30d" ${state.analytics.period === "30d" ? "selected" : ""}>Last 30 Days</option>
      </select>
    </label>
    <div id="ga4Fields">
      <label class="field">GA4 Property ID
        <input id="anPropIn" value="${esc(state.analytics.propertyId)}" placeholder="123456789">
      </label>
      <label class="field">GA4 OAuth2 Access Token
        <input id="anTokenIn" type="password" value="${esc(state.analytics.token)}" placeholder="ya29....">
      </label>
    </div>
    <div id="plausibleFields">
      <label class="field">Plausible Site Domain
        <input id="anPlausibleSite" value="${esc(state.analytics.plausibleSite)}" placeholder="example.com">
      </label>
      <label class="field">Plausible API Key
        <input id="anPlausibleKey" type="password" value="${esc(state.analytics.plausibleKey)}" placeholder="API key">
      </label>
    </div>
    <div class="modal-actions">
      <button class="danger" id="anDisconnect">Clear</button>
      <button class="primary" data-save>Save & Sync</button>
    </div>`,
    () => {
      state.analytics.provider = $("#anProviderIn").value;
      state.analytics.period = $("#anPeriodIn").value;
      state.analytics.propertyId = $("#anPropIn").value.trim();
      state.analytics.token = $("#anTokenIn").value.trim();
      state.analytics.plausibleSite = $("#anPlausibleSite").value.trim();
      state.analytics.plausibleKey = $("#anPlausibleKey").value.trim();
      state.analytics.lastSync = 0;
      save();
      syncAnalytics(true);
    }
  );
  const toggleProviderFields = () => {
    const p = $("#anProviderIn").value;
    $("#ga4Fields").style.display = p === "ga4" ? "block" : "none";
    $("#plausibleFields").style.display = p === "plausible" ? "block" : "none";
  };
  toggleProviderFields();
  $("#anProviderIn").onchange = toggleProviderFields;
  $("#anDisconnect").onclick = () => {
    state.analytics = { ...defaults.analytics };
    save();
    renderAnalytics();
    closeModal();
    toast("Analytics disconnected");
  };
}

$("#analyticsPeriodBtn").onclick = openAnalyticsModal;
$("#analyticsChartWrap").onclick = openAnalyticsModal;

// Bookmarks add/edit
$("#addBookmark").onclick = () => {
  openModal(
    "Add Bookmark",
    `<label class="field">Name<input id="bmName" placeholder="Linear" autofocus></label>
    <label class="field">URL<input id="bmUrl" placeholder="https://linear.app"></label>
    <label class="field">Custom Icon (emoji, text, or image URL)<input id="bmIcon" placeholder="⚡ or https://..."></label>
    <div class="modal-actions">
      <button class="primary" data-save>Add Bookmark</button>
    </div>`,
    () => {
      const name = $("#bmName").value.trim();
      let url = $("#bmUrl").value.trim();
      if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
      if (name && safeUrl(url) !== "#") {
        state.bookmarks.push({ name, url, customIcon: $("#bmIcon").value.trim() });
        save();
        renderBookmarks();
        toast("Bookmark added");
      } else {
        toast("Enter a valid name and URL");
      }
    }
  );
};

// Wallpaper modal
$("#wallpaperBtn").onclick = () => {
  openModal(
    "Wallpaper",
    `<div class="choice-grid">
      ${WALLPAPERS.map(
        (w) => `
        <button class="wall-card ${state.wallpaper === w.id ? "active" : ""}" data-wall="${w.id}">
          <div class="wall-thumb" style="${w.img ? `background-image:url('${w.img}')` : `background:${w.bg}`}"></div>
          <div class="wall-label">${esc(w.label)}</div>
        </button>`
      ).join("")}
    </div>
    <label class="field">Upload Custom Wallpaper
      <input type="file" id="wallUpload" accept="image/*">
    </label>
    <div class="modal-actions">
      <button class="secondary" data-cancel>Close</button>
    </div>`
  );
  $("#wallUpload").onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.customWallpaper = reader.result;
      state.wallpaper = "custom";
      save();
      renderWallpaper();
      closeModal();
      toast("Custom wallpaper applied");
    };
    reader.readAsDataURL(file);
  };
};

// Widgets Hub modal
$("#widgetsBtn").onclick = () => openWidgetsHub("presets");
$("#closeWidgetsHub").onclick = closeWidgetsHub;
$("#widgetsHubBackdrop").onclick = (e) => {
  if (e.target.id === "widgetsHubBackdrop") closeWidgetsHub();
};

// Settings modal
$("#settingsBtn").onclick = () => {
  openModal(
    "Dashboard Settings",
    `<label class="field">Display Name<input id="displayName" value="${esc(state.name)}"></label>
    <label class="field">Tagline<input id="taglineIn" value="${esc(state.tagline)}"></label>
    <label class="field">WakaTime API Key (optional, for Coding Time)<input id="wakaKeyIn" type="password" value="${esc(state.coding.wakatimeKey)}" placeholder="waka_..."></label>
    <div class="modal-actions">
      <button class="danger" id="resetAllBtn">Reset All</button>
      <button class="primary" data-save>Save Settings</button>
    </div>`,
    () => {
      state.name = $("#displayName").value.trim() || "Developer";
      state.tagline = $("#taglineIn").value.trim() || "Build · Ship · Repeat";
      state.coding.wakatimeKey = $("#wakaKeyIn").value.trim();
      save();
      updateClock();
      renderDeveloperStats();
      toast("Settings saved");
    }
  );
  $("#resetAllBtn").onclick = () => {
    state = structuredClone(defaults);
    save();
    renderAll();
    closeModal();
    toast("Dashboard reset to defaults");
  };
};

// Arrange mode & Drag-and-Drop
$("#arrangeBtn").onclick = () => {
  document.body.classList.toggle("arranging");
  const active = document.body.classList.contains("arranging");
  $("#arrangeBtn").classList.toggle("active", active);
  $$(".widget").forEach((w) => (w.draggable = active));
  $("#arrangeBtn").querySelector("span").textContent = active ? "Done" : "Arrange";
  toast(active ? "Drag widgets to rearrange" : "Layout saved");
};

let dragEl = null;
function attachDragHandlers(w) {
  if (w.dataset.dragBound) return;
  w.dataset.dragBound = "1";
  w.addEventListener("dragstart", () => {
    dragEl = w;
    w.style.opacity = "0.45";
  });
  w.addEventListener("dragend", () => {
    w.style.opacity = "";
    dragEl = null;
    const profile = getActiveProfile();
    profile.widgets = $$("#dashboard .widget")
      .filter((el) => !el.hidden)
      .map((el) => el.dataset.widget);
    save();
  });
  w.addEventListener("dragover", (e) => {
    if (dragEl && dragEl !== w) {
      e.preventDefault();
      const r = w.getBoundingClientRect();
      const before = e.clientY < r.top + r.height / 2 && e.clientX < r.left + r.width;
      w.parentNode.insertBefore(dragEl, before ? w : w.nextSibling);
    }
  });
}
$$(".widget").forEach(attachDragHandlers);

// Delegated clicks for dynamic elements
document.addEventListener("click", (e) => {
  const cancelBtn = e.target.closest("[data-cancel]");
  if (cancelBtn) return closeModal();

  const wallBtn = e.target.closest("[data-wall]");
  if (wallBtn) {
    state.wallpaper = wallBtn.dataset.wall;
    save();
    renderWallpaper();
    closeModal();
    toast("Wallpaper updated");
    return;
  }

  const rmLocal = e.target.closest("[data-remove-local]");
  if (rmLocal) {
    state.locals.splice(Number(rmLocal.dataset.removeLocal), 1);
    save();
    renderLocalhost();
    return;
  }

  const editBm = e.target.closest("[data-edit-bookmark]");
  if (editBm) {
    const idx = Number(editBm.dataset.editBookmark);
    const bm = state.bookmarks[idx];
    openModal(
      "Edit Bookmark",
      `<label class="field">Name<input id="ebName" value="${esc(bm.name)}"></label>
      <label class="field">URL<input id="ebUrl" value="${esc(bm.url)}"></label>
      <label class="field">Custom Icon (emoji, text, or image URL)<input id="ebIcon" value="${esc(bm.customIcon || "")}" placeholder="Leave blank for default"></label>
      <div class="modal-actions">
        <button class="danger" id="delBmBtn">Delete</button>
        <button class="primary" data-save>Save</button>
      </div>`,
      () => {
        const name = $("#ebName").value.trim();
        let url = $("#ebUrl").value.trim();
        if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
        if (name && safeUrl(url) !== "#") {
          bm.name = name;
          bm.url = url;
          bm.customIcon = $("#ebIcon").value.trim();
          if (bm.customIcon) delete bm.iconKey;
          save();
          renderBookmarks();
          toast("Bookmark updated");
        }
      }
    );
    $("#delBmBtn").onclick = () => {
      state.bookmarks.splice(idx, 1);
      save();
      renderBookmarks();
      closeModal();
      toast("Bookmark removed");
    };
    return;
  }

  if (e.target.closest("#addDock")) {
    openModal(
      "Add Dock Shortcut",
      `<label class="field">Name<input id="dkName" placeholder="Linear"></label>
      <label class="field">URL<input id="dkUrl" placeholder="https://linear.app"></label>
      <label class="field">Icon (emoji, text, or image URL)<input id="dkIcon" placeholder="⚡"></label>
      <div class="modal-actions">
        <button class="primary" data-save>Add Shortcut</button>
      </div>`,
      () => {
        const name = $("#dkName").value.trim();
        let url = $("#dkUrl").value.trim();
        if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
        if (name && safeUrl(url) !== "#") {
          state.dock.push({ name, url, customIcon: $("#dkIcon").value.trim() || "↗" });
          save();
          renderDock();
          toast("Dock shortcut added");
        } else {
          toast("Enter a valid name and URL");
        }
      }
    );
    return;
  }

  const rmDock = e.target.closest("[data-remove-dock]");
  if (rmDock) {
    state.dock.splice(Number(rmDock.dataset.removeDock), 1);
    save();
    renderDock();
    toast("Shortcut removed");
    return;
  }

  // Widgets Hub Navigation & Presets
  const hubTabBtn = e.target.closest("[data-hub-tab]");
  if (hubTabBtn) {
    hubTab = hubTabBtn.dataset.hubTab;
    renderWidgetsHub();
    return;
  }

  const applyPresetBtn = e.target.closest("[data-apply-preset]");
  if (applyPresetBtn) {
    const pid = applyPresetBtn.dataset.applyPreset;
    state.activeProfile = pid;
    getActiveProfile(); // Initializes from preset only if not customized yet
    save();
    syncDynamicWidgetsInDom();
    renderWidgetsHub();
    const p = DASHBOARD_PRESETS.find((x) => x.id === pid);
    toast(`Switched to ${p?.name || pid} dashboard`);
    return;
  }

  const catBtn = e.target.closest("[data-hub-cat]");
  if (catBtn) {
    hubCategory = catBtn.dataset.hubCat;
    renderWidgetsHub();
    return;
  }

  const toggleMarketBtn = e.target.closest("[data-toggle-market-widget]");
  if (toggleMarketBtn) {
    const wid = toggleMarketBtn.dataset.toggleMarketWidget;
    const profile = getActiveProfile();
    const idx = profile.widgets.indexOf(wid);
    if (idx === -1) {
      profile.widgets.push(wid);
      toast(`${WIDGET_REGISTRY[wid]?.name || wid} added`);
    } else {
      profile.widgets.splice(idx, 1);
      toast(`${WIDGET_REGISTRY[wid]?.name || wid} removed`);
    }
    save();
    syncDynamicWidgetsInDom();
    renderWidgetsHub();
    return;
  }

  const previewCard = e.target.closest("[data-preview-widget]");
  if (previewCard && !e.target.closest("[data-toggle-market-widget]")) {
    const wid = previewCard.dataset.previewWidget;
    const w = WIDGET_REGISTRY[wid];
    if (!w) return;
    const profile = getActiveProfile();
    const added = profile.widgets.includes(wid);
    openModal(
      w.name,
      `<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
        <span class="market-ico" style="background:${w.iconBg};color:${w.iconColor};width:42px;height:42px">${w.iconSvg}</span>
        <div>
          <span class="market-cat">${esc(w.category)}</span>
          <div class="muted" style="margin-top:4px">Supported sizes: ${w.sizes.join(", ")}</div>
        </div>
      </div>
      <p style="font-size:13.5px;line-height:1.5;color:rgba(240,239,248,0.86);margin:0 0 14px">${esc(w.description)}</p>
      <div class="modal-actions">
        <button class="secondary" data-cancel>Close</button>
        <button class="primary" data-save>${added ? "Remove from Dashboard" : "Add to Dashboard"}</button>
      </div>`,
      () => {
        if (added) {
          profile.widgets = profile.widgets.filter((x) => x !== wid);
          toast(`${w.name} removed`);
        } else {
          profile.widgets.push(wid);
          toast(`${w.name} added`);
        }
        save();
        syncDynamicWidgetsInDom();
        renderWidgetsHub();
      }
    );
    return;
  }

  const resizeBtn = e.target.closest("[data-resize-widget]");
  if (resizeBtn) {
    const wid = resizeBtn.dataset.resizeWidget;
    const profile = getActiveProfile();
    profile.sizes = profile.sizes || {};
    const cur = profile.sizes[wid] || WIDGET_REGISTRY[wid]?.defaultSize || "1x1";
    profile.sizes[wid] = cur === "2x1" ? "1x1" : "2x1";
    save();
    syncDynamicWidgetsInDom();
    if ($("#widgetsHubBackdrop").classList.contains("open")) renderWidgetsHub();
    return;
  }

  const removeWidgetBtn = e.target.closest("[data-remove-widget]");
  if (removeWidgetBtn) {
    const wid = removeWidgetBtn.dataset.removeWidget;
    const profile = getActiveProfile();
    profile.widgets = profile.widgets.filter((x) => x !== wid);
    save();
    syncDynamicWidgetsInDom();
    if ($("#widgetsHubBackdrop").classList.contains("open")) renderWidgetsHub();
    toast("Widget removed");
    return;
  }

  if (e.target.closest("#hubToggleArrange")) {
    closeWidgetsHub();
    $("#arrangeBtn").click();
    return;
  }

  if (e.target.closest("#hubRestorePreset")) {
    const pid = state.activeProfile || "developer";
    const preset = DASHBOARD_PRESETS.find((p) => p.id === pid);
    if (!preset) return;
    openModal(
      "Restore Default Preset?",
      `<p class="muted">This will overwrite your customized <b>${esc(preset.name)}</b> layout and restore its ${preset.widgets.length} default widgets.</p>
       <div class="modal-actions">
         <button class="secondary" data-cancel>Cancel</button>
         <button class="primary" data-save>Restore Default</button>
       </div>`,
      () => {
        state.profiles[pid] = { widgets: [...preset.widgets], sizes: {} };
        save();
        syncDynamicWidgetsInDom();
        renderWidgetsHub();
        toast(`${preset.name} preset restored`);
      }
    );
    return;
  }

  if (e.target.closest("#hubExportBtn")) {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nova-dashboard-backup.json";
    a.click();
    toast("Backup exported");
    return;
  }

  // Dynamic widget interactions
  const todoDel = e.target.closest("[data-todo-del]");
  if (todoDel) {
    state.widgetData.todos.splice(Number(todoDel.dataset.todoDel), 1);
    save();
    renderDynamicWidget("todo_list");
    return;
  }

  const studyInc = e.target.closest("[data-study-inc]");
  if (studyInc) {
    const s = state.widgetData.studies[Number(studyInc.dataset.studyInc)];
    if (s) {
      s.progress = (s.progress + 10) % 110;
      save();
      renderDynamicWidget("study_progress");
    }
    return;
  }

  const copySnip = e.target.closest("[data-copy-snippet]");
  if (copySnip) {
    const s = state.widgetData.snippets[Number(copySnip.dataset.copySnippet)];
    if (s) {
      navigator.clipboard?.writeText(s.code);
      toast(`Copied "${s.title}"`);
    }
    return;
  }

  const bizDel = e.target.closest("[data-biz-del]");
  if (bizDel) {
    const [key, idx] = bizDel.dataset.bizDel.split(":");
    state.widgetData[key]?.splice(Number(idx), 1);
    save();
    renderAllDynamicWidgets();
    return;
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "hubSearchInput") {
    hubSearch = e.target.value;
    const pos = e.target.selectionStart;
    renderWidgetsHub();
    const next = $("#hubSearchInput");
    if (next) {
      next.focus();
      next.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "hubCatSelect") {
    hubCategory = e.target.value;
    renderWidgetsHub();
    return;
  }

  const todoToggle = e.target.closest("[data-todo-toggle]");
  if (todoToggle) {
    const t = state.widgetData.todos[Number(todoToggle.dataset.todoToggle)];
    if (t) {
      t.done = todoToggle.checked;
      save();
      renderDynamicWidget("todo_list");
    }
    return;
  }

  const habitToggle = e.target.closest("[data-habit-toggle]");
  if (habitToggle) {
    const h = state.widgetData.habits[Number(habitToggle.dataset.habitToggle)];
    const today = new Date().toISOString().slice(0, 10);
    if (h) {
      if (habitToggle.checked && h.lastDone !== today) {
        h.streak++;
        h.lastDone = today;
      } else if (!habitToggle.checked && h.lastDone === today) {
        h.streak = Math.max(0, h.streak - 1);
        h.lastDone = "";
      }
      save();
      renderDynamicWidget("habit_tracker");
    }
  }
});

// --- Init ---
load(() => {
  renderAll();
  setInterval(updateClock, 1000);
  pollCompanion();
  companionInterval = setInterval(() => {
    if (document.visibilityState === "visible") pollCompanion();
  }, 2000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      pollCompanion();
      refreshLocalhost(false);
    }
  });
  refreshLocalhost(false);
  localInterval = setInterval(() => {
    if (document.visibilityState === "visible") refreshLocalhost(false);
  }, 15000);
  syncGitHub(false);
  setInterval(() => {
    if (document.visibilityState === "visible") syncGitHub(false);
  }, 10 * 60 * 1000);
  syncAiUsage(false);
  syncAnalytics(false);
});
