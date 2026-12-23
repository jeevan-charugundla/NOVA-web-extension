# ✦ NOVA — Your Workspace. Your Way.

<p align="center">
  <img src="assets/logo.png" width="110" alt="NOVA Logo"/>
</p>

<h3 align="center">One New Tab. Endless Possibilities.</h3>

<p align="center">
  A customizable Chrome New Tab experience that transforms your browser into a beautiful, intelligent and personalized productivity workspace.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white"/>
  <img src="https://img.shields.io/badge/Manifest-V3-8B5CF6?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Status-Active-22C55E?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge"/>
</p>

---

## 🌌 What is NOVA?

NOVA reimagines the browser's New Tab page.

Instead of opening an empty page every time, NOVA gives you a personalized workspace filled with useful widgets, shortcuts, productivity tools and real-time information.

Whether you're a student managing assignments, a developer tracking projects, a freelancer handling clients or someone who simply wants to stay organized — NOVA adapts to your workflow.

**Your browser. Your dashboard. Your rules.**

---

## ✨ Features

### 🎨 Personalized Dashboards

Choose from five ready-made dashboard experiences:

| Dashboard | Designed for |
|---|---|
| 🎓 Student | Notes, assignments, study schedules and focus |
| 💻 Developer | GitHub, coding activity, localhost and AI tools |
| 💼 Business Owner | Revenue, clients, projects and analytics |
| 🖥️ Freelancer | Clients, invoices, deadlines and productivity |
| 👤 Personal User | Habits, weather, notes and everyday organization |

Every dashboard comes with carefully selected widgets and can be customized independently.

### 🧩 Modular Widget Marketplace

Build your own workspace with a growing collection of widgets.

- Quick Notes
- To-do Lists
- Calendar & Events
- Habit Tracker
- Focus Timer
- Countdown
- Weather
- GitHub Activity
- Laptop Activity Tracker
- Localhost Monitor
- AI Usage Monitor
- Website Analytics
- Bookmarks
- And many more.

Add, remove, rearrange and customize widgets according to your needs.

### ⚡ Developer Workspace

A dedicated environment for developers.

- GitHub account integration (OAuth Device Flow & PAT).
- Repository activity.
- Commit, PR and issue statistics.
- Localhost server monitoring.
- Laptop activity tracking through a Windows companion.
- AI usage integrations where supported.
- Quick access to development tools.

### 📝 Productivity Tools

Keep your daily workflow organized.

- Capture quick notes.
- Manage daily tasks.
- Track habits.
- Organize important links.
- Use focus sessions.
- Customize your workspace.

### 🌙 Premium Visual Experience

NOVA is designed to feel like a modern desktop environment.

- Dark glassmorphism interface.
- Frosted-glass widgets.
- Cinematic customizable wallpapers.
- Smooth animations and transitions.
- Floating application dock.
- Personalized themes.
- Responsive layouts.

---

## 🖼️ Preview

<p align="center">
  <img src="assets/preview.jpg" width="100%" alt="NOVA Main Dashboard"/>
  <br/>
  <i>Your personalized NOVA dashboard</i>
</p>

---

## 🛠️ Tech Stack

NOVA is built using modern web technologies and Chrome Extension APIs.

- **Frontend:** Vanilla JavaScript (ES6+), HTML5
- **Styling:** CSS3 / modern frosted glassmorphism
- **Extension:** Chrome Extensions Manifest V3
- **Storage:** Chrome Storage API (`chrome.storage.local`)
- **Integrations:** GitHub OAuth Device Flow & REST API, Open-Meteo, Anthropic & OpenAI Admin APIs, GA4 / Plausible
- **Desktop Companion:** C# / .NET 8 (Windows activity tracking)

---

## 🚀 Getting Started

### Prerequisites

- Google Chrome or Chromium-based browser.
- Git.
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0) (optional, for the Windows `NovaActivityTracker` companion).

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/jeevan-charugundla/NOVA-web-extension.git
```

**2. Navigate the project**

```bash
cd NOVA-web-extension
```

**3. Load NOVA into Chrome**

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the `NOVA-web-extension` directory.
5. Open a new tab and experience NOVA!

**4. Install the Windows Activity Tracker (Optional)**

```powershell
powershell -ExecutionPolicy Bypass -File companion\install-startup.ps1
```

---

## 🗺️ Roadmap

NOVA is an evolving project. Here's what's built and what's planned:

- [x] Custom New Tab dashboard.
- [x] Five dashboard presets.
- [x] Widget marketplace foundation.
- [x] Customizable dashboard layouts.
- [x] Bookmarks and application dock.
- [x] Complete GitHub OAuth integration.
- [x] Quick Notes and task management.
- [x] Automatic Windows laptop activity tracking.
- [x] AI usage integrations.
- [x] Calendar and weather integrations.
- [x] Widget customization and resizing.
- [x] Backup and export.
- [ ] Custom widget ecosystem.
- [ ] Community-contributed widgets.

---

## 🔐 Privacy First

Your workspace should remain yours.

NOVA follows a privacy-first approach:

- Local-first storage for personal settings (`chrome.storage.local`).
- No unnecessary collection of personal information.
- Secure handling of integration credentials.
- Transparent permission requirements.
- No keystroke recording or screenshot capture in the laptop activity tracker.

---

## 🤝 Contributing

NOVA is being built to become a flexible and extensible productivity platform.

Contributions, suggestions, bug reports and feature requests are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

Help us make the New Tab experience better for everyone.

---

## ⭐ Support NOVA

If you like the idea behind NOVA:

- Give the repository a ⭐ Star.
- Share it with other developers and productivity enthusiasts.
- Report bugs and suggest new widgets.
- Contribute new features.

Every contribution helps NOVA grow.

---

<p align="center">
  <h2 align="center">✦ NOVA</h2>
  <b>Your Workspace. Your Way.</b>
  <br/>
  <i>Make every new tab count.</i>
</p>
