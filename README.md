<p align="center">
  <img src="assets/logo.png" alt="NOVA Logo" width="96" height="96" />
</p>

<h1 align="center">NOVA — Developer New Tab Extension</h1>

<p align="center">
  A macOS-inspired, frosted-glass Chrome New Tab dashboard with real-time GitHub OAuth Device Flow, automatic Windows laptop activity tracking, localhost health monitoring, AI usage &amp; analytics integrations, and a 5-profile Widget Marketplace.
</p>

---

## Preview

<p align="center">
  <img src="assets/wallpaper-default.jpg" alt="NOVA Dark Cinematic Theme" width="820" />
</p>

## Key Features

- **Real-Time Clock, Date & Greeting:** Live 1-second clock with `AM/PM`, formatted date, time-of-day greeting, and customizable display name & tagline.
- **Automatic Windows Activity Tracker (`C# / .NET 8`):**
  - Lightweight background companion (`NovaActivityTracker`) with **no manual start/stop button**.
  - Uses Win32 `GetLastInputInfo` (5-minute idle exclusion), `GetForegroundWindow`, `SystemEvents.SessionSwitch` (lock/unlock), `PowerModeChanged` (sleep/wake), and `SessionEnding` (shutdown/logoff).
  - Tracks **Total Active**, **Coding** (VS Code, Visual Studio, IntelliJ, Android Studio, WebStorm, PyCharm, Windows Terminal, Cursor, etc.), and **Browser** (Chrome) durations locally in `%LOCALAPPDATA%\NovaActivityTracker\activity.json`.
  - Exposes `http://127.0.0.1:47821/api/health` and `/api/activity` for live dashboard updates.
- **GitHub OAuth Device Flow & Stats:**
  - Secure client-side **OAuth Device Authorization Flow** (no Client Secret embedded) plus optional Personal Access Token (PAT) support.
  - Displays profile details, repositories, preferred repo selection, commits in `7d`/`30d` period, open PRs, and open issues (excluding PRs).
- **Localhost Endpoint Monitor:**
  - Periodically probes configured local dev servers (`localhost:3000`, `localhost:5173`, `localhost:8000`, plus custom ports) and shows live green/red availability dots.
- **AI Usage & Website Analytics:**
  - Connects to official **Anthropic Admin API**, **OpenAI Admin API**, **Google Analytics 4 (GA4)**, and **Plausible Analytics** (never fabricates usage or visitor counts).
- **5 Dashboard Presets & Searchable Widget Marketplace:**
  - Built-in profiles for **Student**, **Developer**, **Business Owner**, **Freelancer**, and **Personal User**, each storing its own independent customized layout, order, and widget sizes (`1x1` / `2x1`).
  - 22 modular widgets across 7 categories (`Personal`, `Productivity`, `Lifestyle`, `Business`, `Developer`, `AI & Automation`, `Finance`).
- **Customizable Bookmarks, Dock & Wallpapers:**
  - Recognizable brand SVG icons, add/edit/delete shortcuts, drag-and-drop `Arrange` mode, built-in themes, and custom wallpaper upload.

---

## Project Structure

```text
nova-newtab-extension/
├── manifest.json                  # Chrome Extension Manifest V3
├── index.html                     # New Tab page & Widgets Hub markup
├── styles.css                     # Frosted-glass UI, typography & responsive layout
├── app.js                         # Core dashboard state, storage & integrations
├── github-service.js              # GitHub OAuth Device Flow & REST API client
├── widgets-registry.js            # 22-widget registry & 5 dashboard presets
├── widgets-marketplace.js         # Marketplace UI & dynamic widget renderers
├── assets/
│   ├── logo.png                   # NOVA extension logo
│   ├── icon.svg                   # Vector icon
│   └── wallpaper-default.jpg      # Default dark cinematic wallpaper
└── companion/
    ├── install-startup.ps1        # Builds & registers Windows Scheduled Task
    ├── uninstall-startup.ps1      # Stops & removes Windows startup entry
    ├── NovaActivityTracker/       # C#/.NET 8 background activity tracker
    └── NovaActivityTracker.Tests/ # xUnit scenario tests
```

---

## Installation

### 1. Load the Chrome Extension
1. Clone this repository:
   ```bash
   git clone https://github.com/jeevan-charugundla/NOVA-web-extension.git
   ```
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the `NOVA-web-extension` folder.
5. Open a new tab to launch **NOVA**.

### 2. Install the Automatic Windows Activity Tracker (Optional, Recommended)
Requires [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0) on Windows:

```powershell
powershell -ExecutionPolicy Bypass -File companion\install-startup.ps1
```

This builds `NovaActivityTracker.exe`, registers a Windows Scheduled Task (`AtLogOn`) + `HKCU\...\Run` entry, and starts the background service immediately on `http://127.0.0.1:47821`.

To run the companion scenario tests:
```powershell
dotnet test companion\NovaActivityTracker.Tests\NovaActivityTracker.Tests.csproj
```

To stop and remove auto-startup:
```powershell
powershell -ExecutionPolicy Bypass -File companion\uninstall-startup.ps1
```

---

## Privacy & Security
- **No keystroke logging, screenshots, or window titles** are ever collected by `NovaActivityTracker`—only foreground process names and active durations.
- **All data stays local** in `chrome.storage.local` and `%LOCALAPPDATA%\NovaActivityTracker\activity.json`.
- **No hardcoded secrets** or `chrome.storage.sync` token synchronization.

---

## License
MIT
