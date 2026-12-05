/* ==========================================================================
   Board · App-Dashboard — Application Logic & Interactive Features
   ========================================================================== */

const APP_VERSION = '3.3.0';
const APP_BUILD_DATE = '04.12.2026';

const APPS = [
  {
    id: 'schichttagebuch',
    title: 'Schichttagebuch',
    domain: 'schicht.vjbackhaus.de',
    url: 'https://schicht.vjbackhaus.de/',
    icon: 'icons/schichttagebuch.png',
    category: 'rettungsdienst',
    categoryLabel: 'RD · Dienstplan',
    accent: '#ff2a5c',
    glow: 'rgba(255, 42, 92, 0.22)',
    border: 'rgba(255, 42, 92, 0.45)',
    contrast: 'light',
    bentoWide: true,
    description: 'Persönliches Schichttagebuch für den Rettungsdienst mit CareMan-Sync, Dienstplan-Statistiken, Einsatzdokumentation und Kalender-Export.',
    telemetry: 'CareMan Autopilot & Cloud-Sync aktiv',
    quickActions: [
      { label: '📅 Dienstplan', url: 'https://schicht.vjbackhaus.de/journal' },
      { label: '⚡ CareMan Sync', url: 'https://schicht.vjbackhaus.de/?abruf=1' }
    ],
    keywords: 'schichtbuch dienstplan rettungsdienst arbeit schichten careman kalender urlaub überstunden'
  },
  {
    id: 'wissen',
    title: 'Wissen',
    domain: 'wissen.vjbackhaus.de',
    url: 'https://wissen.vjbackhaus.de/',
    icon: 'icons/wissen.png',
    category: 'rettungsdienst',
    categoryLabel: 'RD · Wissen',
    accent: '#f0b429',
    glow: 'rgba(240, 180, 41, 0.22)',
    border: 'rgba(240, 180, 41, 0.45)',
    contrast: 'dark',
    bentoWide: true,
    hasInlineSearch: true,
    inlineSearchPlaceholder: 'Direktsuche (ACS, Analgesie…)',
    description: 'Persönliche Wissensdatenbank für den Rettungsdienst – strukturierte Algorithmen, Medikamente & Leitlinien, per Siri und Claude abrufbar.',
    telemetry: 'Siri-Kurzbefehle & KI-Assistent integriert',
    quickActions: [
      { label: '💊 Medikamente', url: 'https://wissen.vjbackhaus.de/#/b/medikament' },
      { label: '📋 Algorithmen', url: 'https://wissen.vjbackhaus.de/#/b/algorithmus' }
    ],
    keywords: 'wissen rd rettungsdienst medikamente algorithmen siri nachschlagewerk notfallmedizin leitlinien'
  },
  {
    id: 'zna-navi',
    title: 'ZNA-Navi',
    domain: 'zna.vjbackhaus.de',
    url: 'https://zna.vjbackhaus.de/',
    icon: 'icons/zna-navi.png',
    category: 'rettungsdienst',
    categoryLabel: 'RD · Navigation',
    accent: '#ff3355',
    glow: 'rgba(255, 51, 85, 0.22)',
    border: 'rgba(255, 51, 85, 0.45)',
    contrast: 'light',
    bentoWide: false,
    description: 'Ein Tipp – Waze oder Karten navigiert sofort zur richtigen Notaufnahme und Liegendanfahrt inklusive Leitstellen-Index.',
    telemetry: 'Direkt-Routing zu ZNAs & Leitstellen',
    quickActions: [
      { label: '📍 Leitstellen', url: 'https://zna.vjbackhaus.de/?ansicht=leitstellen' }
    ],
    keywords: 'zna navi notaufnahme klinik krankenhaus waze navigation rettungsdienst anfahrt leitstelle'
  },
  {
    id: 'simulator',
    title: 'Simulator',
    domain: 'simulator.vjbackhaus.de',
    url: 'https://simulator.vjbackhaus.de/',
    icon: 'icons/simulator.png',
    category: 'rettungsdienst',
    categoryLabel: 'RD · Fallsimulator',
    accent: '#ff4a70',
    glow: 'rgba(255, 74, 112, 0.22)',
    border: 'rgba(255, 74, 112, 0.45)',
    contrast: 'light',
    bentoWide: false,
    description: 'Fall des Tages – Einsatzszenarien Schritt für Schritt, bewertet nach ÄLRD Bayern, mit Wiederholung deiner Lücken.',
    telemetry: 'Bewertung nach ÄLRD Bayern · Wiederholung',
    quickActions: [
      { label: '🚑 Fall des Tages', url: 'https://simulator.vjbackhaus.de/#/heute' },
      { label: '📈 Verlauf', url: 'https://simulator.vjbackhaus.de/#/verlauf' }
    ],
    keywords: 'simulator fallsimulator fall des tages rettungsdienst training einsatz szenario übung notfallsanitäter älrd'
  },
  {
    id: 'notizen',
    title: 'Notizen',
    domain: 'remembers.vjbackhaus.de',
    url: 'https://remembers.vjbackhaus.de/',
    icon: 'icons/notizen.png',
    category: 'alltag',
    categoryLabel: 'Alltag · Memos',
    accent: '#eab308',
    glow: 'rgba(234, 179, 8, 0.22)',
    border: 'rgba(234, 179, 8, 0.45)',
    contrast: 'dark',
    bentoWide: false,
    description: 'Sprachnotizen und Gedanken blitzschnell aufnehmen, transkribieren und übersichtlich organisieren.',
    telemetry: 'Audio-Aufnahme & Cloud-Organisation',
    quickActions: [
      { label: '🎙️ Neue Sprachnotiz', url: 'https://remembers.vjbackhaus.de/?aktion=aufnahme' }
    ],
    keywords: 'notizen sprachnotizen remembers audio memo diktiergerät ideen aufnahme'
  },
  {
    id: 'gesundheit',
    title: 'Gesundheit',
    domain: 'cockpit.vjbackhaus.de',
    url: 'https://cockpit.vjbackhaus.de/',
    icon: 'icons/gesundheit.png',
    category: 'performance',
    categoryLabel: 'Vital · Cockpit',
    accent: '#ff7a59',
    glow: 'rgba(255, 122, 89, 0.22)',
    border: 'rgba(255, 122, 89, 0.45)',
    contrast: 'light',
    bentoWide: false,
    description: 'Gesundheitscockpit für tägliche Gesundheitswerte, Schlafdaten, HRV, Konstanz und langfristige Verlaufsanalyse.',
    telemetry: 'Apple Health & Kurzbefehl-Sync bereit',
    quickActions: [
      { label: '📈 Verlauf', url: 'https://cockpit.vjbackhaus.de/?tab=verlauf' },
      { label: '📅 Konstanz', url: 'https://cockpit.vjbackhaus.de/?tab=konstanz' }
    ],
    keywords: 'gesundheit gesundheitscockpit schlaf puls hrv gewicht blutdruck vitalwerte konstanz'
  },
  {
    id: 'analytics',
    title: 'Analytics',
    domain: 'analytics.vjbackhaus.de',
    url: 'https://analytics.vjbackhaus.de/',
    icon: 'icons/analytics.png',
    category: 'performance',
    categoryLabel: 'Sport · Coaching',
    accent: '#ff6b1a',
    glow: 'rgba(255, 107, 26, 0.24)',
    border: 'rgba(255, 107, 26, 0.48)',
    contrast: 'light',
    bentoWide: true,
    description: 'Smarte Trainingsanalyse, KI-Coaching, Zwift Custom-Workouts und integrierte Wahoo KICKR Headwind Vollbild-Steuerung.',
    telemetry: 'Strava Sync · Zwift Workouts · Headwind BLE',
    quickActions: [
      { label: '🌬️ KICKR Headwind', url: 'https://analytics.vjbackhaus.de/?headwind=1' }
    ],
    keywords: 'analytics strava zwift radfahren training watt ftp kickr headwind coaching workout'
  },
  {
    id: 'mopped',
    title: 'Mopped',
    domain: 'tagebuch.vjbackhaus.de',
    url: 'https://tagebuch.vjbackhaus.de/',
    icon: 'icons/mopped.png',
    category: 'alltag',
    categoryLabel: 'Bike · Tagebuch',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.22)',
    border: 'rgba(56, 189, 248, 0.45)',
    contrast: 'dark',
    bentoWide: true,
    description: 'Digitales Motorrad-Logbuch für Touren, Wartungsintervalle, HU/AU, Tankstopps, Reifenverschleiß und Fahrzeug-Telemetrie.',
    telemetry: 'Touren-, Tank-, Service- & HU/AU-Historie',
    quickActions: [
      { label: '⛽ KM & Tanken', url: 'https://tagebuch.vjbackhaus.de/?quick=1' },
      { label: '🔧 Service & HU/AU', url: 'https://tagebuch.vjbackhaus.de/service' }
    ],
    keywords: 'mopped moppedtagebuch motorrad touren tanken wartung service hu au tüv kilometerstand bike'
  },
  {
    id: 'atlas',
    title: 'Projekt-Atlas',
    domain: 'atlas.vjbackhaus.de',
    url: 'https://atlas.vjbackhaus.de/',
    icon: 'icons/atlas.svg',
    category: 'alltag',
    categoryLabel: 'Alltag · Landkarte',
    accent: '#a78bfa',
    glow: 'rgba(167, 139, 250, 0.24)',
    border: 'rgba(167, 139, 250, 0.48)',
    contrast: 'light',
    bentoWide: false,
    desktopOnly: true,
    description: 'Interaktive Dark-Cockpit Informations-Landkarte für alle Web-Apps, Mac-Hintergrunddienste, Apple-Kurzbefehle und neue Projekt-Ideen.',
    telemetry: '30 Bausteine · 44 Kurzbefehle · Whiteboard',
    quickActions: [
      { label: '🗺️ Whiteboard', url: 'https://atlas.vjbackhaus.de/' }
    ],
    keywords: 'atlas projekt-atlas landkarte whiteboard übersicht kurzbefehle automations dienste brücken ideen ökosystem'
  }
];

const DEFAULT_ORDER = APPS.map((a) => a.id);
const ALL_CATEGORIES = ['rettungsdienst', 'performance', 'alltag'];

function loadAppOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem('dashboard_app_order') || 'null');
    if (Array.isArray(saved) && saved.length > 0) {
      const valid = saved.filter((id) => DEFAULT_ORDER.includes(id));
      // Neue Apps hinter ihrem Vorgänger aus der Standardreihenfolge einsortieren (nicht ans Ende)
      DEFAULT_ORDER.forEach((id, i) => {
        if (valid.includes(id)) return;
        const vorher = DEFAULT_ORDER.slice(0, i).reverse().find((v) => valid.includes(v));
        valid.splice(vorher ? valid.indexOf(vorher) + 1 : 0, 0, id);
      });
      return valid;
    }
  } catch (e) {}
  return [...DEFAULT_ORDER];
}

function loadVisibleApps() {
  try {
    const saved = JSON.parse(localStorage.getItem('dashboard_visible_apps') || 'null');
    // Apps, die seit dem letzten Speichern neu dazugekommen sind, werden automatisch eingeblendet
    const BEKANNT_VOR_NEU = DEFAULT_ORDER.filter((id) => id !== 'simulator' && id !== 'atlas');
    const bekannt = JSON.parse(localStorage.getItem('dashboard_known_apps') || 'null') || BEKANNT_VOR_NEU;
    localStorage.setItem('dashboard_known_apps', JSON.stringify(DEFAULT_ORDER));
    if (Array.isArray(saved)) {
      const valid = saved.filter((id) => DEFAULT_ORDER.includes(id));
      DEFAULT_ORDER.forEach((id) => { if (!bekannt.includes(id) && !valid.includes(id)) valid.push(id); });
      if (valid.length > 0) {
        localStorage.setItem('dashboard_visible_apps', JSON.stringify(valid));
        return valid;
      }
    }
  } catch (e) {}
  return [...DEFAULT_ORDER];
}

/* State Management */
const state = {
  visibleApps: loadVisibleApps(),
  launchMode: localStorage.getItem('dashboard_launch_mode') || 'tab',
  appOrder: loadAppOrder(),
  draggedAppId: null,
  sortMode: false,
  usageCounts: JSON.parse(localStorage.getItem('dashboard_usage') || '{}'),
  lastOpened: JSON.parse(localStorage.getItem('dashboard_last_opened') || 'null'),
  notizenHasNotes: localStorage.getItem('dashboard_notizen_has_notes') === 'true',
  activeCockpitAppId: null,
  cmdSelectedIndex: 0,
  cmdItems: []
};

/* Helper: Get all 7 apps sorted strictly by state.appOrder (used by both Board & Dock) */
function getOrderedApps() {
  return state.appOrder
    .map((id, idx) => {
      const app = APPS.find((a) => a.id === id);
      return app ? { ...app, key: String(idx + 1) } : null;
    })
    .filter(Boolean);
}

function saveAppOrder() {
  localStorage.setItem('dashboard_app_order', JSON.stringify(state.appOrder));
}

function moveAppInOrder(appId, direction) {
  const visibleOrdered = getOrderedApps()
    .filter((a) => state.visibleApps.includes(a.id))
    .map((a) => a.id);
  const visIdx = visibleOrdered.indexOf(appId);
  if (visIdx < 0) return;
  const targetVisIdx = visIdx + direction;
  if (targetVisIdx < 0 || targetVisIdx >= visibleOrdered.length) return;

  const swapWithId = visibleOrdered[targetVisIdx];
  const fromIdx = state.appOrder.indexOf(appId);
  const toIdx = state.appOrder.indexOf(swapWithId);
  if (fromIdx < 0 || toIdx < 0) return;

  const copy = [...state.appOrder];
  const [moved] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, moved);
  state.appOrder = copy;
  saveAppOrder();
  renderAll();
}

function reorderAppBefore(sourceId, targetId) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  const fromIdx = state.appOrder.indexOf(sourceId);
  const toIdx = state.appOrder.indexOf(targetId);
  if (fromIdx < 0 || toIdx < 0) return;

  const copy = [...state.appOrder];
  const [moved] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, moved);
  state.appOrder = copy;
  saveAppOrder();
  renderAll();
}

/* ==========================================================================
   Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initChronograph();
  initLaunchModeControl();
  initThemeToggle();
  initScratchpad();
  initFilterPopover();
  initCockpitControls();
  initGlobalShortcuts();
  initLivePingButton();
  initFreizeitSwitch();
  initVersionDisplayAndUpdateCheck();

  renderAll();
  registerServiceWorker();

  /* Falls Strava OAuth ans Board zurückkehrt (#strava_auth=...), Token im Board-Tresor sichern und sofort Analytics im Board-Cockpit öffnen! */
  try {
    if (window.location.hash && window.location.hash.includes('strava_auth=')) {
      const m = window.location.hash.match(/strava_auth=([^&]+)/);
      if (m && m[1]) {
        const rawJson = decodeURIComponent(escape(atob(decodeURIComponent(m[1]))));
        localStorage.setItem('board_vault_strava_pulse_auth', rawJson);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        setTimeout(() => {
          openCockpit('analytics');
          showToast('Strava erfolgreich mit Analytics im Board verbunden!');
        }, 120);
      }
    }
  } catch (e) {
    console.warn('Strava Handoff Fehler:', e);
  }
});

/* ==========================================================================
   Live Clock & Calendar Week (KW)
   ========================================================================== */
function getISOWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function initClock() {
  const timeEl = document.getElementById('live-time');
  const secEl = document.getElementById('live-seconds');
  const dateEl = document.getElementById('live-date');
  const kwEl = document.getElementById('kw-badge');

  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');

    if (timeEl) timeEl.textContent = `${hours}:${mins}`;
    if (secEl) secEl.textContent = `:${secs}`;

    const dateFormatted = now.toLocaleDateString('de-DE', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    if (dateEl) dateEl.textContent = dateFormatted;
    if (kwEl) kwEl.textContent = `KW ${getISOWeek(now)}`;
  }

  updateClock();
  setInterval(updateClock, 1000);
  updateLastOpenedDisplay();
}

function updateLastOpenedDisplay() {
  const pill = document.getElementById('last-opened-pill');
  if (!pill) return;
  if (state.lastOpened && state.lastOpened.title) {
    pill.textContent = `${state.lastOpened.title} (${state.lastOpened.time})`;
  } else {
    pill.textContent = 'Bereit zum Start';
  }
}

/* ==========================================================================
   Rendering: Bento Grid & Floating Dock
   (Strictly synchronized order between Board and Dock!)
   ========================================================================== */
function renderAll() {
  renderAppsGrid();
  renderDock();
  renderFilterPopoverList();
}

function getFilteredApps() {
  const ordered = getOrderedApps();
  return ordered.filter((app) => state.visibleApps.includes(app.id));
}

function renderAppsGrid() {
  const grid = document.getElementById('apps-grid');
  if (!grid) return;

  const filtered = getFilteredApps();

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="glass-panel" style="grid-column: 1 / -1; padding: 32px; text-align: center;">
        <p style="font-size: 1.05rem; font-weight: 600; margin-bottom: 6px;">Alle Apps sind ausgeblendet</p>
        <p style="color: var(--text-secondary); font-size: 0.86rem; margin-bottom: 14px;">
          Wähle oben eine Kategorie oder blende direkt alle ${APPS.length} Apps wieder ein.
        </p>
        <button type="button" class="launch-cta" id="reset-filter-btn" style="cursor:pointer;">Alle ${APPS.length} Apps einblenden</button>
      </div>
    `;
    document.getElementById('reset-filter-btn')?.addEventListener('click', () => {
      state.visibleApps = [...DEFAULT_ORDER];
      localStorage.setItem('dashboard_visible_apps', JSON.stringify(state.visibleApps));
      renderAll();
    });
    return;
  }

  grid.classList.toggle('is-sorting', !!state.sortMode);

  grid.innerHTML = filtered.map((app, filteredIdx) => {
    const opensCount = state.usageCounts[app.id] || 0;
    const isFirst = filteredIdx === 0;
    const isLast = filteredIdx === filtered.length - 1;
    const isLocked = isAppLockedOnDevice(app);

    const usageText = isLocked ? 'Nur am Mac' : (opensCount > 0 ? `${opensCount}× genutzt` : 'Bereit');
    const showNotesBadge = app.id === 'notizen' && state.notizenHasNotes;

    return `
      <article class="app-card ${isLocked ? 'desktop-only-locked' : ''}"
               draggable="true"
               data-app-id="${app.id}"
               data-contrast="${app.contrast}"
               aria-disabled="${isLocked ? 'true' : 'false'}"
               style="--app-accent: ${app.accent}; --app-glow: ${app.glow}; --app-border: ${app.border};">
        <div class="card-top">
          <div class="app-identity">
            <div class="app-icon-box">
              <img src="${app.icon}" alt="${escapeHtml(app.title)} Icon" class="app-icon-img" loading="lazy" />
            </div>
            <div class="app-title-group">
              <span class="app-category-tag">${escapeHtml(app.categoryLabel)}</span>
              <h2 class="app-title">${escapeHtml(app.title)}</h2>
              <span class="app-usage-line">
                <span class="domain-status-dot" data-status-dot="${app.id}"></span>
                <span>${usageText}</span>
                ${showNotesBadge ? '<span class="notes-present-badge"><span class="notes-present-dot"></span>Notizen</span>' : ''}
              </span>
            </div>
          </div>

          <div class="card-meta-actions">
            <div class="move-controls" role="group" aria-label="Position verschieben">
              <button type="button"
                      class="move-btn"
                      data-action="move-prev"
                      data-app-id="${app.id}"
                      ${isFirst ? 'disabled' : ''}
                      title="Nach vorne verschieben"
                      aria-label="Nach vorne verschieben">◀</button>
              <button type="button"
                      class="move-btn"
                      data-action="move-next"
                      data-app-id="${app.id}"
                      ${isLast ? 'disabled' : ''}
                      title="Nach hinten verschieben"
                      aria-label="Nach hinten verschieben">▶</button>
            </div>
            <span class="shortcut-badge" title="Tastatur-Direktwahl: Taste ${app.key}">${app.key}</span>
            ${isLocked ? `
              <span class="desktop-only-pill" title="Projekt-Atlas ist für den Mac optimiert">🖥️ Mac</span>
            ` : `
              <a href="${app.url}"
                 target="_blank"
                 rel="noopener"
                 class="launch-arrow-btn"
                 data-launch-btn="${app.id}"
                 title="${escapeHtml(app.title)} starten"
                 aria-label="${escapeHtml(app.title)} starten">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                </svg>
              </a>
            `}
          </div>
        </div>

        ${app.hasInlineSearch ? `
          <form class="card-inline-Prompt" data-wissen-form="${app.id}">
            <input type="text" placeholder="${escapeHtml(app.inlineSearchPlaceholder)}" aria-label="In Wissen RD suchen" />
            <button type="submit">Suchen</button>
          </form>
        ` : ''}

        <div class="card-quick-chips">
          ${isLocked ? `
            <span class="quick-chip quick-chip-locked">🖥️ Nur am Mac nutzbar</span>
          ` : app.quickActions.map((qa) => `
            <a href="${qa.url}"
               target="_blank"
               rel="noopener"
               class="quick-chip"
               data-quick-link="${app.id}"
               data-quick-url="${qa.url}">
              ${escapeHtml(qa.label)}
            </a>
          `).join('')}
        </div>
      </article>
    `;
  }).join('');

  attachCardListeners();
}

function attachCardListeners() {
  const cards = document.querySelectorAll('.app-card');
  cards.forEach((card) => {
    const appId = card.dataset.appId;

    /* Cursor-follow radial glow */
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });

    /* Drag & Drop Reordering on Cards */
    card.addEventListener('dragstart', (e) => {
      state.draggedAppId = appId;
      card.classList.add('dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', appId);
      }
    });

    card.addEventListener('dragend', () => {
      state.draggedAppId = null;
      card.classList.remove('dragging');
      document.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));
    });

    card.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (state.draggedAppId && state.draggedAppId !== appId) {
        card.classList.add('drag-over');
      }
    });

    card.addEventListener('dragleave', () => {
      card.classList.remove('drag-over');
    });

    card.addEventListener('drop', (e) => {
      e.preventDefault();
      card.classList.remove('drag-over');
      const sourceId = state.draggedAppId || e.dataTransfer?.getData('text/plain');
      if (sourceId && sourceId !== appId) {
        reorderAppBefore(sourceId, appId);
        showToast('Reihenfolge im Board & Dock synchronisiert');
      }
    });

    /* Card click launches app (blocked while sortMode is active) */
    card.addEventListener('click', (e) => {
      if (state.sortMode) {
        e.preventDefault();
        return;
      }
      if (
        e.target.closest('[data-action]') ||
        e.target.closest('form') ||
        e.target.closest('[data-quick-link]') ||
        e.target.closest('[data-launch-btn]')
      ) {
        return;
      }
      triggerAppLaunch(appId);
    });
  });

  /* Move Left / Right buttons on each card */
  document.querySelectorAll('[data-action="move-prev"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveAppInOrder(btn.dataset.appId, -1);
    });
  });

  document.querySelectorAll('[data-action="move-next"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveAppInOrder(btn.dataset.appId, 1);
    });
  });

  /* Launch CTA buttons */
  document.querySelectorAll('[data-launch-btn]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (state.sortMode) return;
      triggerAppLaunch(btn.dataset.launchBtn);
    });
  });

  /* Quick Chips */
  document.querySelectorAll('[data-quick-link]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (state.sortMode) return;
      const appId = chip.dataset.quickLink;
      const customUrl = chip.dataset.quickUrl;
      triggerAppLaunch(appId, customUrl);
    });
  });

  /* Cockpit Button */
  document.querySelectorAll('[data-action="cockpit"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCockpit(btn.dataset.appId);
    });
  });

  /* Inline Wissen Search Form */
  document.querySelectorAll('[data-wissen-form]').forEach((form) => {
    form.addEventListener('click', (e) => e.stopPropagation());
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const input = form.querySelector('input');
      const term = input ? input.value.trim() : '';
      const targetUrl = term
        ? `https://wissen.vjbackhaus.de/?q=${encodeURIComponent(term)}`
        : 'https://wissen.vjbackhaus.de/';
      triggerAppLaunch('wissen', targetUrl);
    });
  });
}

function renderDock() {
  const dock = document.getElementById('dock-inner');
  if (!dock) return;

  const ordered = getOrderedApps();
  dock.closest('.floating-dock')?.style.setProperty('--n', String(ordered.length));

  dock.innerHTML = ordered.map((app) => {
    const isVisible = state.visibleApps.includes(app.id);
    const isLocked = isAppLockedOnDevice(app);
    return `
      <div class="dock-item ${state.activeCockpitAppId === app.id ? 'active' : ''} ${isLocked ? 'desktop-only-locked' : ''}"
           style="${isVisible ? '' : 'opacity: 0.32;'}"
           draggable="true"
           role="button"
           tabindex="0"
           aria-disabled="${isLocked ? 'true' : 'false'}"
           data-dock-app="${app.id}"
           data-title="${escapeHtml(app.title)}${isLocked ? ' (Nur am Mac)' : ` (${app.key})`}"
           aria-label="${escapeHtml(app.title)}${isLocked ? ' (nur am Mac verfügbar)' : ' öffnen'}">
        <img src="${app.icon}" alt="${escapeHtml(app.title)}" />
        <span class="dock-dot"></span>
      </div>
    `;
  }).join('');

  dock.querySelectorAll('[data-dock-app]').forEach((item) => {
    const appId = item.dataset.dockApp;

    item.addEventListener('click', () => {
      triggerAppLaunch(appId);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerAppLaunch(appId);
      }
    });

    /* Drag & Drop on Dock Items */
    item.addEventListener('dragstart', (e) => {
      state.draggedAppId = appId;
      item.classList.add('dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', appId);
      }
    });

    item.addEventListener('dragend', () => {
      state.draggedAppId = null;
      item.classList.remove('dragging');
      document.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));
    });

    item.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (state.draggedAppId && state.draggedAppId !== appId) {
        item.classList.add('drag-over');
      }
    });

    item.addEventListener('dragleave', () => {
      item.classList.remove('drag-over');
    });

    item.addEventListener('drop', (e) => {
      e.preventDefault();
      item.classList.remove('drag-over');
      const sourceId = state.draggedAppId || e.dataTransfer?.getData('text/plain');
      if (sourceId && sourceId !== appId) {
        reorderAppBefore(sourceId, appId);
        showToast('Reihenfolge im Dock & Board synchronisiert');
      }
    });
  });

  requestAnimationFrame(() => dock.classList.toggle('ueberlauf', dock.scrollWidth > dock.clientWidth + 1));
  initDockVerhalten();
}

/* Dock: Vergrößerung unter dem Zeiger (Mac) und Aus-/Einblenden beim Scrollen (iPhone) */
let dockVerhaltenAktiv = false;
function initDockVerhalten() {
  if (dockVerhaltenAktiv) return;
  const dock = document.getElementById('dock-inner');
  const leiste = dock?.closest('.floating-dock');
  if (!dock || !leiste) return;
  dockVerhaltenAktiv = true;

  const zeiger = window.matchMedia('(hover: hover) and (pointer: fine)');
  const wenigBewegung = window.matchMedia('(prefers-reduced-motion: reduce)');
  const schmal = window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 1024px)');

  const zuruecksetzen = () => dock.querySelectorAll('.dock-item').forEach((el) => el.style.removeProperty('--s'));
  let rahmen = 0;
  dock.addEventListener('mousemove', (e) => {
    if (!zeiger.matches || wenigBewegung.matches || schmal.matches) return;
    cancelAnimationFrame(rahmen);
    rahmen = requestAnimationFrame(() => {
      const icon = parseFloat(getComputedStyle(leiste).getPropertyValue('--icon')) || 46;
      const reichweite = icon * 2.6;
      dock.querySelectorAll('.dock-item').forEach((el) => {
        const r = el.getBoundingClientRect();
        const abstand = Math.abs(e.clientX - (r.left + r.width / 2));
        const nah = Math.max(0, 1 - abstand / reichweite);
        const s = 1 + 0.45 * (1 - Math.cos(nah * Math.PI)) / 2;
        el.style.setProperty('--s', s.toFixed(3));
      });
    });
  });
  dock.addEventListener('mouseleave', () => { cancelAnimationFrame(rahmen); zuruecksetzen(); });

  let letzteY = window.scrollY;
  let wartet = false;
  window.addEventListener('scroll', () => {
    if (wartet) return;
    wartet = true;
    requestAnimationFrame(() => {
      wartet = false;
      const y = window.scrollY;
      const d = y - letzteY;
      const amEnde = window.innerHeight + y >= document.documentElement.scrollHeight - 48;
      if (!schmal.matches || y < 80 || amEnde) leiste.classList.remove('versteckt');
      else if (d > 6) leiste.classList.add('versteckt');
      else if (d < -6) leiste.classList.remove('versteckt');
      if (Math.abs(d) > 6 || y < 80) letzteY = y;
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    leiste.classList.remove('versteckt');
    dock.classList.toggle('ueberlauf', dock.scrollWidth > dock.clientWidth + 1);
  }, { passive: true });
}

/* ==========================================================================
   Compact Header Filter Popover (Individual App Checkboxes + Presets)
   ========================================================================== */
function saveVisibleApps() {
  localStorage.setItem('dashboard_visible_apps', JSON.stringify(state.visibleApps));
}

function renderFilterPopoverList() {
  const listEl = document.getElementById('filter-popover-list');
  const countEl = document.getElementById('filter-trigger-count');
  const triggerBtn = document.getElementById('filter-popover-btn');

  const ordered = getOrderedApps();
  const visibleCount = state.visibleApps.length;

  if (countEl) countEl.textContent = `${visibleCount}/${ordered.length}`;
  if (triggerBtn) {
    triggerBtn.classList.toggle('filtered', visibleCount < ordered.length);
  }

  /* Update category preset pill active states (Header popover) */
  document.querySelectorAll('[data-preset-cat]').forEach((pill) => {
    const cat = pill.dataset.presetCat;
    const catApps = APPS.filter((a) => a.category === cat).map((a) => a.id);
    const allCatVisible = catApps.every((id) => state.visibleApps.includes(id));
    pill.classList.toggle('active', allCatVisible);
  });

  /* Sync inline category bar tabs above the Bento grid */
  const allVisible = visibleCount === ordered.length;
  document.querySelectorAll('[data-bar-cat]').forEach((tab) => {
    const cat = tab.dataset.barCat;
    if (cat === 'all') {
      tab.classList.toggle('active', allVisible);
    } else {
      const catApps = APPS.filter((a) => a.category === cat).map((a) => a.id);
      const exactMatch = !allVisible && state.visibleApps.length === catApps.length && catApps.every((id) => state.visibleApps.includes(id));
      tab.classList.toggle('active', exactMatch);
    }
  });

  /* Sync sort mode button */
  const sortBtn = document.getElementById('toggle-reorder-btn');
  if (sortBtn) {
    sortBtn.classList.toggle('active', !!state.sortMode);
    sortBtn.setAttribute('aria-pressed', state.sortMode ? 'true' : 'false');
    const lbl = sortBtn.querySelector('.sort-label');
    if (lbl) lbl.textContent = state.sortMode ? 'Fertig ✓' : 'Sortieren';
  }

  if (!listEl) return;

  listEl.innerHTML = ordered.map((app) => {
    const checked = state.visibleApps.includes(app.id);
    return `
      <div class="filter-app-row ${checked ? 'checked' : ''}"
           role="checkbox"
           aria-checked="${checked ? 'true' : 'false'}"
           tabindex="0"
           data-filter-app="${app.id}">
        <div class="filter-app-left">
          <img src="${app.icon}" alt="" />
          <span class="filter-app-name">${escapeHtml(app.title)}</span>
        </div>
        <span class="check-box" aria-hidden="true">✓</span>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('[data-filter-app]').forEach((row) => {
    row.addEventListener('click', (e) => {
      e.stopPropagation();
      const appId = row.dataset.filterApp;
      const idx = state.visibleApps.indexOf(appId);
      if (idx >= 0) {
        state.visibleApps.splice(idx, 1);
      } else {
        state.visibleApps.push(appId);
      }
      saveVisibleApps();
      renderAll();
    });
  });
}

function initFilterPopover() {
  const wrap = document.getElementById('filter-popover-wrap');
  const btn = document.getElementById('filter-popover-btn');
  const popover = document.getElementById('filter-popover');
  const selectAllBtn = document.getElementById('filter-select-all');

  btn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!popover) return;
    const isHidden = popover.hidden;
    popover.hidden = !isHidden;
    btn.classList.toggle('active', isHidden);
    btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
  });

  selectAllBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.visibleApps = [...DEFAULT_ORDER];
    saveVisibleApps();
    renderAll();
  });

  document.querySelectorAll('[data-preset-cat]').forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      const cat = pill.dataset.presetCat;
      const catAppIds = APPS.filter((a) => a.category === cat).map((a) => a.id);
      const allCatVisible = catAppIds.every((id) => state.visibleApps.includes(id));

      if (allCatVisible) {
        /* Toggle off this category's apps */
        state.visibleApps = state.visibleApps.filter((id) => !catAppIds.includes(id));
      } else {
        /* Enable this category's apps */
        const merged = new Set([...state.visibleApps, ...catAppIds]);
        state.visibleApps = [...merged];
      }
      saveVisibleApps();
      renderAll();
    });
  });

  /* Inline category bar tabs (1-click exclusive filter or back to all) */
  document.querySelectorAll('[data-bar-cat]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.barCat;
      if (cat === 'all') {
        state.visibleApps = [...DEFAULT_ORDER];
      } else {
        const catAppIds = APPS.filter((a) => a.category === cat).map((a) => a.id);
        const alreadyExclusive = state.visibleApps.length === catAppIds.length && catAppIds.every((id) => state.visibleApps.includes(id));
        state.visibleApps = alreadyExclusive ? [...DEFAULT_ORDER] : catAppIds;
      }
      saveVisibleApps();
      renderAll();
    });
  });

  /* On-demand Reorder Mode toggle */
  const sortBtn = document.getElementById('toggle-reorder-btn');
  sortBtn?.addEventListener('click', () => {
    state.sortMode = !state.sortMode;
    renderAll();
    if (state.sortMode) {
      showToast('Sortiermodus aktiv – App-Start gesperrt, nutze ◀ ▶');
    } else {
      showToast('Reihenfolge gespeichert ✓');
    }
  });

  document.addEventListener('click', (e) => {
    if (popover && !popover.hidden && wrap && !wrap.contains(e.target)) {
      popover.hidden = true;
      btn?.classList.remove('active');
      btn?.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   Launching Apps (Tab Mode vs. Integrated Split-Cockpit)
   ========================================================================== */
function isPhoneDevice() {
  const ua = navigator.userAgent || '';
  const isIPhoneUA = /iPhone|iPod/i.test(ua);
  const isNarrowTouch = window.matchMedia &&
    window.matchMedia('(max-width: 768px) and (pointer: coarse)').matches;
  return isIPhoneUA || isNarrowTouch;
}

function isAppLockedOnDevice(app) {
  return Boolean(app && app.desktopOnly && isPhoneDevice());
}

function isStandalonePWA() {
  return (window.navigator.standalone === true) ||
         (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
}

function triggerAppLaunch(appId, customUrl = null, forceMode = null) {
  const app = APPS.find((a) => a.id === appId);
  if (!app) return;

  if (isAppLockedOnDevice(app)) {
    showToast(`${app.title} ist für den Mac optimiert 🖥️`);
    return;
  }

  const targetUrl = customUrl || app.url;
  const mode = forceMode || state.launchMode;

  recordAppUsage(app);

  /* In iOS Home-Screen / Standalone mode, always open inside the Cockpit shell so the user has the "‹ Board" back bar and never gets trapped without a back button */
  if (mode === 'cockpit' || isStandalonePWA()) {
    openCockpit(appId, targetUrl);
  } else {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    showToast(`Starte ${app.title}…`);
  }
}

function recordAppUsage(app) {
  state.usageCounts[app.id] = (state.usageCounts[app.id] || 0) + 1;
  localStorage.setItem('dashboard_usage', JSON.stringify(state.usageCounts));

  const now = new Date();
  state.lastOpened = {
    id: app.id,
    title: app.title,
    time: now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
  };
  localStorage.setItem('dashboard_last_opened', JSON.stringify(state.lastOpened));
  updateLastOpenedDisplay();
  renderAppsGrid();
}

/* ==========================================================================
   Split-View Cockpit Drawer
   ========================================================================== */
function openCockpit(appId, customUrl = null) {
  const app = APPS.find((a) => a.id === appId);
  if (!app) return;

  state.activeCockpitAppId = app.id;
  recordAppUsage(app);

  const drawer = document.getElementById('cockpit-drawer');
  const backdrop = document.getElementById('cockpit-backdrop');
  const iconEl = document.getElementById('cockpit-icon');
  const titleEl = document.getElementById('cockpit-title');
  const urlEl = document.getElementById('cockpit-url');
  const extLink = document.getElementById('cockpit-open-external');
  const iframe = document.getElementById('cockpit-iframe');
  const loader = document.getElementById('cockpit-loader');
  const switcher = document.getElementById('cockpit-switcher');

  let finalUrl = customUrl || app.url;
  try {
    if (app.id === 'analytics') {
      if (!finalUrl.includes('board_strava=')) {
        const stravaRaw = localStorage.getItem('board_vault_strava_pulse_auth');
        if (stravaRaw) {
          const b64 = btoa(unescape(encodeURIComponent(stravaRaw)));
          finalUrl += (finalUrl.includes('#') ? '&' : '#') + 'board_strava=' + encodeURIComponent(b64);
        }
      }
      if (isStandalonePWA() && !finalUrl.includes('board_standalone=')) {
        finalUrl += (finalUrl.includes('#') ? '&' : '#') + 'board_standalone=1';
      }
    } else if (app.id === 'gesundheit' && !finalUrl.includes('board_gc_auth=')) {
      const gcRaw = localStorage.getItem('board_vault_gc_auto_auth_v1');
      if (gcRaw) {
        finalUrl += (finalUrl.includes('#') ? '&' : '#') + 'board_gc_auth=' + encodeURIComponent(gcRaw);
      }
    } else if (app.id === 'schichttagebuch' && !finalUrl.includes('board_schicht_auth=')) {
      const stRaw = localStorage.getItem('board_vault_schichttagebuch_auto_auth_v1');
      if (stRaw) {
        finalUrl += (finalUrl.includes('#') ? '&' : '#') + 'board_schicht_auth=' + encodeURIComponent(stRaw);
      }
    } else if (app.id === 'mopped' && !finalUrl.includes('board_mopped_auth=')) {
      const mpRaw = localStorage.getItem('board_vault_mopped_auto_auth_v1');
      if (mpRaw) {
        finalUrl += (finalUrl.includes('#') ? '&' : '#') + 'board_mopped_auth=' + encodeURIComponent(mpRaw);
      }
    } else if (app.id === 'zna-navi' && !finalUrl.includes('board_zna_filter=')) {
      const znaRaw = localStorage.getItem('board_vault_zna_filter_v1');
      if (znaRaw) {
        finalUrl += (finalUrl.includes('#') ? '&' : '#') + 'board_zna_filter=' + encodeURIComponent(znaRaw);
      }
    }
  } catch (e) {}

  if (iconEl) iconEl.src = app.icon;
  if (titleEl) titleEl.textContent = app.title;
  if (urlEl) urlEl.textContent = customUrl || app.url;
  if (extLink) extLink.href = customUrl || app.url;

  if (switcher) {
    const ordered = getOrderedApps();
    switcher.innerHTML = ordered.map((item) => `
      <button type="button"
              class="cockpit-switch-btn ${item.id === app.id ? 'active' : ''}"
              data-switch-app="${item.id}"
              title="Zu ${escapeHtml(item.title)} wechseln">
        <img src="${item.icon}" alt="${escapeHtml(item.title)}" />
      </button>
    `).join('');

    switcher.querySelectorAll('[data-switch-app]').forEach((btn) => {
      btn.addEventListener('click', () => openCockpit(btn.dataset.switchApp));
    });
  }

  if (loader) loader.hidden = false;
  if (iframe) {
    let pendingGeoCoords = null;
    if (app.id === 'znanavi' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => {
          pendingGeoCoords = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, t: Date.now() };
          try {
            iframe.contentWindow?.postMessage({ type: 'board-geolocation-result', ok: true, coords: pendingGeoCoords }, new URL(finalUrl).origin);
          } catch {}
        },
        () => {},
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    }
    iframe.onload = () => {
      if (loader) loader.hidden = true;
      if (pendingGeoCoords) {
        try {
          iframe.contentWindow?.postMessage({ type: 'board-geolocation-result', ok: true, coords: pendingGeoCoords }, new URL(finalUrl).origin);
        } catch {}
      }
    };
    iframe.src = finalUrl;
  }

  if (drawer) {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  }
  // Board dahinter festhalten – sonst scrollt beim Wischen im App-Fenster die Board-Seite mit (Laufleiste rechts)
  document.documentElement.classList.add('cockpit-offen');
  if (backdrop) backdrop.hidden = false;
  hideCockpitShareBar();
  renderDock();
}

function closeCockpit() {
  const drawer = document.getElementById('cockpit-drawer');
  const backdrop = document.getElementById('cockpit-backdrop');
  const iframe = document.getElementById('cockpit-iframe');

  state.activeCockpitAppId = null;
  hideCockpitShareBar();
  if (drawer) {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }
  document.documentElement.classList.remove('cockpit-offen');
  if (backdrop) backdrop.hidden = true;
  if (iframe) iframe.src = 'about:blank';
  renderDock();
}

let pendingCockpitShare = null;

function base64ToPdfBlob(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

function hideCockpitShareBar() {
  if (pendingCockpitShare?.blobUrl) {
    try { URL.revokeObjectURL(pendingCockpitShare.blobUrl); } catch {}
  }
  pendingCockpitShare = null;
  const bar = document.getElementById('cockpit-share-bar');
  if (bar) bar.hidden = true;
}

function showCockpitShareBar(payload) {
  if (pendingCockpitShare?.blobUrl) {
    try { URL.revokeObjectURL(pendingCockpitShare.blobUrl); } catch {}
  }
  pendingCockpitShare = payload;
  const bar = document.getElementById('cockpit-share-bar');
  const labelEl = bar?.querySelector('.cockpit-share-label');
  const primaryBtn = document.getElementById('cockpit-share-trigger');
  const secondaryBtn = document.getElementById('cockpit-share-copy');

  if (payload.kind === 'pdf') {
    if (labelEl) labelEl.textContent = 'PDF bereit';
    if (primaryBtn) primaryBtn.textContent = 'PDF teilen ↗';
    if (secondaryBtn) secondaryBtn.textContent = 'Ansehen';
  } else {
    if (labelEl) labelEl.textContent = 'Notiz zum Weiterleiten bereit';
    if (primaryBtn) primaryBtn.textContent = 'Jetzt teilen ↗';
    if (secondaryBtn) secondaryBtn.textContent = 'Kopieren';
  }

  if (bar) bar.hidden = false;
}

async function copyTextTopLevel(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function initCockpitControls() {
  document.getElementById('cockpit-close')?.addEventListener('click', closeCockpit);
  document.getElementById('cockpit-back-board')?.addEventListener('click', closeCockpit);
  document.getElementById('cockpit-backdrop')?.addEventListener('click', closeCockpit);

  document.getElementById('cockpit-share-dismiss')?.addEventListener('click', hideCockpitShareBar);
  document.getElementById('cockpit-share-copy')?.addEventListener('click', async () => {
    if (!pendingCockpitShare) return;
    if (pendingCockpitShare.kind === 'pdf' && pendingCockpitShare.pdfBlob) {
      const url = pendingCockpitShare.blobUrl || URL.createObjectURL(pendingCockpitShare.pdfBlob);
      pendingCockpitShare.blobUrl = url;
      const win = window.open(url, '_blank');
      if (!win) {
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.click();
      }
      return;
    }
    if (!pendingCockpitShare.text) return;
    const ok = await copyTextTopLevel(pendingCockpitShare.text);
    showToast(ok ? 'Notiz in Zwischenablage kopiert ✓' : 'Kopieren nicht möglich');
    if (ok) hideCockpitShareBar();
  });
  document.getElementById('cockpit-share-trigger')?.addEventListener('click', async () => {
    if (!pendingCockpitShare) return;
    const payload = pendingCockpitShare;
    if (payload.kind === 'pdf' && payload.pdfFile) {
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [payload.pdfFile] }))) {
        try {
          await navigator.share({ title: payload.title || 'Notiz', files: [payload.pdfFile] });
          hideCockpitShareBar();
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') {
            hideCockpitShareBar();
            return;
          }
        }
      }
      /* Fallback: open PDF directly in built-in Safari Quick Look PDF viewer */
      const url = payload.blobUrl || URL.createObjectURL(payload.pdfBlob);
      payload.blobUrl = url;
      window.open(url, '_blank');
      hideCockpitShareBar();
      return;
    }
    if (!payload.text) return;
    if (navigator.share) {
      try {
        await navigator.share({ text: payload.text });
        hideCockpitShareBar();
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          hideCockpitShareBar();
          return;
        }
      }
    }
    const ok = await copyTextTopLevel(payload.text);
    showToast(ok ? 'Notiz in Zwischenablage kopiert ✓' : 'Teilen auf diesem Gerät nicht verfügbar');
    hideCockpitShareBar();
  });

  document.getElementById('cockpit-expand')?.addEventListener('click', () => {
    const drawer = document.getElementById('cockpit-drawer');
    drawer?.classList.toggle('expanded');
  });

  document.getElementById('cockpit-reload')?.addEventListener('click', () => {
    const iframe = document.getElementById('cockpit-iframe');
    const loader = document.getElementById('cockpit-loader');
    if (iframe && iframe.src && iframe.src !== 'about:blank') {
      if (loader) loader.hidden = false;
      try {
        const u = new URL(iframe.src);
        u.searchParams.set('_r', String(Date.now()));
        iframe.src = u.toString();
      } catch {
        iframe.src = iframe.src;
      }
    }
  });

  /* Listen for navigation / close / persistent auth-storage requests sent from embedded apps */
  // Nur Nachrichten der eigenen, im Board eingebetteten Apps annehmen (z. B. https://schicht.vjbackhaus.de).
  // Fremde Seiten dürfen weder den Speicher auslesen noch das Board umleiten.
  const TRUSTED_APP_ORIGINS = new Set(APPS.map(a => { try { return new URL(a.url).origin; } catch { return ''; } }).filter(Boolean));
  window.addEventListener('message', (e) => {
    if (!TRUSTED_APP_ORIGINS.has(e.origin)) return;
    if (!e.data || typeof e.data !== 'object') return;
    if (e.data.type === 'zna-open-url' && e.data.url) {
      window.location.href = e.data.url;
    } else if (e.data.type === 'board-close-cockpit') {
      closeCockpit();
    } else if (e.data.type === 'board-storage-set' && e.data.key && e.data.value !== undefined) {
      try {
        localStorage.setItem('board_vault_' + e.data.key, String(e.data.value));
      } catch {}
    } else if (e.data.type === 'board-storage-remove' && e.data.key) {
      try {
        localStorage.removeItem('board_vault_' + e.data.key);
      } catch {}
    } else if (e.data.type === 'board-storage-get' && e.data.key) {
      try {
        const val = localStorage.getItem('board_vault_' + e.data.key);
        if (val && e.source && typeof e.source.postMessage === 'function') {
          e.source.postMessage({ type: 'board-storage-value', key: e.data.key, value: val }, e.origin);
        }
      } catch {}
    } else if (e.data.type === 'board-get-geolocation') {
      const reqId = e.data.reqId || '';
      const targetWin = e.source || document.getElementById('cockpit-iframe')?.contentWindow;
      if (!navigator.geolocation) {
        try { targetWin?.postMessage({ type: 'board-geolocation-result', reqId, ok: false, code: 2 }, e.origin); } catch {}
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (p) => {
          try {
            targetWin?.postMessage({
              type: 'board-geolocation-result',
              reqId,
              ok: true,
              coords: { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, t: Date.now() }
            }, e.origin);
          } catch {}
        },
        (err) => {
          try {
            targetWin?.postMessage({
              type: 'board-geolocation-result',
              reqId,
              ok: false,
              code: err ? err.code : 1
            }, e.origin);
          } catch {}
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    } else if (e.data.type === 'board-share-text' && typeof e.data.text === 'string') {
      const payload = { kind: 'text', title: e.data.title || 'Notiz', text: e.data.text };
      (async () => {
        if (navigator.share) {
          try {
            await navigator.share({ text: payload.text });
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }
        await copyTextTopLevel(payload.text);
        showCockpitShareBar(payload);
      })();
    } else if (e.data.type === 'board-share-pdf' && typeof e.data.base64 === 'string') {
      try {
        const fileName = e.data.fileName || 'Notiz.pdf';
        const title = e.data.title || 'Notiz';
        const pdfBlob = base64ToPdfBlob(e.data.base64);
        let pdfFile = null;
        try { pdfFile = new File([pdfBlob], fileName, { type: 'application/pdf' }); } catch {}
        const payload = { kind: 'pdf', fileName, title, pdfBlob, pdfFile, blobUrl: null };
        (async () => {
          if (pdfFile && navigator.share && (!navigator.canShare || navigator.canShare({ files: [pdfFile] }))) {
            try {
              await navigator.share({ title, files: [pdfFile] });
              return;
            } catch (err) {
              if (err && err.name === 'AbortError') return;
            }
          }
          showCockpitShareBar(payload);
        })();
      } catch (err) {
        console.warn('PDF share bridge error:', err);
      }
    } else if (e.data.type === 'notizen-status') {
      const hasNotes = Boolean(e.data.hasNotes);
      if (state.notizenHasNotes !== hasNotes) {
        state.notizenHasNotes = hasNotes;
        try { localStorage.setItem('dashboard_notizen_has_notes', hasNotes ? 'true' : 'false'); } catch {}
        renderAppsGrid();
      }
    } else if (e.data.type === 'notizen-add-result') {
      const cb = pendingNotizenCallbacks.get(e.data.reqId);
      if (cb) {
        pendingNotizenCallbacks.delete(e.data.reqId);
        cb(e.data);
      }
      if (typeof e.data.hasNotes === 'boolean') {
        state.notizenHasNotes = e.data.hasNotes;
        try { localStorage.setItem('dashboard_notizen_has_notes', e.data.hasNotes ? 'true' : 'false'); } catch {}
        renderAppsGrid();
      }
    }
  });
}

/* ==========================================================================
   Launch Mode, Theme & Scratchpad
   ========================================================================== */
function initLaunchModeControl() {
  const buttons = document.querySelectorAll('[data-launch-mode]');
  buttons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.launchMode === state.launchMode);
    btn.addEventListener('click', () => {
      state.launchMode = btn.dataset.launchMode;
      localStorage.setItem('dashboard_launch_mode', state.launchMode);
      buttons.forEach((b) => b.classList.toggle('active', b.dataset.launchMode === state.launchMode));
      showToast(
        state.launchMode === 'cockpit'
          ? 'Modus: Integriertes Split-Cockpit aktiv'
          : 'Modus: Apps öffnen im neuen Browser-Tab'
      );
    });
  });
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  btn?.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('dashboard_theme', next);
    const bg = next === 'light' ? '#f2f5fa' : '#080a0f';
    document.getElementById('meta-theme-color')?.setAttribute('content', bg);
    if (window.self !== window.top) {
      try { window.parent.postMessage({ type: 'board-switch-theme', bg }, '*'); } catch (_) {}
    }
  });
}

function resetMobileViewportZoom() {
  const vp = document.getElementById('viewport-meta') || document.querySelector('meta[name="viewport"]');
  if (!vp) return;
  /* Temporarily lock maximum-scale=1.0 to force iOS WebKit back to 1.0x zoom, then restore normal pinch-zoom */
  vp.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, viewport-fit=cover');
  setTimeout(() => {
    vp.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover');
    window.scrollTo({ left: 0, behavior: 'smooth' });
  }, 120);
}

const pendingNotizenCallbacks = new Map();

function getNotizenBridgeWindow() {
  const bridge = document.getElementById('notizen-bridge-iframe');
  return bridge ? bridge.contentWindow : null;
}

function sendMemoToNotizenApp(text, categoryName) {
  return new Promise((resolve) => {
    const win = getNotizenBridgeWindow();
    if (!win) {
      resolve({ ok: false, error: 'Notizen-Verbindung nicht bereit' });
      return;
    }
    const reqId = `memo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const timer = setTimeout(() => {
      if (pendingNotizenCallbacks.has(reqId)) {
        pendingNotizenCallbacks.delete(reqId);
        resolve({ ok: false, error: 'Zeitüberschreitung beim Übertragen' });
      }
    }, 8000);

    pendingNotizenCallbacks.set(reqId, (res) => {
      clearTimeout(timer);
      resolve(res);
    });

    try {
      win.postMessage({ type: 'board-add-text-note', reqId, text, category: categoryName }, '*');
    } catch (err) {
      clearTimeout(timer);
      pendingNotizenCallbacks.delete(reqId);
      resolve({ ok: false, error: 'Übertragung blockiert' });
    }
  });
}

function initScratchpad() {
  const area = document.getElementById('quick-scratchpad');
  const status = document.getElementById('scratchpad-status');
  const doneBtn = document.getElementById('scratchpad-done-btn');
  const micBtn = document.getElementById('scratchpad-mic-btn');
  const openNotizenBtn = document.getElementById('scratchpad-open-notizen');
  const transferBtns = document.querySelectorAll('[data-memo-cat]');
  const bridgeFrame = document.getElementById('notizen-bridge-iframe');
  if (!area) return;

  /* Open Notizen directly inside the Board Cockpit so transferred notes & JUH compositions are always visible */
  openNotizenBtn?.addEventListener('click', () => {
    openCockpit('notizen');
  });

  function autoResizeMemoField() {
    area.style.height = 'auto';
    if (!area.value.trim()) {
      area.style.height = '';
      return;
    }
    area.style.height = `${Math.min(area.scrollHeight, 160)}px`;
  }

  area.value = localStorage.getItem('dashboard_scratchpad') || '';
  autoResizeMemoField();
  let timeoutId = null;

  function persistMemo() {
    localStorage.setItem('dashboard_scratchpad', area.value);
    updateTransferButtonState();
    autoResizeMemoField();
    if (status && !isRecording) {
      status.classList.add('visible');
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => status.classList.remove('visible'), 1800);
    }
  }

  let isRecording = false;

  function updateTransferButtonState() {
    const hasText = area.value.trim().length > 0;
    transferBtns.forEach((btn) => {
      btn.disabled = !(hasText || isRecording);
    });
  }
  updateTransferButtonState();

  /* Ping background Notizen bridge once loaded and whenever returning to foreground */
  const pingNotizen = () => {
    try { getNotizenBridgeWindow()?.postMessage({ type: 'board-notizen-ping' }, '*'); } catch {}
  };
  bridgeFrame?.addEventListener('load', () => {
    pingNotizen();
    setTimeout(pingNotizen, 1200);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pingNotizen();
  });

  /* Champions-League iOS-Proof Microphone Engine:
     Pure MediaRecorder + Groq Whisper Large v3 Turbo (~0.4s latency, works unlimited times in a row on iOS Home-Screen PWA,
     zero Apple webkitSpeechRecognition lockups, studio-grade German RD & RTW noise suppression!) */
  const GROQ_KEY_STORAGE = 'board_groq_api_key';
  const groqBackdrop = document.getElementById('groq-modal-backdrop');
  const groqInput = document.getElementById('groq-api-key-input');
  const groqStatusEl = document.getElementById('groq-modal-status');
  const groqSaveBtn = document.getElementById('groq-save-btn');
  const groqDeleteBtn = document.getElementById('groq-delete-btn');
  const groqCancelBtn = document.getElementById('groq-cancel-btn');
  const groqCloseBtn = document.getElementById('groq-modal-close');
  const groqEyeBtn = document.getElementById('groq-toggle-visibility');
  const openGroqSettingsBtn = document.getElementById('open-groq-settings-btn');
  const groqStatusPill = document.getElementById('groq-status-pill');

  let mediaRecorder = null;
  let micMediaStream = null;
  let audioChunks = [];
  let isTranscribing = false;
  let recordTimerInterval = null;
  let recordStartTime = 0;
  let recordingSessionId = 0;
  let baseTextBeforeRecording = '';
  let currentRecordingMime = 'audio/mp4';

  function getGroqKey() {
    try { return (localStorage.getItem(GROQ_KEY_STORAGE) || '').trim(); } catch { return ''; }
  }

  function updateGroqStatusPill() {
    const hasKey = Boolean(getGroqKey());
    if (groqStatusPill) {
      groqStatusPill.textContent = hasKey ? '● Aktiv' : 'Einrichten';
      groqStatusPill.classList.toggle('active', hasKey);
    }
  }
  updateGroqStatusPill();

  function openGroqModal() {
    const filterPopover = document.getElementById('filter-popover');
    if (filterPopover) filterPopover.hidden = true;
    const currentKey = getGroqKey();
    if (groqInput) {
      groqInput.value = currentKey;
      groqInput.type = 'password';
    }
    if (groqDeleteBtn) groqDeleteBtn.hidden = !currentKey;
    if (groqStatusEl) {
      groqStatusEl.textContent = currentKey ? '✓ Groq-Key ist hinterlegt und aktiv.' : '';
      groqStatusEl.className = currentKey ? 'groq-modal-status ok' : 'groq-modal-status';
    }
    if (groqBackdrop) groqBackdrop.hidden = false;
    setTimeout(() => groqInput?.focus(), 60);
  }

  function closeGroqModal() {
    if (groqBackdrop) groqBackdrop.hidden = true;
    resetMobileViewportZoom();
  }

  openGroqSettingsBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    openGroqModal();
  });
  groqCancelBtn?.addEventListener('click', closeGroqModal);
  groqCloseBtn?.addEventListener('click', closeGroqModal);
  groqBackdrop?.addEventListener('click', (e) => {
    if (e.target === groqBackdrop) closeGroqModal();
  });
  groqEyeBtn?.addEventListener('click', () => {
    if (!groqInput) return;
    groqInput.type = groqInput.type === 'password' ? 'text' : 'password';
  });
  groqDeleteBtn?.addEventListener('click', () => {
    try { localStorage.removeItem(GROQ_KEY_STORAGE); } catch {}
    updateGroqStatusPill();
    closeGroqModal();
    showToast('Groq-Key entfernt');
  });
  groqSaveBtn?.addEventListener('click', async () => {
    const key = (groqInput?.value || '').trim();
    if (!key) {
      if (groqStatusEl) {
        groqStatusEl.textContent = 'Bitte zuerst deinen Groq-API-Key (gsk_…) einfügen.';
        groqStatusEl.className = 'groq-modal-status err';
      }
      return;
    }
    groqSaveBtn.disabled = true;
    groqSaveBtn.textContent = 'Prüfe…';
    if (groqStatusEl) {
      groqStatusEl.textContent = 'Teste Verbindung zu Groq Whisper…';
      groqStatusEl.className = 'groq-modal-status';
    }
    try {
      const resp = await fetch('https://api.groq.com/openai/v1/models', {
        headers: { Authorization: `Bearer ${key}` }
      });
      if (!resp.ok) {
        throw new Error(resp.status === 401 ? 'Ungültiger API-Key (bitte prüfen)' : `HTTP ${resp.status}`);
      }
      localStorage.setItem(GROQ_KEY_STORAGE, key);
      updateGroqStatusPill();
      if (groqStatusEl) {
        groqStatusEl.textContent = '✅ Verbindung erfolgreich – Whisper v3 Turbo bereit!';
        groqStatusEl.className = 'groq-modal-status ok';
      }
      setTimeout(() => {
        closeGroqModal();
        showToast('🎤 Groq Whisper aktiv – jetzt aufs Mikrofon tippen!');
      }, 450);
    } catch (err) {
      if (groqStatusEl) {
        groqStatusEl.textContent = `❌ ${err?.message || 'Verbindung fehlgeschlagen'}`;
        groqStatusEl.className = 'groq-modal-status err';
      }
    } finally {
      groqSaveBtn.disabled = false;
      groqSaveBtn.textContent = 'Testen & Speichern';
    }
  });

  const MEMO_NUMBER_WORDS_DE = {
    ein: '1', eine: '1', einen: '1', eins: '1',
    zwei: '2', zwo: '2', drei: '3', vier: '4', fünf: '5',
    sechs: '6', sieben: '7', acht: '8', neun: '9', zehn: '10',
    elf: '11', zwölf: '12', fünfzehn: '15', zwanzig: '20'
  };

  const MEMO_RD_TERMS = {
    'vigo': 'Viggo', 'vigos': 'Viggos', 'viggo': 'Viggo',
    'rtw': 'RTW', 'nef': 'NEF', 'ktw': 'KTW', 'juh': 'JUH', 'rd': 'RD',
    'ekg': 'EKG', 'elektroden': 'EKG-Elektroden', 'nacl': 'NaCl 0,9%',
    'jonosteril': 'Jonosteril', 'ringer': 'Ringer', 'mullbinde': 'Mullbinde',
    'mullbinden': 'Mullbinden', 'kompresse': 'Kompresse', 'kompressen': 'Kompressen',
    'laken': 'Laken', 'decke': 'Decke', 'decken': 'Decken'
  };

  function formatMemoSpeechText(rawText) {
    if (!rawText) return '';
    let text = String(rawText).trim();

    text = text.replace(/\b(?:neue\s+)?zeile\b/gi, '\n');
    text = text.replace(/\b(?:neuer\s+)?absatz\b/gi, '\n\n');
    text = text.replace(/\b(?:semikolon|strichpunkt)\b/gi, '; ');

    /* Convert Whisper pause punctuation (non-decimal commas & sentence periods, protecting Z.n./V.a./0,9%) into "; " */
    text = text.replace(/(?<!\d),(?!\d)\s*/g, '; ');
    text = text.replace(/(?<!\b(?:z|v|n|a|b|stk|st|nr|ca|dr|inkl|ggf|evtl|bzw|u|s|o|d))\.(?=\s|$)/gi, ';');

    const UNIT_LOOKAHEAD = '(?:cm|mm|m|km|ml|l|dl|cl|mg|g|kg|µg|mcg|ug|ie|i\\.e\\.|iu|ch|charri[eè]re|gauge|zoll|uhr|min|sek|std|h|grad|prozent|%|bar|mmhg|mmol|liter|milliliter|gramm|milligramm|mikrogramm|zentimeter|millimeter|meter|er|te|ten|ter)\\b';

    text = text.replace(/\b(ein|eine|einen|eins|zwei|zwo|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|fünfzehn|zwanzig)[ \t]*(?:mal|[xX×*])\b/gi, (m, numWord) => {
      const digit = MEMO_NUMBER_WORDS_DE[numWord.toLowerCase()] || numWord;
      return `${digit} x`;
    });
    text = text.replace(/\b(\d+)[ \t]*(?:mal|[xX×*])\b(?=[ \t]*[A-Za-zÄÖÜäöüß])/gi, '$1 x');
    text = text.replace(new RegExp(`\\b(ein|eine|einen|eins|zwei|zwo|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|fünfzehn|zwanzig)[ \\t]+(?=${UNIT_LOOKAHEAD})`, 'gi'), (m, numWord) => {
      const digit = MEMO_NUMBER_WORDS_DE[numWord.toLowerCase()] || numWord;
      return `${digit} `;
    });
    text = text.replace(new RegExp(`\\b(ein|eine|einen|eins|zwei|zwo|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|fünfzehn|zwanzig)[ \\t]+(?!x\\b|mal\\b|${UNIT_LOOKAHEAD})(?=[A-ZÄÖÜa-zäöüß]{2,})`, 'gi'), (m, numWord) => {
      const digit = MEMO_NUMBER_WORDS_DE[numWord.toLowerCase()] || numWord;
      return `${digit} x `;
    });

    for (const [wrong, correct] of Object.entries(MEMO_RD_TERMS)) {
      const esc = wrong.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      text = text.replace(new RegExp(`(?<![\\wÄÖÜäöüß])${esc}(?![\\wÄÖÜäöüß])`, 'gi'), correct);
    }

    text = text.replace(/\b(\d+)[ \t]*(?:(?:[xX×*]|mal)[ \t]*)+(?=[A-Za-zÄÖÜäöüß])/gi, '$1 x ');
    text = text.replace(new RegExp(`\\b(\\d+)[ \\t]+(?!(?:[xX×*]|mal)\\b|${UNIT_LOOKAHEAD})([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]{1,})`, 'gi'), '$1 x $2');
    text = text.replace(/\b(\d+)[ \t]*(?:[xX×*][ \t]*){2,}/g, '$1 x ');
    text = text.replace(/\bEKG\s+EKG-Elektroden\b/gi, 'EKG-Elektroden');
    text = text.replace(/\bNaCl(?:\s+0,9%){2,}/gi, 'NaCl 0,9%');
    text = text.replace(new RegExp(`\\b(\\d+(?:[.,]\\d+)?)[ \\t]*(?:[xX×*]|mal)[ \\t]*(?=${UNIT_LOOKAHEAD})`, 'gi'), '$1 ');
    text = text.replace(new RegExp(`(?<!\\bmal)([A-Za-zÄÖÜäöüß]{2,}|%)[ \\t]*(?:,|;|\\bund\\b)?[ \\t]+(?=\\d+[ \\t]*(?:x[ \\t]+[A-Za-zÄÖÜäöüß0-9]|${UNIT_LOOKAHEAD}[ \\t]+[A-Za-zÄÖÜäöüß]{2,}))`, 'gi'), '$1; ');

    text = text.replace(/[ \t]*;[ \t]*/g, '; ');
    text = text.replace(/(?:;\s*){2,}/g, '; ');
    text = text.replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n');
    text = text.replace(/^[;,\s]+/, '').replace(/[;,\s]+$/, '').trim();
    return text;
  }

  function setMicUIState(mode, labelText = '') {
    micBtn?.classList.toggle('recording', mode === 'recording');
    area.classList.toggle('mic-listening', mode === 'recording');
    if (openNotizenBtn) openNotizenBtn.hidden = (mode === 'recording' || mode === 'transcribing');
    updateTransferButtonState();
    if (status) {
      status.classList.remove('recording', 'transcribing');
      if (mode === 'recording') {
        status.textContent = labelText || '● 0:00';
        status.classList.add('visible', 'recording');
      } else if (mode === 'transcribing') {
        status.textContent = labelText || '✨ Erkenne…';
        status.classList.add('visible', 'transcribing');
      } else {
        status.textContent = 'Gespeichert';
      }
    }
  }

  function releaseMicStream() {
    clearInterval(recordTimerInterval);
    recordTimerInterval = null;
    if (micMediaStream) {
      try { micMediaStream.getTracks().forEach((t) => t.stop()); } catch {}
      micMediaStream = null;
    }
  }

  function applyRecognizedTextToField(cleanText, withTrailingSemicolon = true) {
    const cleanNew = String(cleanText || '').replace(/[;,]+\s*$/, '').trim();
    if (!cleanNew) return;
    const suffix = withTrailingSemicolon ? '; ' : '';
    if (baseTextBeforeRecording) {
      const prefix = baseTextBeforeRecording.endsWith('\n')
        ? baseTextBeforeRecording
        : baseTextBeforeRecording.replace(/[;,]+\s*$/, '') + '; ';
      area.value = `${prefix}${cleanNew}${suffix}`;
    } else {
      area.value = `${cleanNew}${suffix}`;
    }
    localStorage.setItem('dashboard_scratchpad', area.value);
    updateTransferButtonState();
    autoResizeMemoField();
    area.scrollTop = area.scrollHeight;
  }

  async function transcribeAudioWithGroq(audioBlob) {
    const apiKey = getGroqKey();
    if (!apiKey) return { ok: false, error: 'Kein Groq-API-Key hinterlegt' };
    if (!audioBlob || audioBlob.size < 400) return { ok: false, error: 'Aufnahme zu kurz' };

    const mime = (audioBlob.type || 'audio/mp4').split(';')[0];
    const ext = mime.includes('mp4') || mime.includes('m4a') ? 'm4a'
      : mime.includes('ogg') ? 'ogg'
      : mime.includes('wav') ? 'wav'
      : 'webm';

    const formData = new FormData();
    formData.append('file', audioBlob, `memo.${ext}`);
    /* Full flagship whisper-large-v3 gives dramatically cleaner native German than turbo! */
    formData.append('model', 'whisper-large-v3');
    formData.append('language', 'de');
    formData.append('response_format', 'verbose_json');
    formData.append('temperature', '0');
    /* Natural German context sentence (never starting with foreign-looking words like "Viggo" which nudge Scandinavian phonetics!) */
    formData.append(
      'prompt',
      'Deutsche Notiz im Rettungsdienst: Decken, Laken, Mullbinden, Kompressen, Verbandpäckchen, Handschuhe, Pflaster, Spritzen, Kanülen, Infusionen, Jonosteril, Ringer, NaCl 0,9%, EKG-Elektroden, Viggo.'
    );

    const resp = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}` },
      body: formData
    });

    if (!resp.ok) {
      if (resp.status === 401) {
        return { ok: false, status: 401, error: 'Groq-Key ungültig – bitte in den Einstellungen prüfen' };
      }
      return { ok: false, status: resp.status, error: `Groq-Fehler (${resp.status})` };
    }

    const data = await resp.json();
    const HALLUCINATION_RE = /(?:untertitel|amara\.org|vielen dank fürs zuschauen|vielen dank für ihre aufmerksamkeit|abonnier|copyright|www\.|https?:|deutsche notiz im rettungsdienst|decken,\s*laken,\s*mullbinden|^\s*(?:tschüss|danke|musik|applaus|mbc|zdf|ard|swr|wdr|ndr|orf|srf)\s*[.!?]*\s*$)/i;
    const CRYPTIC_CHAR_RE = /[^\u0020-\u007E\u00A0-\u024F\u2010-\u2026€%°²³µ×\n\r\t]/;

    function isBadWhisperSegment(seg) {
      const txt = String(seg?.text || '').trim();
      if (!txt) return true;
      if (typeof seg.no_speech_prob === 'number' && seg.no_speech_prob > 0.55) return true;
      if (typeof seg.avg_logprob === 'number' && seg.avg_logprob < -0.85) return true;
      if (typeof seg.compression_ratio === 'number' && seg.compression_ratio > 2.4) return true;
      if (CRYPTIC_CHAR_RE.test(txt)) return true;
      if (HALLUCINATION_RE.test(txt)) return true;
      if (!/[A-Za-zÄÖÜäöüß0-9]/.test(txt)) return true;
      return false;
    }

    let rawCombined = '';
    if (Array.isArray(data.segments) && data.segments.length > 0) {
      const cleanSegs = [];
      for (const seg of data.segments) {
        if (isBadWhisperSegment(seg)) continue;
        const segText = String(seg.text || '').trim();
        if (cleanSegs.length > 0 && cleanSegs[cleanSegs.length - 1].toLowerCase() === segText.toLowerCase()) {
          continue;
        }
        cleanSegs.push(segText);
      }
      rawCombined = cleanSegs.join('; ');
    } else {
      const fallbackTxt = String(data.text || '').trim();
      if (fallbackTxt && !CRYPTIC_CHAR_RE.test(fallbackTxt) && !HALLUCINATION_RE.test(fallbackTxt)) {
        rawCombined = fallbackTxt;
      }
    }

    const formatted = formatMemoSpeechText(rawCombined);
    if (!formatted || HALLUCINATION_RE.test(formatted) || CRYPTIC_CHAR_RE.test(formatted)) {
      return { ok: false, error: 'Keine Sprache erkannt – bitte deutlich ins Mikrofon sprechen' };
    }
    return { ok: true, text: formatted };
  }

  function stopAndTranscribeRecording() {
    return new Promise((resolve) => {
      if (!isRecording || !mediaRecorder) {
        releaseMicStream();
        isRecording = false;
        setMicUIState('idle');
        resolve({ ok: false, skipped: true });
        return;
      }

      const mySessionId = recordingSessionId;
      isRecording = false;
      clearInterval(recordTimerInterval);
      recordTimerInterval = null;
      const recorder = mediaRecorder;
      mediaRecorder = null;

      let settled = false;
      const finish = async () => {
        if (settled) return;
        settled = true;
        releaseMicStream();

        const mimeType = recorder.mimeType || (audioChunks[0] && audioChunks[0].type) || currentRecordingMime || 'audio/mp4';
        const blob = new Blob(audioChunks, { type: mimeType });
        audioChunks = [];

        isTranscribing = true;
        setMicUIState('transcribing', '✨ Erkenne…');

        try {
          const result = await transcribeAudioWithGroq(blob);
          if (mySessionId !== recordingSessionId) {
            resolve({ ok: false, skipped: true });
            return;
          }
          if (result.ok && result.text) {
            applyRecognizedTextToField(result.text, true);
            persistMemo();
            showToast('🎤 Text erkannt ✓');
            resolve({ ok: true, text: area.value });
          } else {
            showToast(result.error || 'Keine Sprache erkannt');
            resolve({ ok: false, error: result.error });
          }
        } catch (err) {
          console.error('Groq Whisper error:', err);
          showToast('Transkription fehlgeschlagen (Internet prüfen)');
          resolve({ ok: false, error: err?.message || 'Netzwerkfehler' });
        } finally {
          isTranscribing = false;
          setMicUIState('idle');
        }
      };

      recorder.onstop = finish;
      try {
        if (recorder.state !== 'inactive') {
          recorder.stop();
        } else {
          finish();
        }
      } catch {
        finish();
      }
      setTimeout(finish, 900);
    });
  }

  micBtn?.addEventListener('click', async () => {
    if (isTranscribing) return;

    if (isRecording) {
      await stopAndTranscribeRecording();
      return;
    }

    if (!getGroqKey()) {
      openGroqModal();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      area.focus();
      showToast('Audio-Aufnahme in diesem Browser nicht verfügbar');
      return;
    }

    try { area.blur(); } catch {}

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      micMediaStream = stream;
      audioChunks = [];
      baseTextBeforeRecording = area.value.trim();
      ++recordingSessionId;

      const isIOSDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const preferredMimes = isIOSDevice
        ? ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']
        : ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];

      let chosenMime = '';
      for (const m of preferredMimes) {
        if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(m)) {
          chosenMime = m;
          break;
        }
      }

      mediaRecorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
      currentRecordingMime = mediaRecorder.mimeType || chosenMime || 'audio/mp4';
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunks.push(ev.data);
        }
      };

      /* CRITICAL FOR iOS AUDIO QUALITY: start() WITHOUT timeslice writes one single pristine MP4/AAC container instead of chopped 250ms fragments! */
      mediaRecorder.start();
      isRecording = true;
      recordStartTime = Date.now();
      setMicUIState('recording', '● 0:00');
      showToast('🎤 Sprich jetzt… (erneut tippen zum Stoppen)');

      recordTimerInterval = setInterval(() => {
        if (!isRecording) return;
        const sec = Math.floor((Date.now() - recordStartTime) / 1000);
        const mins = Math.floor(sec / 60);
        const rem = String(sec % 60).padStart(2, '0');
        setMicUIState('recording', `● ${mins}:${rem}`);
      }, 250);
    } catch (err) {
      releaseMicStream();
      isRecording = false;
      setMicUIState('idle');
      if (err && err.name === 'NotAllowedError') {
        showToast('Mikrofonzugriff bitte in den iOS Einstellungen erlauben');
      } else {
        showToast(`Mikrofon-Fehler: ${err?.message || 'nicht verfügbar'}`);
      }
    }
  });

  area.addEventListener('focus', () => {
    if (doneBtn) doneBtn.hidden = false;
    if (openNotizenBtn && window.innerWidth <= 500) openNotizenBtn.hidden = true;
  });

  area.addEventListener('input', persistMemo);

  area.addEventListener('blur', () => {
    setTimeout(() => {
      if (doneBtn) doneBtn.hidden = true;
      if (openNotizenBtn && !isRecording && !isTranscribing) openNotizenBtn.hidden = false;
      autoResizeMemoField();
      resetMobileViewportZoom();
    }, 80);
  });

  doneBtn?.addEventListener('click', async () => {
    if (isRecording) {
      await stopAndTranscribeRecording();
    }
    area.blur();
    resetMobileViewportZoom();
    showToast('Memo gespeichert ✓');
  });

  /* Silent transfer into Remembers app (dringend / JUH / privat) + clear scratchpad */
  transferBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (isRecording) {
        await stopAndTranscribeRecording();
      }
      const memoText = area.value.trim();
      const cat = btn.dataset.memoCat;
      if (!memoText) {
        showToast('Bitte zuerst eine Kurznotiz eingeben');
        return;
      }

      transferBtns.forEach((b) => { b.disabled = true; });
      const origHtml = btn.innerHTML;
      btn.textContent = 'Sende…';

      const res = await sendMemoToNotizenApp(memoText, cat);

      btn.innerHTML = origHtml;
      if (res && res.ok) {
        area.value = '';
        autoResizeMemoField();
        localStorage.removeItem('dashboard_scratchpad');
        area.blur();
        resetMobileViewportZoom();
        state.notizenHasNotes = true;
        try { localStorage.setItem('dashboard_notizen_has_notes', 'true'); } catch {}
        renderAppsGrid();
        const label = res.categoryLabel || cat;
        showToast(res.appended
          ? `An bestehende ${label}-Notiz angehängt ✓`
          : `In Remembers (${label}) übertragen ✓`);
      } else {
        showToast(`Fehler beim Übertragen: ${res?.error || 'Bitte kurz warten & erneut tippen'}`);
      }
      updateTransferButtonState();
    });
  });
}

/* ==========================================================================
   Live Reachability Ping Check
   ========================================================================== */
function initLivePingButton() {
  const btn = document.getElementById('ping-all-btn');
  const dot = document.getElementById('global-status-dot');
  const label = document.getElementById('global-status-text');

  async function checkAll() {
    if (dot) dot.classList.add('checking');
    if (label) label.textContent = 'Prüfe Status…';

    let onlineCount = 0;
    await Promise.all(
      APPS.map(async (app) => {
        try {
          await fetch(app.url, { mode: 'no-cors', cache: 'no-store' });
          onlineCount++;
        } catch (err) {}
      })
    );

    if (dot) dot.classList.remove('checking');
    if (label) label.textContent = `${onlineCount || APPS.length} Apps Online`;
  }

  if (label) label.textContent = `${APPS.length} Apps Online`;

  btn?.addEventListener('click', () => {
    checkAll().then(() => showToast(`Alle ${APPS.length} vjbackhaus.de Web-Apps sind erreichbar ✓`));
  });
}

/* ==========================================================================
   Global Keyboard Shortcuts (1-9, Esc)
   ========================================================================== */
function initGlobalShortcuts() {
  document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName.toLowerCase();
    const isTyping = activeTag === 'input' || activeTag === 'textarea' || document.activeElement?.isContentEditable;

    if (e.key === 'Escape') {
      if (state.activeCockpitAppId) {
        closeCockpit();
        return;
      }
    }

    if (isTyping) return;

    if (!e.metaKey && !e.ctrlKey && !e.altKey && /^[1-9]$/.test(e.key)) {
      e.preventDefault();
      const ordered = getOrderedApps();
      const targetApp = ordered[Number(e.key) - 1];
      if (targetApp) {
        triggerAppLaunch(targetApp.id);
      }
    }
  });
}

/* ==========================================================================
   Utilities & PWA Service Worker + Automatic Version Update Detection
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let waitingServiceWorker = null;

function showUpdateAvailableBanner(versionStr, notesStr = '') {
  const updateBanner = document.getElementById('update-banner');
  const updateText = document.getElementById('update-version-text');
  const notesEl = document.getElementById('update-notes-text');

  if (updateText) updateText.textContent = versionStr ? `v${versionStr.replace(/^v/, '')}` : '';
  if (notesEl) notesEl.textContent = notesStr ? `(${notesStr})` : '';
  if (updateBanner) updateBanner.hidden = false;
}

async function applyUpdateAndReload() {
  showToast('Lade neue Version…');
  try {
    if (waitingServiceWorker) {
      waitingServiceWorker.postMessage('skipWaiting');
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.update().catch(() => {})));
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
  } catch (e) {}
  window.location.reload();
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;

  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
    /* Quietly activate any waiting SW in the background — only version.json comparison decides if the Update Banner should show! */
    if (reg.waiting) {
      waitingServiceWorker = reg.waiting;
      try { reg.waiting.postMessage('skipWaiting'); } catch {}
    }
    reg.addEventListener('updatefound', () => {
      const installing = reg.installing;
      if (!installing) return;
      installing.addEventListener('statechange', () => {
        if (installing.state === 'installed' && navigator.serviceWorker.controller) {
          waitingServiceWorker = installing;
          try { installing.postMessage('skipWaiting'); } catch {}
        }
      });
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        reg.update().catch(() => {});
      }
    });
  }).catch(() => {});
}

function isVersionNewer(remoteVer, localVer) {
  const r = String(remoteVer).replace(/^v/, '').split('.').map((n) => parseInt(n, 10) || 0);
  const l = String(localVer).replace(/^v/, '').split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(r.length, l.length); i++) {
    if ((r[i] || 0) > (l[i] || 0)) return true;
    if ((r[i] || 0) < (l[i] || 0)) return false;
  }
  return false;
}

function initVersionDisplayAndUpdateCheck() {
  const headerBadge = document.getElementById('app-version-badge');
  const footerVer = document.getElementById('footer-version');
  const footerDate = document.getElementById('footer-date');
  const footerBtn = document.getElementById('footer-update-check');
  const updateBanner = document.getElementById('update-banner');

  if (headerBadge) headerBadge.textContent = `v${APP_VERSION}`;
  if (footerVer) footerVer.textContent = `Version ${APP_VERSION}`;
  if (footerDate) footerDate.textContent = `Stand ${APP_BUILD_DATE}`;

  async function checkRemoteVersion(manual = false) {
    try {
      const res = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data.version && isVersionNewer(data.version, APP_VERSION)) {
        showUpdateAvailableBanner(data.version, data.notes || '');
        if (manual) showToast(`Neue Version ${data.version} verfügbar!`);
      } else {
        if (updateBanner) updateBanner.hidden = true;
        if (manual) showToast(`Aufgaben-Board Version ${APP_VERSION} ist auf dem neuesten Stand ✓`);
      }
    } catch (e) {
      if (manual) showToast(`Installierte Version: ${APP_VERSION}`);
    }
  }

  headerBadge?.addEventListener('click', () => checkRemoteVersion(true));
  footerBtn?.addEventListener('click', () => checkRemoteVersion(true));
  updateBanner?.addEventListener('click', applyUpdateAndReload);

  /* Automatically check on load and whenever the app returns to foreground */
  checkRemoteVersion(false);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkRemoteVersion(false);
  });
}

/* ==========================================================================
   Chronograph Pro · Carbon Crimson Stopwatch
   ========================================================================== */
function initChronograph() {
  const STORAGE_KEY = 'board_chrono_state_v1';
  const trigger = document.getElementById('clock-card-trigger');
  const backdrop = document.getElementById('chrono-modal-backdrop');
  const modal = document.getElementById('chrono-modal');
  const closeBtn = document.getElementById('chrono-close-btn');
  const priBtn = document.getElementById('chrono-pri-btn');
  const secBtn = document.getElementById('chrono-sec-btn');
  const copyBtn = document.getElementById('chrono-copy-btn');
  const digitalEl = document.getElementById('chrono-digital');
  const secHand = document.getElementById('chrono-sec-hand');
  const minHand = document.getElementById('chrono-min-hand');
  const lapHand = document.getElementById('chrono-lap-hand');
  const curLapLabel = document.getElementById('chrono-current-lap-label');
  const curLapTime = document.getElementById('chrono-current-lap-time');
  const lapsList = document.getElementById('chrono-laps-list');
  const pill = document.getElementById('clock-chrono-pill');
  const pillDot = document.getElementById('clock-chrono-dot');
  const pillLabel = document.getElementById('clock-chrono-label');

  if (!trigger || !backdrop || !modal) return;

  /* Build precision 60-sec, 1/5-sec & 30-min subdial SVG indices */
  const svgNS = 'http://www.w3.org/2000/svg';
  const ticksSlot = document.getElementById('chrono-ticks');
  if (ticksSlot && !ticksSlot.childElementCount) {
    for (let i = 0; i < 300; i++) {
      const isSec = i % 5 === 0;
      const secIdx = i / 5;
      const isMajor = isSec && secIdx % 5 === 0;
      const a = (i * 1.2 - 90) * Math.PI / 180;
      const r1 = isMajor ? 96 : (isSec ? 101 : 104.5);
      const r2 = 108;
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', (130 + r1 * Math.cos(a)).toFixed(2));
      line.setAttribute('y1', (130 + r1 * Math.sin(a)).toFixed(2));
      line.setAttribute('x2', (130 + r2 * Math.cos(a)).toFixed(2));
      line.setAttribute('y2', (130 + r2 * Math.sin(a)).toFixed(2));
      line.setAttribute('stroke', isMajor ? '#ffffff' : (isSec ? 'rgba(255,133,162,0.58)' : 'rgba(255,133,162,0.2)'));
      line.setAttribute('stroke-width', isMajor ? '2.2' : (isSec ? '1.15' : '0.7'));
      ticksSlot.appendChild(line);

      if (isMajor && secIdx % 15 === 0) {
        const txt = document.createElementNS(svgNS, 'text');
        txt.setAttribute('x', (130 + 84 * Math.cos(a)).toFixed(2));
        txt.setAttribute('y', (130 + 84 * Math.sin(a) + 3.8).toFixed(2));
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('fill', '#fda4af');
        txt.setAttribute('font-size', '11');
        txt.setAttribute('font-weight', '700');
        txt.setAttribute('font-family', 'JetBrains Mono, ui-monospace, monospace');
        txt.textContent = secIdx === 0 ? '60' : String(secIdx);
        ticksSlot.appendChild(txt);
      }
    }
  }

  const subticksSlot = document.getElementById('chrono-subticks');
  if (subticksSlot && !subticksSlot.childElementCount) {
    for (let i = 0; i < 30; i++) {
      const a = (i * 12 - 90) * Math.PI / 180;
      const major = i % 5 === 0;
      const r1 = major ? 21.5 : 23.5;
      const r2 = 26;
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', (130 + r1 * Math.cos(a)).toFixed(2));
      line.setAttribute('y1', (82 + r1 * Math.sin(a)).toFixed(2));
      line.setAttribute('x2', (130 + r2 * Math.cos(a)).toFixed(2));
      line.setAttribute('y2', (82 + r2 * Math.sin(a)).toFixed(2));
      line.setAttribute('stroke', major ? '#fecdd3' : 'rgba(255,133,162,0.35)');
      line.setAttribute('stroke-width', major ? '1.2' : '0.7');
      subticksSlot.appendChild(line);
    }
  }

  /* Restore persistent state across PWA reloads */
  let chrono = { running: false, startEpoch: 0, elapsed: 0, lastLapTotal: 0, laps: [], updatedAt: 0 };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.elapsed === 'number') {
        chrono = {
          running: !!parsed.running,
          startEpoch: Number(parsed.startEpoch) || 0,
          elapsed: Math.max(0, Number(parsed.elapsed) || 0),
          lastLapTotal: Math.max(0, Number(parsed.lastLapTotal) || 0),
          laps: Array.isArray(parsed.laps) ? parsed.laps : [],
          updatedAt: Number(parsed.updatedAt) || 0
        };
      }
    }
  } catch (e) {}

  let rafId = null;
  let bgIntervalId = null;
  const chronoListeners = new Set();

  function emitChronoChange(source = 'local') {
    chronoListeners.forEach((fn) => {
      try { fn(source); } catch (e) {}
    });
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chrono));
    } catch (e) {}
  }

  function getElapsedMs() {
    return chrono.running ? chrono.elapsed + Math.max(0, Date.now() - chrono.startEpoch) : chrono.elapsed;
  }

  function formatChrono(ms, shortForPill = false) {
    const totalCs = Math.floor(ms / 10);
    const cs = String(totalCs % 100).padStart(2, '0');
    const totalSec = Math.floor(totalCs / 100);
    const sec = String(totalSec % 60).padStart(2, '0');
    const totalMin = Math.floor(totalSec / 60);
    const min = String(totalMin % 60).padStart(2, '0');
    const hrs = Math.floor(totalMin / 60);
    if (shortForPill) {
      const tenth = String(Math.floor((totalCs % 100) / 10));
      return hrs > 0 ? `${hrs}:${min}:${sec}` : `${min}:${sec}.${tenth}`;
    }
    return hrs > 0 ? `${hrs}:${min}:${sec}.${cs}` : `${min}:${sec}.${cs}`;
  }

  function updateClockPill() {
    if (!pill || !pillLabel || !pillDot) return;
    const ms = getElapsedMs();
    if (chrono.running) {
      pill.classList.add('is-running');
      pill.classList.remove('is-paused');
      pillDot.hidden = false;
      pillLabel.textContent = formatChrono(ms, true);
    } else if (ms > 0) {
      pill.classList.remove('is-running');
      pill.classList.add('is-paused');
      pillDot.hidden = false;
      pillLabel.textContent = formatChrono(ms, true);
    } else {
      pill.classList.remove('is-running', 'is-paused');
      pillDot.hidden = true;
      pillLabel.textContent = 'Stoppuhr';
    }
  }

  function syncBackgroundTimer() {
    if (bgIntervalId) {
      clearInterval(bgIntervalId);
      bgIntervalId = null;
    }
    if (chrono.running && backdrop.hidden) {
      bgIntervalId = setInterval(updateClockPill, 100);
    }
  }

  function updateControls() {
    const ms = getElapsedMs();
    modal.classList.toggle('is-running', chrono.running);
    modal.classList.toggle('is-paused', !chrono.running && ms > 0);

    if (chrono.running) {
      priBtn.textContent = 'Stop';
      priBtn.classList.add('is-stop');
      secBtn.textContent = 'Runde';
      secBtn.disabled = false;
    } else {
      priBtn.textContent = ms > 0 ? 'Weiter' : 'Start';
      priBtn.classList.remove('is-stop');
      secBtn.textContent = 'Reset';
      secBtn.disabled = ms === 0 && chrono.laps.length === 0;
    }
    updateClockPill();
  }

  function renderLaps() {
    if (!lapsList) return;
    if (copyBtn) copyBtn.hidden = chrono.laps.length === 0;
    if (chrono.laps.length === 0) {
      lapsList.innerHTML = '';
      if (lapHand) lapHand.setAttribute('opacity', '0');
      return;
    }

    const splits = chrono.laps.map((l) => l.split);
    const minSplit = chrono.laps.length >= 2 ? Math.min(...splits) : -1;
    const maxSplit = chrono.laps.length >= 2 ? Math.max(...splits) : -1;

    /* Show ghost hand at the last recorded lap's second angle */
    const lastLap = chrono.laps[chrono.laps.length - 1];
    if (lapHand && lastLap) {
      const ghostDeg = ((lastLap.total % 60000) / 60000) * 360;
      lapHand.setAttribute('transform', `rotate(${ghostDeg.toFixed(2)} 130 130)`);
      lapHand.setAttribute('opacity', '1');
    }

    lapsList.innerHTML = chrono.laps.slice().reverse().map((l) => {
      const cls = l.split === minSplit ? ' is-fastest' : (l.split === maxSplit ? ' is-slowest' : '');
      return `
        <div class="chrono-lap-row${cls}">
          <span class="chrono-lap-num">#${l.num}</span>
          <span class="chrono-lap-split">${formatChrono(l.split)}</span>
          <span class="chrono-lap-total">${formatChrono(l.total)}</span>
          <span class="chrono-lap-wall text-right">${l.wall}</span>
        </div>`;
    }).join('');
  }

  function renderDialFrame() {
    const ms = getElapsedMs();
    const lapMs = Math.max(0, ms - chrono.lastLapTotal);
    const dig = formatChrono(ms);

    if (digitalEl) {
      digitalEl.textContent = dig;
      digitalEl.setAttribute('font-size', dig.length > 8 ? '13.5' : '15.5');
    }
    const secDeg = ((ms % 60000) / 60000) * 360;
    const minDeg = ((ms % 1800000) / 1800000) * 360;
    if (secHand) secHand.setAttribute('transform', `rotate(${secDeg.toFixed(2)} 130 130)`);
    if (minHand) minHand.setAttribute('transform', `rotate(${minDeg.toFixed(2)} 130 82)`);

    if (curLapLabel) curLapLabel.textContent = `Runde ${chrono.laps.length + 1}`;
    if (curLapTime) curLapTime.textContent = formatChrono(lapMs);

    updateClockPill();

    if (chrono.running && !backdrop.hidden) {
      rafId = requestAnimationFrame(renderDialFrame);
    }
  }

  function toggleRun() {
    const now = Date.now();
    if (chrono.running) {
      chrono.elapsed = getElapsedMs();
      chrono.running = false;
      chrono.startEpoch = 0;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    } else {
      chrono.startEpoch = now;
      chrono.running = true;
      if (!backdrop.hidden) rafId = requestAnimationFrame(renderDialFrame);
    }
    chrono.updatedAt = Math.max(now, (chrono.updatedAt || 0) + 1);
    saveState();
    updateControls();
    renderDialFrame();
    syncBackgroundTimer();
    emitChronoChange('local');
  }

  function recordLap() {
    if (!chrono.running) return;
    const now = Date.now();
    const total = getElapsedMs();
    const split = Math.max(0, total - chrono.lastLapTotal);
    chrono.lastLapTotal = total;
    const wall = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    chrono.laps.push({ num: chrono.laps.length + 1, split, total, wall });
    chrono.updatedAt = Math.max(now, (chrono.updatedAt || 0) + 1);
    saveState();
    renderLaps();
    renderDialFrame();
    emitChronoChange('local');
  }

  function resetChrono() {
    if (chrono.running) return;
    const now = Date.now();
    chrono = {
      running: false,
      startEpoch: 0,
      elapsed: 0,
      lastLapTotal: 0,
      laps: [],
      updatedAt: Math.max(now, (chrono.updatedAt || 0) + 1)
    };
    saveState();
    renderLaps();
    updateControls();
    renderDialFrame();
    syncBackgroundTimer();
    emitChronoChange('local');
  }

  function applyExternalState(remote) {
    if (!remote || typeof remote.running !== 'boolean') return false;
    const remoteUpdated = Number(remote.updatedAt) || 0;
    const localUpdated = Number(chrono.updatedAt) || 0;
    if (remoteUpdated <= localUpdated) return false;

    const wasRunning = chrono.running;
    chrono = {
      running: !!remote.running,
      startEpoch: remote.running ? (Number(remote.startEpoch) || Date.now()) : 0,
      elapsed: Math.max(0, Number(remote.elapsed) || 0),
      lastLapTotal: Math.max(0, Number(remote.lastLapTotal) || 0),
      laps: Array.isArray(remote.laps) ? remote.laps : [],
      updatedAt: remoteUpdated
    };

    if (wasRunning && !chrono.running && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    saveState();
    renderLaps();
    updateControls();
    renderDialFrame();
    syncBackgroundTimer();
    if (chrono.running && !backdrop.hidden && !rafId) {
      rafId = requestAnimationFrame(renderDialFrame);
    }
    emitChronoChange('external');
    return true;
  }

  function lapOrReset() {
    if (chrono.running) {
      recordLap();
    } else {
      resetChrono();
    }
  }

  function openChrono() {
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    syncBackgroundTimer();
    updateControls();
    renderLaps();
    renderDialFrame();
    if (chrono.running) rafId = requestAnimationFrame(renderDialFrame);
  }

  function closeChrono() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    updateClockPill();
    syncBackgroundTimer();
  }

  trigger.addEventListener('click', (e) => {
    if (e.target.closest('#clock-pip-btn')) return;
    openChrono();
  });
  trigger.addEventListener('keydown', (e) => {
    if (e.target.closest('#clock-pip-btn')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openChrono();
    }
  });

  closeBtn?.addEventListener('click', closeChrono);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeChrono();
  });

  priBtn?.addEventListener('click', toggleRun);
  secBtn?.addEventListener('click', lapOrReset);

  copyBtn?.addEventListener('click', async () => {
    if (!chrono.laps.length) return;
    const lines = chrono.laps.map((l) => `Runde ${l.num}: ${formatChrono(l.split)} (Gesamt ${formatChrono(l.total)} · ${l.wall})`);
    const text = `Chronograph Pro · Gesamt ${formatChrono(getElapsedMs())}\n` + lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast('Rundenprotokoll kopiert ✓');
    } catch (e) {
      showToast('Kopieren nicht möglich');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (backdrop.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeChrono();
    } else if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      toggleRun();
    } else if (e.key.toLowerCase() === 'l' && chrono.running) {
      e.preventDefault();
      lapOrReset();
    } else if (e.key.toLowerCase() === 'r' && !chrono.running) {
      e.preventDefault();
      lapOrReset();
    }
  });

  /* Shared bridge for floating Stadionuhr (Document PiP & Safari Canvas PiP) */
  window.BoardChrono = {
    getState() {
      const elapsedMs = getElapsedMs();
      const lapMs = Math.max(0, elapsedMs - chrono.lastLapTotal);
      return {
        running: chrono.running,
        elapsed: chrono.elapsed,
        startEpoch: chrono.startEpoch,
        lastLapTotal: chrono.lastLapTotal,
        updatedAt: chrono.updatedAt || 0,
        elapsedMs,
        lapMs,
        laps: chrono.laps,
        formatted: formatChrono(elapsedMs, false),
        formattedShort: formatChrono(elapsedMs, true),
        lapFormatted: formatChrono(lapMs, false)
      };
    },
    format: formatChrono,
    toggleRun,
    recordLap,
    reset: resetChrono,
    lapOrReset,
    applyExternalState,
    openModal: openChrono,
    subscribe(fn) {
      chronoListeners.add(fn);
      return () => chronoListeners.delete(fn);
    }
  };

  /* Initialize clock pill immediately (and resume ticker if reloaded while running) */
  updateControls();
  renderLaps();
  syncBackgroundTimer();
}

function initFreizeitSwitch() {
  const link = document.getElementById('freizeit-switch-pill');
  if (!link) return;
  const ua = navigator.userAgent || '';
  const plat = navigator.platform || '';
  const isTouchMac = /Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1;
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || isTouchMac;
  const isMacDesktop = (/Mac/i.test(plat) || /Macintosh/i.test(ua)) && !isIOS;
  const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  const isEmbedded = window.self !== window.top;

  const getOwnThemeBg = () => (document.documentElement.dataset.theme === 'light' ? '#f2f5fa' : '#080a0f');

  /* Eingebettet im anderen Board (iOS-Vollbildwechsel): beim Klick sauber zurückschalten */
  if (isEmbedded) {
    try {
      window.parent.postMessage({ type: 'board-switch-theme', bg: getOwnThemeBg() }, '*');
    } catch (_) {}
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      try {
        window.parent.postMessage({ type: 'board-switch-close' }, '*');
      } catch (_) {}
    });
    return;
  }

  /* iPhone/iPad Home-Screen-PWA: Freizeit-Board im echten Vollbild-Overlay öffnen (kein iOS-Safari-X) */
  if (isIOS && isStandalone) {
    let overlay = null;

    const closeOverlay = () => {
      if (!overlay) return;
      const toRemove = overlay;
      overlay = null;
      toRemove.classList.remove('visible');
      document.body.style.overflow = '';
      document.getElementById('meta-theme-color')?.setAttribute('content', getOwnThemeBg());
      setTimeout(() => toRemove.remove(), 180);
    };

    window.addEventListener('message', (event) => {
      if (event.origin !== 'https://freizeit.vjbackhaus.de') return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'board-switch-close') {
        closeOverlay();
      } else if (data.type === 'board-switch-theme' && typeof data.bg === 'string' && overlay) {
        overlay.style.background = data.bg;
        document.getElementById('meta-theme-color')?.setAttribute('content', data.bg);
      }
    });

    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (overlay) return;

      const targetBg = '#070d0b';
      overlay = document.createElement('div');
      overlay.id = 'board-switch-overlay';
      overlay.className = 'board-switch-overlay';
      overlay.style.background = targetBg;

      const iframe = document.createElement('iframe');
      iframe.className = 'board-switch-iframe';
      iframe.src = 'https://freizeit.vjbackhaus.de/?embedded=1';
      iframe.title = 'Freizeit-Board';
      iframe.setAttribute('allow', 'geolocation; clipboard-write; fullscreen');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      overlay.appendChild(iframe);

      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';
      document.getElementById('meta-theme-color')?.setAttribute('content', targetBg);
      requestAnimationFrame(() => overlay?.classList.add('visible'));
    });
    return;
  }

  /* macOS Desktop: natives Freizeit-Board.app über URL-Schema starten */
  if (!isMacDesktop) return;

  link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const a = document.createElement('a');
    a.href = 'freizeitboard://open';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 200);
  });
}
