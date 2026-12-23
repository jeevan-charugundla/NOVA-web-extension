// Dynamic Marketplace Widget Renderers & Widgets Hub Controller

let hubTab = "presets";
let hubSearch = "";
let hubCategory = "All";
let pomoTimerId = null;
let audioCtx = null;
let ambientNode = null;

function ensureWidgetData() {
  state.widgetData = state.widgetData || {};
  const d = state.widgetData;
  if (typeof d.notes !== "string") d.notes = "";
  if (!Array.isArray(d.todos)) d.todos = [];
  if (!Array.isArray(d.habits)) d.habits = [{ name: "Deep work 1h", streak: 0, lastDone: "" }];
  if (!Array.isArray(d.studies)) d.studies = [{ name: "Algorithms", progress: 40 }];
  if (!Array.isArray(d.snippets)) d.snippets = [{ title: "Git status", code: "git status -sb" }];
  if (!Array.isArray(d.revenue)) d.revenue = [];
  if (!Array.isArray(d.clients)) d.clients = [];
  if (!Array.isArray(d.projects)) d.projects = [];
  if (!Array.isArray(d.invoices)) d.invoices = [];
  if (!d.countdown) d.countdown = { title: "Launch Day", date: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10) };
  if (!d.journal) d.journal = {};
  if (!d.weather) d.weather = { city: "", lat: null, lon: null, cached: null, lastSync: 0 };
  if (!d.pomo) d.pomo = { mode: "focus", remaining: 1500, running: false };
}

function getActiveProfile() {
  const pid = state.activeProfile || "developer";
  state.profiles = state.profiles || {};
  if (!state.profiles[pid]) {
    const preset = DASHBOARD_PRESETS.find((p) => p.id === pid) || DASHBOARD_PRESETS[1];
    state.profiles[pid] = {
      widgets: [...preset.widgets],
      sizes: {}
    };
  }
  return state.profiles[pid];
}

function syncDynamicWidgetsInDom() {
  const grid = $("#dashboard");
  const profile = getActiveProfile();
  const activeIds = profile.widgets;

  // Remove dynamic widgets no longer in activeIds
  grid.querySelectorAll("[data-dynamic-widget]").forEach((el) => {
    if (!activeIds.includes(el.dataset.widget)) el.remove();
  });

  // Hide/show built-in widgets & ensure dynamic widgets exist
  Object.keys(WIDGET_REGISTRY).forEach((id) => {
    const meta = WIDGET_REGISTRY[id];
    let el = grid.querySelector(`[data-widget="${id}"]`);
    const isActive = activeIds.includes(id);

    if (!meta.builtin && isActive && !el) {
      el = document.createElement("article");
      el.className = "widget";
      el.dataset.widget = id;
      el.dataset.dynamicWidget = "1";
      el.draggable = document.body.classList.contains("arranging");
      attachDragHandlers(el);
      grid.appendChild(el);
    }

    if (el) {
      el.hidden = !isActive;
      const size = profile.sizes?.[id] || meta.defaultSize;
      el.classList.toggle("size-2x1", size === "2x1");
      ensureArrangeBar(el, id);
    }
  });

  // Order DOM according to profile.widgets
  activeIds.forEach((id) => {
    const el = grid.querySelector(`[data-widget="${id}"]`);
    if (el) grid.appendChild(el);
  });

  renderAllDynamicWidgets();
}

function ensureArrangeBar(el, id) {
  if (el.querySelector(".widget-arrange-bar")) return;
  const bar = document.createElement("div");
  bar.className = "widget-arrange-bar";
  bar.innerHTML = `
    <button class="arrange-chip" data-resize-widget="${id}" title="Toggle 1x1 / 2x1 size">↔ Size</button>
    <button class="arrange-chip" data-remove-widget="${id}" title="Remove from dashboard">×</button>
  `;
  el.appendChild(bar);
}

function renderWidgetFrame(id, bodyHtml, rightActionHtml = "") {
  const meta = WIDGET_REGISTRY[id];
  const el = document.querySelector(`[data-widget="${id}"]`);
  if (!el || el.hidden) return;
  el.innerHTML = `
    <div class="widget-head">
      <span class="widget-icon" style="background:${meta.iconBg};color:${meta.iconColor}">${meta.iconSvg}</span>
      <b>${esc(meta.name)}</b>
      <div class="head-actions">${rightActionHtml}</div>
    </div>
    ${bodyHtml}
  `;
  ensureArrangeBar(el, id);
}

function renderAllDynamicWidgets() {
  ensureWidgetData();
  const profile = getActiveProfile();
  profile.widgets.forEach((id) => {
    if (!WIDGET_REGISTRY[id]?.builtin) renderDynamicWidget(id);
  });
}

function renderDynamicWidget(id) {
  const d = state.widgetData;
  const today = new Date().toISOString().slice(0, 10);

  if (id === "laptop_activity") {
    const on = companionOnline && companionData?.today;
    const t = companionData?.today || {};
    const st = on ? companionData.status : "Offline";
    renderWidgetFrame(
      id,
      on
        ? `<div class="stat-row" style="border-top:0;padding-top:2px;margin-bottom:8px">
            <div><b>${formatDuration(t.totalActiveSeconds || 0)}</b><small>Total Active</small></div>
            <div><b>${formatDuration(t.codingSeconds || 0)}</b><small>Coding</small></div>
            <div><b>${formatDuration(t.browserSeconds || 0)}</b><small>Browser</small></div>
          </div>
          <div class="muted" style="text-align:center">Foreground: ${esc(companionData.foregroundApp || "—")} · Idle ${companionData.idleSeconds || 0}s</div>`
        : `<div class="big-stat">—</div><div class="muted">Start NovaActivityTracker for live Windows activity.</div>`,
      `<span class="pill ${st === "Active" ? "green" : "neutral"}"><i class="pill-dot"></i>${esc(st)}</span>`
    );
  } else if (id === "quick_notes") {
    renderWidgetFrame(
      id,
      `<textarea class="w-textarea" id="quickNotesArea" placeholder="Write quick notes, ideas or links...">${esc(d.notes)}</textarea>`,
      `<span class="muted">Auto-saved</span>`
    );
    $("#quickNotesArea")?.addEventListener("input", (e) => {
      d.notes = e.target.value;
      save();
    });
  } else if (id === "todo_list") {
    const rows = d.todos
      .map(
        (t, i) => `
      <div class="w-list-row ${t.done ? "done" : ""}">
        <input type="checkbox" data-todo-toggle="${i}" ${t.done ? "checked" : ""}>
        <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.text)}</span>
        <button class="tiny-icon-btn" style="width:20px;height:20px;font-size:12px" data-todo-del="${i}">×</button>
      </div>`
      )
      .join("");
    renderWidgetFrame(
      id,
      `<div class="w-list">${rows || '<p class="muted" style="margin:8px 0">No tasks yet.</p>'}</div>
       <form class="w-inline-form" id="todoForm">
         <input class="w-inline-input" id="todoInput" placeholder="Add a task...">
         <button class="w-mini-btn primary-sm" type="submit">Add</button>
       </form>`,
      `<span class="pill neutral">${d.todos.filter((t) => !t.done).length} left</span>`
    );
    $("#todoForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("#todoInput").value.trim();
      if (!val) return;
      d.todos.push({ text: val, done: false });
      save();
      renderDynamicWidget("todo_list");
    });
  } else if (id === "calendar") {
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth(), todayD = now.getDate();
    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const dows = ["S", "M", "T", "W", "T", "F", "S"].map((x) => `<div class="cal-dow">${x}</div>`).join("");
    let cells = "";
    for (let i = 0; i < firstDow; i++) cells += `<div class="cal-day dim"></div>`;
    for (let day = 1; day <= daysInMonth; day++) {
      cells += `<div class="cal-day ${day === todayD ? "today" : ""}">${day}</div>`;
    }
    renderWidgetFrame(
      id,
      `<div class="cal-grid">${dows}${cells}</div>`,
      `<span class="pill neutral">${now.toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>`
    );
  } else if (id === "focus_timer") {
    const mins = Math.floor(d.pomo.remaining / 60);
    const secs = d.pomo.remaining % 60;
    renderWidgetFrame(
      id,
      `<div class="pomo-time" id="pomoClock">${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}</div>
       <div class="pomo-controls">
         <button class="w-mini-btn primary-sm" id="pomoToggle">${d.pomo.running ? "Pause" : "Start"}</button>
         <button class="w-mini-btn" id="pomoReset">Reset</button>
         <button class="w-mini-btn" id="pomoBreak">5m Break</button>
       </div>`,
      `<span class="pill ${d.pomo.running ? "green" : "neutral"}">${d.pomo.mode === "break" ? "Break" : "Focus"}</span>`
    );
    $("#pomoToggle").onclick = () => {
      d.pomo.running = !d.pomo.running;
      if (d.pomo.running && !pomoTimerId) {
        pomoTimerId = setInterval(() => {
          if (!d.pomo.running) return;
          if (d.pomo.remaining > 0) d.pomo.remaining--;
          else {
            d.pomo.running = false;
            toast("Focus session complete!");
          }
          renderDynamicWidget("focus_timer");
        }, 1000);
      }
      renderDynamicWidget("focus_timer");
    };
    $("#pomoReset").onclick = () => {
      d.pomo = { mode: "focus", remaining: 1500, running: false };
      renderDynamicWidget("focus_timer");
    };
    $("#pomoBreak").onclick = () => {
      d.pomo = { mode: "break", remaining: 300, running: false };
      renderDynamicWidget("focus_timer");
    };
  } else if (id === "countdown") {
    const target = new Date(d.countdown.date + "T00:00:00");
    const diffMs = Math.max(0, target.getTime() - Date.now());
    const days = Math.floor(diffMs / 86400000);
    const hrs = Math.floor((diffMs % 86400000) / 3600000);
    renderWidgetFrame(
      id,
      `<div class="big-stat">${days}d ${hrs}h</div>
       <div class="muted">${esc(d.countdown.title)} · ${esc(d.countdown.date)}</div>`,
      `<button class="tiny-icon-btn" id="editCountdownBtn" title="Edit countdown">✎</button>`
    );
    $("#editCountdownBtn").onclick = () => {
      openModal(
        "Edit Countdown",
        `<label class="field">Event Name<input id="cdTitle" value="${esc(d.countdown.title)}"></label>
         <label class="field">Target Date<input id="cdDate" type="date" value="${esc(d.countdown.date)}"></label>
         <div class="modal-actions"><button class="primary" data-save>Save</button></div>`,
        () => {
          d.countdown.title = $("#cdTitle").value.trim() || "Target";
          d.countdown.date = $("#cdDate").value || today;
          save();
          renderDynamicWidget("countdown");
        }
      );
    };
  } else if (id === "habit_tracker") {
    const rows = d.habits
      .map(
        (h, i) => `
      <div class="w-list-row">
        <input type="checkbox" data-habit-toggle="${i}" ${h.lastDone === today ? "checked" : ""}>
        <span style="flex:1">${esc(h.name)}</span>
        <span class="pill neutral">${h.streak}d</span>
      </div>`
      )
      .join("");
    renderWidgetFrame(
      id,
      `<div class="w-list">${rows}</div>
       <form class="w-inline-form" id="habitForm">
         <input class="w-inline-input" id="habitInput" placeholder="New habit...">
         <button class="w-mini-btn primary-sm" type="submit">Add</button>
       </form>`
    );
    $("#habitForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("#habitInput").value.trim();
      if (!val) return;
      d.habits.push({ name: val, streak: 0, lastDone: "" });
      save();
      renderDynamicWidget("habit_tracker");
    });
  } else if (id === "study_progress") {
    const rows = d.studies
      .map(
        (s, i) => `
      <div class="w-list-row">
        <span style="flex:1">${esc(s.name)}</span>
        <span class="muted" style="margin:0 6px">${s.progress}%</span>
        <button class="w-mini-btn" data-study-inc="${i}" style="height:22px;padding:0 7px">+10%</button>
      </div>`
      )
      .join("");
    renderWidgetFrame(
      id,
      `<div class="w-list">${rows}</div>
       <form class="w-inline-form" id="studyForm">
         <input class="w-inline-input" id="studyInput" placeholder="Add course...">
         <button class="w-mini-btn primary-sm" type="submit">Add</button>
       </form>`
    );
    $("#studyForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("#studyInput").value.trim();
      if (!val) return;
      d.studies.push({ name: val, progress: 0 });
      save();
      renderDynamicWidget("study_progress");
    });
  } else if (id === "code_snippets") {
    const rows = d.snippets
      .map(
        (s, i) => `
      <div class="w-list-row">
        <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.title)}</span>
        <button class="w-mini-btn" data-copy-snippet="${i}" style="height:22px;padding:0 8px">Copy</button>
      </div>`
      )
      .join("");
    renderWidgetFrame(
      id,
      `<div class="w-list">${rows}</div>`,
      `<button class="tiny-add" id="addSnippetBtn" title="Add snippet">+</button>`
    );
    $("#addSnippetBtn").onclick = () => {
      openModal(
        "Add Code Snippet",
        `<label class="field">Title<input id="snTitle" placeholder="Start dev server"></label>
         <label class="field">Code / Command<textarea id="snCode" rows="3" placeholder="npm run dev"></textarea></label>
         <div class="modal-actions"><button class="primary" data-save>Save</button></div>`,
        () => {
          const title = $("#snTitle").value.trim(), code = $("#snCode").value;
          if (title && code) {
            d.snippets.push({ title, code });
            save();
            renderDynamicWidget("code_snippets");
          }
        }
      );
    };
  } else if (id === "weather") {
    const w = d.weather;
    renderWidgetFrame(
      id,
      w.cached
        ? `<div class="big-stat">${Math.round(w.cached.temp)}°C</div>
           <div class="muted">${esc(w.city || "Local")} · Wind ${w.cached.wind} km/h</div>`
        : `<div class="big-stat">—</div><div class="muted">Set a city to load live Open-Meteo weather.</div>`,
      `<button class="tiny-icon-btn" id="setWeatherBtn" title="Set city">✎</button>`
    );
    $("#setWeatherBtn").onclick = () => {
      openModal(
        "Weather Location",
        `<label class="field">City Name<input id="wCityIn" value="${esc(w.city)}" placeholder="Bengaluru, London, New York"></label>
         <div class="modal-actions"><button class="primary" data-save>Update</button></div>`,
        async () => {
          const city = $("#wCityIn").value.trim();
          if (!city) return;
          try {
            const gRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
            const gData = await gRes.json();
            const loc = gData.results?.[0];
            if (!loc) return toast("City not found");
            const fRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,wind_speed_10m`);
            const fData = await fRes.json();
            w.city = loc.name;
            w.lat = loc.latitude;
            w.lon = loc.longitude;
            w.cached = { temp: fData.current?.temperature_2m ?? 0, wind: fData.current?.wind_speed_10m ?? 0 };
            w.lastSync = Date.now();
            save();
            renderDynamicWidget("weather");
          } catch {
            toast("Weather lookup failed");
          }
        }
      );
    };
  } else if (id === "music_player") {
    const playing = Boolean(ambientNode);
    renderWidgetFrame(
      id,
      `<div class="muted" style="margin-bottom:10px">Ambient focus noise &amp; quick audio links</div>
       <div class="pomo-controls" style="justify-content:flex-start;flex-wrap:wrap">
         <button class="w-mini-btn primary-sm" id="ambientBtn">${playing ? "Stop Ambient" : "Play Rain/Focus"}</button>
         <a class="w-mini-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="https://open.spotify.com" target="_blank">Spotify</a>
         <a class="w-mini-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="https://music.youtube.com" target="_blank">YT Music</a>
       </div>`
    );
    $("#ambientBtn").onclick = () => {
      if (ambientNode) {
        try { ambientNode.stop(); } catch {}
        ambientNode = null;
      } else {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const buf = audioCtx.createBuffer(1, audioCtx.sampleRate * 2, audioCtx.sampleRate);
        const ch = buf.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < ch.length; i++) {
          const white = Math.random() * 2 - 1;
          ch[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = ch[i];
          ch[i] *= 0.25;
        }
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        src.connect(audioCtx.destination);
        src.start();
        ambientNode = src;
      }
      renderDynamicWidget("music_player");
    };
  } else if (id === "daily_journal") {
    renderWidgetFrame(
      id,
      `<textarea class="w-textarea" id="journalArea" placeholder="How did today go?">${esc(d.journal[today] || "")}</textarea>`,
      `<span class="pill neutral">${today}</span>`
    );
    $("#journalArea")?.addEventListener("input", (e) => {
      d.journal[today] = e.target.value;
      save();
    });
  } else if (["revenue_tracker", "client_tracker", "project_manager", "invoice_manager"].includes(id)) {
    const map = {
      revenue_tracker: { key: "revenue", label: "Amount ($)", placeholder: "$1200 · Client A" },
      client_tracker: { key: "clients", label: "Client", placeholder: "Acme Corp · Active" },
      project_manager: { key: "projects", label: "Project", placeholder: "SaaS Redesign · 60%" },
      invoice_manager: { key: "invoices", label: "Invoice", placeholder: "INV-104 · $850 · Pending" }
    }[id];
    const items = d[map.key];
    renderWidgetFrame(
      id,
      `<div class="w-list">${items.map((x, i) => `<div class="w-list-row"><span style="flex:1">${esc(x)}</span><button class="tiny-icon-btn" style="width:20px;height:20px;font-size:12px" data-biz-del="${map.key}:${i}">×</button></div>`).join("") || '<p class="muted" style="margin:6px 0">No entries yet.</p>'}</div>
       <form class="w-inline-form" id="bizForm_${id}">
         <input class="w-inline-input" id="bizIn_${id}" placeholder="${map.placeholder}">
         <button class="w-mini-btn primary-sm" type="submit">Add</button>
       </form>`
    );
    $(`#bizForm_${id}`)?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $(`#bizIn_${id}`).value.trim();
      if (!val) return;
      items.push(val);
      save();
      renderDynamicWidget(id);
    });
  }
}

// --- Widgets Hub Modal ---
function openWidgetsHub(tab = "presets") {
  hubTab = tab;
  $("#widgetsHubBackdrop").classList.add("open");
  renderWidgetsHub();
}

function closeWidgetsHub() {
  $("#widgetsHubBackdrop").classList.remove("open");
}

function renderWidgetsHub() {
  const activeId = state.activeProfile || "developer";
  const activePreset = DASHBOARD_PRESETS.find((p) => p.id === activeId) || DASHBOARD_PRESETS[1];
  const profile = getActiveProfile();

  $("#hubActiveProfilePill").textContent = `Currently using: ${activePreset.name}`;
  $$(".hub-nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.hubTab === hubTab));

  const content = $("#hubContent");

  if (hubTab === "presets") {
    $("#hubHeading").textContent = "Choose Your Dashboard";
    $("#hubSubheading").textContent = "Pick a ready-made setup and get a pre-selected widget layout. You can customize it anytime.";
    content.innerHTML = `${renderPresetsSection(activeId)}${renderAllWidgetsSection(profile.widgets)}`;
  } else if (hubTab === "all") {
    $("#hubHeading").textContent = "All Widgets";
    $("#hubSubheading").textContent = "Add any widget to your current dashboard. Mix and match across categories.";
    content.innerHTML = renderAllWidgetsSection(profile.widgets);
  } else if (hubTab === "my") {
    $("#hubHeading").textContent = `My Widgets (${activePreset.name})`;
    $("#hubSubheading").textContent = "Resize, reorder or remove widgets in your active profile.";
    content.innerHTML = `
      <div class="my-widgets-list">
        ${profile.widgets
          .map((id) => {
            const m = WIDGET_REGISTRY[id];
            if (!m) return "";
            const sz = profile.sizes?.[id] || m.defaultSize;
            return `
            <div class="my-widget-row">
              <span class="market-ico" style="background:${m.iconBg};color:${m.iconColor}">${m.iconSvg}</span>
              <div>
                <div class="market-name">${esc(m.name)}</div>
                <div class="muted">${esc(m.category)} · Size ${sz}</div>
              </div>
              <div class="my-widget-actions">
                <button class="w-mini-btn" data-resize-widget="${id}">Resize (${sz === "2x1" ? "1x1" : "2x1"})</button>
                <button class="danger" style="padding:6px 10px;font-size:11.5px" data-remove-widget="${id}">Remove</button>
              </div>
            </div>`;
          })
          .join("")}
      </div>`;
  } else if (hubTab === "layout") {
    $("#hubHeading").textContent = "Layout & Arrange";
    $("#hubSubheading").textContent = "Rearrange your dashboard or restore the default preset for this profile.";
    const arranging = document.body.classList.contains("arranging");
    content.innerHTML = `
      <div class="my-widget-row" style="margin-bottom:12px">
        <div>
          <div class="market-name">Drag &amp; Drop Arrange Mode</div>
          <div class="muted">Drag widgets on the dashboard to reorder and resize them.</div>
        </div>
        <div class="my-widget-actions">
          <button class="primary" id="hubToggleArrange">${arranging ? "Exit Arrange Mode" : "Enter Arrange Mode"}</button>
        </div>
      </div>
      <div class="my-widget-row">
        <div>
          <div class="market-name">Restore Default Preset (${esc(activePreset.name)})</div>
          <div class="muted">Resets only the ${esc(activePreset.name)} profile back to its ${activePreset.widgets.length} default widgets.</div>
        </div>
        <div class="my-widget-actions">
          <button class="danger" id="hubRestorePreset">Restore Default Preset</button>
        </div>
      </div>`;
  } else if (hubTab === "backup") {
    $("#hubHeading").textContent = "Backup & Sync";
    $("#hubSubheading").textContent = "Export or restore all your profile layouts and widget settings.";
    content.innerHTML = `
      <div class="my-widget-row">
        <div>
          <div class="market-name">Export Configuration</div>
          <div class="muted">Download your saved profiles, bookmarks, dock and widget data as JSON.</div>
        </div>
        <div class="my-widget-actions">
          <button class="primary" id="hubExportBtn">Download JSON</button>
        </div>
      </div>`;
  }
}

function renderPresetsSection(activeId) {
  return `
    <div class="preset-grid">
      ${DASHBOARD_PRESETS.map((p) => {
        const isCurrent = p.id === activeId;
        const previewIcons = p.widgets
          .slice(0, 5)
          .map((wid) => `<span class="preset-mini-ico" title="${esc(WIDGET_REGISTRY[wid]?.name || wid)}">${WIDGET_REGISTRY[wid]?.iconSvg || ""}</span>`)
          .join("");
        return `
        <div class="preset-card ${isCurrent ? "active" : ""}">
          <div>
            <div class="preset-top">
              <span class="preset-ico-wrap">${p.iconSvg}</span>
              <span class="preset-count">${p.widgets.length} Widgets</span>
            </div>
            <div class="preset-title">${esc(p.name)}</div>
            <div class="preset-desc">${esc(p.description)}</div>
            <div class="preset-preview">${p.widgets.slice(0, 4).map((wid) => `<span class="preset-mini-ico" title="${esc(WIDGET_REGISTRY[wid]?.name || wid)}">${WIDGET_REGISTRY[wid]?.iconSvg || ""}</span>`).join("")}</div>
          </div>
          <button class="preset-btn" data-apply-preset="${p.id}">
            ${isCurrent ? "✓ Current Dashboard" : "Apply Dashboard"}
          </button>
        </div>`;
      }).join("")}
    </div>`;
}

function renderAllWidgetsSection(activeWidgets) {
  const q = hubSearch.trim().toLowerCase();
  const filtered = Object.values(WIDGET_REGISTRY).filter((w) => {
    const matchCat = hubCategory === "All" || w.category === hubCategory;
    const matchQ = !q || w.name.toLowerCase().includes(q) || w.description.toLowerCase().includes(q) || w.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return `
    <div class="hub-divider"></div>
    <div class="hub-section-head">
      <div>
        <h3>All Widgets</h3>
        <p>Add any widget to your dashboard. Mix and match based on your needs.</p>
      </div>
      <div class="hub-controls">
        <label class="hub-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input id="hubSearchInput" placeholder="Search widgets..." value="${esc(hubSearch)}">
        </label>
        <select class="hub-select" id="hubCatSelect">
          <option value="All" ${hubCategory === "All" ? "selected" : ""}>All Categories</option>
          ${WIDGET_CATEGORIES.map((c) => `<option value="${c}" ${hubCategory === c ? "selected" : ""}>${c}</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="cat-pills">
      ${["All", ...WIDGET_CATEGORIES].map((c) => `<button class="cat-pill ${hubCategory === c ? "active" : ""}" data-hub-cat="${c}">${esc(c)}</button>`).join("")}
    </div>
    <div class="market-grid">
      ${filtered
        .map((w) => {
          const added = activeWidgets.includes(w.id);
          return `
          <div class="market-card" data-preview-widget="${w.id}">
            <span class="market-ico" style="background:${w.iconBg};color:${w.iconColor}">${w.iconSvg}</span>
            <div class="market-meta">
              <div class="market-title-row">
                <span class="market-name">${esc(w.name)}</span>
                <span class="market-cat">${esc(w.category)}</span>
              </div>
              <div class="market-desc">${esc(w.description)}</div>
            </div>
            <button class="market-btn ${added ? "added" : ""}" data-toggle-market-widget="${w.id}">
              ${added ? "✓ Added" : "+ Add"}
            </button>
          </div>`;
        })
        .join("")}
    </div>`;
}
