/* ==========================================================================
   Lage-Kachel – „Siri, Lage“ im Board
   --------------------------------------------------------------------------
   Holt die Lage als JSON vom Gesundheitscockpit-Empfänger (Apps Script, Lage.gs)
   und zeigt Fahrtag-Ampel, Dienst, Training, Erholung, Wetter, Service und HU/AU.

   Die Empfänger-URL enthält den geheimen Schlüssel. Sie steht deshalb NICHT im Code,
   sondern wird einmal über „Lage einrichten“ eingegeben und nur lokal im Browser gespeichert.
   ========================================================================== */

const LAGE_URL_KEY = 'board_lage_url';
const LAGE_CACHE_KEY = 'board_lage_cache';
const LAGE_REFRESH_MS = 30 * 60 * 1000;   // alle 30 Minuten neu holen
const LAGE_STALE_MS = 15 * 60 * 1000;     // beim Zurückkehren ins Board neu holen, wenn älter als 15 Minuten
const LAGE_STIMME_KEY = 'board_lage_stimme';
const LAGE_KURZBEFEHL = 'kurzbefehl';     // statt Browser-Stimme den Kurzbefehl „Lage“ starten (Stimme wie am iPhone)
const LAGE_KURZBEFEHL_NAME = 'Lage';

const lageState = { daten: null, geholt: 0, laedt: false, fehler: '', offen: false };

// Am iPhone (schmal) ist die Kachel eingeklappt: nur eine Zeile, Tippen klappt auf
const LAGE_SCHMAL = window.matchMedia ? window.matchMedia('(max-width: 760px)') : null;
function lageSchmal() { return !!(LAGE_SCHMAL && LAGE_SCHMAL.matches); }

document.addEventListener('DOMContentLoaded', initLage);

function initLage() {
  const card = document.getElementById('lage-card');
  if (!card) return;
  try {
    const cache = JSON.parse(localStorage.getItem(LAGE_CACHE_KEY) || 'null');
    if (cache && cache.daten) { lageState.daten = cache.daten; lageState.geholt = cache.geholt || 0; }
  } catch {}
  renderLage();
  initLageModal();
  LAGE_SCHMAL?.addEventListener?.('change', () => { lageState.offen = false; renderLage(); });
  if (lageGetUrl()) lageLaden();
  if ('speechSynthesis' in window) {
    speechSynthesis.getVoices();   // Safari lädt die Stimmen erst nach dem ersten Abruf
    speechSynthesis.addEventListener?.('voiceschanged', lageStimmenListeFuellen);
  }
  setInterval(() => { if (lageGetUrl()) lageLaden(); }, LAGE_REFRESH_MS);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && lageGetUrl() && Date.now() - lageState.geholt > LAGE_STALE_MS) lageLaden();
  });
}

/* ---------- URL ---------- */

function lageGetUrl() {
  try { return (localStorage.getItem(LAGE_URL_KEY) || '').trim(); } catch { return ''; }
}

// Aus jeder eingefügten Variante (…&lage=text, …&lage=json, ohne lage) die JSON-Adresse machen
function lageJsonUrl(raw) {
  const u = new URL(String(raw).trim());
  u.searchParams.set('lage', 'json');
  u.searchParams.delete('datum');
  return u.toString();
}

function lageUrlGueltig(raw) {
  try {
    const u = new URL(String(raw).trim());
    return u.protocol === 'https:' && u.hostname === 'script.google.com' && /\/macros\/s\/[^/]+\/exec$/.test(u.pathname) && !!u.searchParams.get('key');
  } catch { return false; }
}

/* ---------- Laden ---------- */

async function lageHolen(url) {
  const resp = await fetch(lageJsonUrl(url), { cache: 'no-store', redirect: 'follow' });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const text = await resp.text();
  if (/^Kein Zugriff/.test(text)) throw new Error('Schlüssel falsch (Kein Zugriff)');
  let daten;
  try { daten = JSON.parse(text); } catch { throw new Error(text.slice(0, 140) || 'keine gültige Antwort'); }
  if (!daten || !daten.fahrtag || !daten.datum) throw new Error('Antwort ist keine Lage – ist Lage.gs bereitgestellt?');
  return daten;
}

async function lageLaden() {
  const url = lageGetUrl();
  if (!url || lageState.laedt) return;
  lageState.laedt = true;
  lageState.fehler = '';
  renderLage();
  try {
    lageState.daten = await lageHolen(url);
    lageState.geholt = Date.now();
    try { localStorage.setItem(LAGE_CACHE_KEY, JSON.stringify({ daten: lageState.daten, geholt: lageState.geholt })); } catch {}
  } catch (err) {
    lageState.fehler = err && err.message ? err.message : 'Verbindung fehlgeschlagen';
  } finally {
    lageState.laedt = false;
    renderLage();
  }
}

/* ---------- Darstellung ---------- */

const LAGE_WT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const LAGE_URTEIL = { gruen: 'Fahrtag', gelb: 'Fahrtag mit Vorsicht', rot: 'Kein Fahrtag' };
const LAGE_URTEIL_KURZ = { gruen: 'Fahrtag', gelb: 'Vorsicht', rot: 'Kein Fahrtag' };
const LAGE_ERHOLUNG = { gruen: 'Gut erholt', gelb: 'Eingeschränkt erholt', rot: 'Schlecht erholt' };
const LAGE_RANG = { rot: 0, gelb: 1, gruen: 2 };

function lageEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function lageUhr(t) { return t ? String(t).replace(/^0(\d)/, '$1') : ''; }
function lageHm(h) { const m = Math.round(h * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} h`; }
function lageKm(n) { return Math.round(n).toLocaleString('de-DE'); }
function lageWochentag(k) { const p = String(k).split('-').map(Number); return LAGE_WT[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()]; }

function lageAmpelSvg(stufe) {
  const farbe = { rot: '#ff2a5c', gelb: '#f5b82e', gruen: '#10b981' };
  const y = { rot: 26, gelb: 70, gruen: 114 };
  const aktiv = farbe[stufe] ? stufe : null;
  return `<svg class="lage-ampel" viewBox="0 0 60 140" role="img" aria-label="Versys-Ampel: ${lageEsc(aktiv ? LAGE_URTEIL[aktiv] : 'unbekannt')}">
    <defs><linearGradient id="lageGehaeuse" x1="0" x2="1"><stop offset="0" stop-color="#2a3142"/><stop offset="1" stop-color="#141925"/></linearGradient>
    <filter id="lageGlow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <rect x="3" y="3" width="54" height="134" rx="16" fill="url(#lageGehaeuse)" stroke="rgba(255,255,255,.12)"/>
    ${['rot', 'gelb', 'gruen'].map((s) => `<circle cx="30" cy="${y[s]}" r="17" fill="${farbe[s]}" opacity=".14"/>`).join('')}
    ${aktiv ? `<circle cx="30" cy="${y[aktiv]}" r="17" fill="${farbe[aktiv]}" filter="url(#lageGlow)" opacity=".85"/>
    <circle cx="30" cy="${y[aktiv]}" r="15.5" fill="${farbe[aktiv]}"/>
    <ellipse cx="24.5" cy="${y[aktiv] - 6}" rx="5.5" ry="3" fill="#fff" opacity=".35"/>` : ''}
  </svg>`;
}

function renderLage() {
  const card = document.getElementById('lage-card');
  if (!card) return;
  const url = lageGetUrl();
  const L = lageState.daten;

  if (!url) {
    card.className = 'lage-card glass-panel lage-leer';
    card.innerHTML = `
      <div class="lage-leer-inner">
        ${lageAmpelSvg(null)}
        <div>
          <strong class="lage-titel">Lage</strong>
          <p class="lage-leer-text">Dienst, Training, Erholung, Wetter, Fahrtag-Ampel, Service und HU/AU auf einen Blick – wie bei „Siri, Lage“.</p>
        </div>
        <button type="button" class="lage-btn lage-btn-primary" data-lage="einrichten">Lage einrichten</button>
      </div>`;
    lageButtons(card);
    return;
  }

  const kopfInfo = L ? `${lageWochentag(L.datum)} ${Number(L.datum.slice(8, 10))}.${Number(L.datum.slice(5, 7))}.${L.erstellt ? ` · Stand ${lageEsc(L.erstellt)} Uhr` : ''}` : '';
  const status = lageState.laedt ? '<span class="lage-status">lädt…</span>' :
    lageState.fehler ? `<span class="lage-status lage-status-err" title="${lageEsc(lageState.fehler)}">⚠ ${lageEsc(lageState.fehler)}</span>` : '';
  const kopf = `
    <div class="lage-kopf">
      <div class="lage-kopf-titel"><strong class="lage-titel">Lage</strong><span class="lage-kopf-info">${kopfInfo}</span>${status}</div>
      <div class="lage-kopf-aktionen">
        ${L ? '<button type="button" class="lage-icon-btn" data-lage="vorlesen" title="Lage vorlesen" aria-label="Lage vorlesen">▶</button>' : ''}
        <button type="button" class="lage-icon-btn" data-lage="neu" title="Neu laden" aria-label="Lage neu laden"${lageState.laedt ? ' disabled' : ''}>⟳</button>
        <button type="button" class="lage-icon-btn" data-lage="einrichten" title="Lage-Adresse ändern" aria-label="Lage einrichten">⚙</button>
      </div>
    </div>`;

  if (!L) {
    card.className = 'lage-card glass-panel';
    card.innerHTML = kopf + `<p class="lage-leer-text">${lageState.laedt ? 'Lage wird geladen…' : 'Noch keine Lage geladen.'}</p>`;
    lageButtons(card);
    return;
  }

  const f = L.fahrtag || {}, di = L.dienst || {}, p = L.plan || {}, e = L.erholung || {}, w = L.wetter, sv = L.service || {}, hu = L.huAu || {};
  const schmal = lageSchmal();

  if (schmal && !lageState.offen) {
    card.onclick = null;
    const svWarn = sv.stufe === 'bald' || sv.stufe === 'faellig';
    const huWarn = hu.stufe === 'bald' || hu.stufe === 'faellig';
    const datum = `${lageWochentag(L.datum)} ${Number(L.datum.slice(8, 10))}.${Number(L.datum.slice(5, 7))}.`;
    // Kurzfassung des Tages: Dienst · Training · Erholung · Wetter
    const teile = [];
    const heute = di.heute || [];
    if (heute.length) teile.push(heute.map((x) => `${String(x.titel || '').split(' ')[0]} ${lageUhr(x.start)}`).join(', '));
    else teile.push(di.nachNacht ? 'nach Nachtdienst frei' : 'dienstfrei');
    if ((p.erledigt || []).length) teile.push('Training erledigt');
    else if (p.vorhanden && p.ruhetag) teile.push('Ruhetag');
    else if (p.vorhanden) teile.push(`${String(p.name || 'Training').split(' ')[0]}${p.dauerMin ? ' ' + p.dauerMin + ' min' : ''}`);
    if (e.stufe) teile.push({ gruen: 'gut erholt', gelb: 'eingeschränkt erholt', rot: 'schlecht erholt' }[e.stufe]);
    const tw = w && w.tag;
    if (tw && tw.tempMin != null) teile.push(`${tw.text ? tw.text + ', ' : ''}${tw.tempMin === tw.tempMax ? tw.tempMin : tw.tempMin + '…' + tw.tempMax} °C`);
    const zeile2 = lageState.laedt ? 'lädt…' : lageState.fehler ? '⚠ ' + lageState.fehler : teile.join(' · ');
    card.className = 'lage-card glass-panel lage-eingeklappt';
    card.innerHTML = `
      <button type="button" class="lage-zu" data-lage="oeffnen" aria-expanded="false" aria-label="Lage öffnen">
        <span class="lage-zu-text">
          <span class="lage-zu-zeile"><strong class="lage-titel">Lage</strong><span class="lage-zu-datum">${lageEsc(datum)}${L.erstellt ? ` · ${lageEsc(L.erstellt)} Uhr` : ''}</span></span>
          <span class="lage-zu-info">${lageEsc(zeile2)}</span>
        </span>
        <span class="lage-zu-chips">
          <span class="lage-chip" title="Fahrtag-Ampel Versys"><span aria-hidden="true">🏍</span><i class="lage-dot s-${lageEsc(f.stufe)}"></i>${LAGE_URTEIL_KURZ[f.stufe] || ''}</span>
          ${svWarn ? `<span class="lage-chip" title="Service Versys"><span aria-hidden="true">🔧</span><i class="lage-dot s-${sv.stufe === 'faellig' ? 'rot' : 'gelb'}"></i>${sv.restKm != null && sv.restKm > 0 ? lageKm(sv.restKm) + ' km' : 'fällig'}</span>` : ''}
          ${huWarn ? `<span class="lage-chip" title="HU / AU Versys"><span aria-hidden="true">📋</span><i class="lage-dot s-${hu.stufe === 'faellig' ? 'rot' : 'gelb'}"></i>HU ${hu.stufe === 'faellig' ? 'überfällig' : lageEsc(hu.monatJahr || 'fällig')}</span>` : ''}
        </span>
        <span class="lage-zu-pfeil" aria-hidden="true">›</span>
      </button>`;
    lageButtons(card);
    return;
  }
  const gruende = (f.gruende || []).filter((g) => g.stufe !== 'info' && (f.stufe === 'gruen' || g.stufe !== 'gruen'))
    .sort((a, b) => LAGE_RANG[a.stufe] - LAGE_RANG[b.stufe]).slice(0, 3);
  const fenster = f.fenster && f.stufe !== 'rot' ? `${lageUhr(f.fenster.von)}–${lageUhr(f.fenster.bis)} Uhr` : (f.stufe === 'rot' ? 'bleibt heute in der Garage' : '');

  // Dienst
  let dienst = '';
  if (di.nachNacht) dienst += `<span>Nachtdienst bis ${lageEsc(lageUhr(di.nachNacht.ende))} hinter dir</span>`;
  (di.heute || []).forEach((x) => { dienst += `<span>${lageEsc(x.titel)} · ${lageEsc(lageUhr(x.start))}–${lageEsc(lageUhr(x.ende))}</span>${x.ort ? `<small>${lageEsc(x.ort)}</small>` : ''}`; });
  if (!(di.heute || []).length) {
    dienst += di.nachNacht ? '' : '<span>Heute frei</span>';
    if (di.naechster) dienst += `<small>Nächster: ${lageEsc(di.naechster.titel)} · ${lageWochentag(di.naechster.datum)} ${lageEsc(lageUhr(di.naechster.start))}</small>`;
  }

  // Training
  const erledigt = p.erledigt || [];
  const training = erledigt.length ? `<span><i class="lage-dot s-gruen"></i>Erledigt · ${erledigt.reduce((x, a) => x + (a.dauerMin || 0), 0)} min</span>${p.vorhanden && !p.ruhetag ? `<small>Plan: ${lageEsc(p.name)}</small>` : ''}` :
    !p.vorhanden ? '<span>Nichts geplant</span>' : p.ruhetag ? '<span>Ruhetag</span>' :
    `<span>${lageEsc(p.name)}${p.dauerMin ? ` · ${lageEsc(p.dauerMin)} min` : ''}${p.watt ? ` · ${lageEsc(p.watt)} W` : ''}</span>${p.ziel ? `<small>${lageEsc(p.ziel)}</small>` : ''}`;

  // Erholung
  const ew = e.werte || {};
  const werte = [ew.schlafH != null ? 'Schlaf ' + lageHm(ew.schlafH) : '', ew.ruhepuls != null ? 'RHF ' + ew.ruhepuls : '', ew.hrv != null ? 'HRV ' + ew.hrv : '',
    ew.tsb != null ? 'TSB ' + (ew.tsb > 0 ? '+' : '') + Math.round(ew.tsb) : ''].filter(Boolean).join(' · ');
  const erholung = e.stufe ? `<span><i class="lage-dot s-${lageEsc(e.stufe)}"></i>${LAGE_ERHOLUNG[e.stufe] || ''}</span>${werte ? `<small>${lageEsc(werte)}</small>` : ''}` : '<span>Noch keine Daten</span>';

  // Wetter
  const t = w && w.tag;
  const wetter = t && t.tempMin != null ? `<span>${lageEsc(t.text || '')} · ${lageEsc(t.tempMin)}${t.tempMin !== t.tempMax ? '–' + lageEsc(t.tempMax) : ''} °C</span>
    <small>Regen ${lageEsc(t.regenProzent ?? 0)} % · Böen ${lageEsc(t.boeen ?? 0)} km/h${w.sonnenuntergang ? ` · Sonne bis ${lageEsc(lageUhr(w.sonnenuntergang))}` : ''}</small>` : '<span>nicht verfügbar</span>';

  // Service & HU/AU
  const svStufe = { ok: 'gruen', bald: 'gelb', faellig: 'rot' }[sv.stufe];
  let service = '';
  if (sv.stufe && sv.stufe !== 'unbekannt') {
    const haupt = sv.restKm == null ? 'Service' : sv.restKm <= 0 ? `Service seit ${lageKm(-sv.restKm)} km überfällig` : `Service in ${lageKm(sv.restKm)} km`;
    const neben = [sv.kmStand ? `Stand ${lageKm(sv.kmStand)} km` : '', sv.naechsterKm ? `fällig bei ${lageKm(sv.naechsterKm)} km` : '',
      sv.restTage != null ? (sv.restTage < 0 ? `Termin seit ${-sv.restTage} Tagen fällig` : `Termin in ${sv.restTage} Tagen`) : ''].filter(Boolean).join(' · ');
    service = `<span><i class="lage-dot s-${svStufe}"></i>${lageEsc(haupt)}</span>${neben ? `<small>${lageEsc(neben)}</small>` : ''}`;
  }
  const huStufe = { ok: 'gruen', bald: 'gelb', faellig: 'rot' }[hu.stufe];
  if (hu.stufe && hu.stufe !== 'unbekannt' && hu.monatJahr) {
    const huHaupt = hu.stufe === 'faellig'
      ? `HU/AU ${hu.monatJahr} überfällig`
      : hu.restMonate === 0
        ? `HU/AU ${hu.monatJahr} · diesen Monat`
        : `HU/AU ${hu.monatJahr}`;
    const huNeben = hu.stufe === 'faellig'
      ? `seit ${Math.abs(hu.restMonate || 0) <= 1 ? '1 Monat' : Math.abs(hu.restMonate) + ' Monaten'} abgelaufen`
      : hu.restMonate > 0
        ? `in ${hu.restMonate === 1 ? '1 Monat' : hu.restMonate + ' Monaten'}`
        : '';
    service += `<span class="lage-huau"><i class="lage-dot s-${huStufe}"></i>${lageEsc(huHaupt)}</span>${huNeben ? `<small>${lageEsc(huNeben)}</small>` : ''}`;
  }
  if (!service) service = '<span>nicht verfügbar</span>';

  card.className = `lage-card glass-panel lage-s-${lageEsc(f.stufe || 'gelb')}${schmal ? ' lage-offen-klappbar' : ''}`;
  card.innerHTML = kopf + `
    <div class="lage-body">
      <div class="lage-ampelbox">
        ${lageAmpelSvg(f.stufe)}
        <div class="lage-ampeltext">
          <div class="lage-ampel-label">Versys</div>
          <div class="lage-urteil s-${lageEsc(f.stufe)}">${LAGE_URTEIL[f.stufe] || 'Fahrtag'}</div>
          ${fenster ? `<div class="lage-fenster">${lageEsc(fenster)}</div>` : ''}
          <ul class="lage-gruende">${gruende.map((g) => `<li>${lageEsc(g.text)}</li>`).join('')}</ul>
        </div>
      </div>
      <dl class="lage-zeilen">
        <div class="lage-z"><dt>Dienst</dt><dd>${dienst}</dd></div>
        <div class="lage-z"><dt>Training</dt><dd>${training}</dd></div>
        <div class="lage-z"><dt>Erholung</dt><dd>${erholung}</dd></div>
        <div class="lage-z"><dt>Wetter</dt><dd>${wetter}</dd></div>
        <div class="lage-z"><dt>Versys</dt><dd>${service}</dd></div>
      </dl>
    </div>`;
  card.onclick = schmal ? (ev) => {
    if (ev.target.closest('button, a, [data-lage]')) return;
    lageState.offen = false;
    renderLage();
    document.getElementById('lage-card')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } : null;
  lageButtons(card);
}

function lageButtons(card) {
  card.querySelectorAll('[data-lage]').forEach((b) => {
    b.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const a = b.dataset.lage;
      if (a === 'einrichten') lageModalOeffnen();
      else if (a === 'neu') lageLaden();
      else if (a === 'vorlesen') lageVorlesen(b);
      else if (a === 'oeffnen') { lageState.offen = true; renderLage(); }
      else if (a === 'schliessen') {
        lageState.offen = false;
        renderLage();
        document.getElementById('lage-card')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  });
}

/* ---------- Vorlesen ---------- */

// Spaß- und Effektstimmen von macOS/iOS – klingen roboterhaft und werden nie automatisch gewählt
const LAGE_SPASS_STIMMEN = /\b(eddy|flo|grandma|grandpa|oma|opa|reed|rocko|sandy|shelley|albert|bad news|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|bahh|junior|ralph|fred|kathy)\b/i;
const LAGE_GUTE_STIMMEN = /\b(anna|petra|helena|markus|yannick|martin|viktor|katja|conrad|amala|florian|seraphina)\b/i;

function lageStimmen() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter((v) => /^de([-_]|$)/i.test(v.lang));
}
function lageStimmenWert(v) {
  const id = `${v.name} ${v.voiceURI}`;
  let w = 0;
  if (/premium/i.test(id)) w += 100;
  if (/enhanced|erweitert|verbessert|neural|natural/i.test(id)) w += 80;
  if (LAGE_GUTE_STIMMEN.test(v.name)) w += 50;
  if (LAGE_SPASS_STIMMEN.test(v.name)) w -= 200;
  if (/^de[-_]DE$/i.test(v.lang)) w += 5;
  if (v.localService) w += 2;
  return w;
}
function lageBesteStimme() {
  const liste = lageStimmen().slice().sort((a, b) => lageStimmenWert(b) - lageStimmenWert(a));
  return liste[0] || null;
}
function lageStimmenWahl() {
  try { return localStorage.getItem(LAGE_STIMME_KEY) || ''; } catch { return ''; }
}
function lageGewaehlteStimme() {
  const wahl = lageStimmenWahl();
  if (wahl === LAGE_KURZBEFEHL) return LAGE_KURZBEFEHL;
  return lageStimmen().find((v) => v.voiceURI === wahl) || lageBesteStimme();
}

// Uhrzeit im Sprechtext auf „jetzt“ setzen (die Lage kann schon ein paar Minuten alt sein)
function lageMitAktuellerZeit(text) {
  const d = new Date();
  const h = d.getHours(), m = d.getMinutes();
  const uhr = m ? `${h}:${String(m).padStart(2, '0')} Uhr` : `${h} Uhr`;
  return String(text).replace(/Es ist \d{1,2}(:\d{2})? Uhr\./, `Es ist ${uhr}.`);
}

function lageSprechen(text, stimme, fertig) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE';
  u.rate = 1.0;
  if (stimme && stimme !== LAGE_KURZBEFEHL) { u.voice = stimme; u.lang = stimme.lang; }
  u.onend = u.onerror = () => { if (fertig) fertig(); };
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function lageVorlesen(btn) {
  const text = lageState.daten && lageState.daten.sprechtext;
  const stimme = lageGewaehlteStimme();
  if (stimme === LAGE_KURZBEFEHL) {
    window.location.href = 'shortcuts://run-shortcut?name=' + encodeURIComponent(LAGE_KURZBEFEHL_NAME);
    return;
  }
  if (!text || !('speechSynthesis' in window)) { if (typeof showToast === 'function') showToast('Vorlesen ist hier nicht möglich'); return; }
  if (speechSynthesis.speaking) { speechSynthesis.cancel(); btn.textContent = '▶'; return; }
  btn.textContent = '■';
  lageSprechen(lageMitAktuellerZeit(text), stimme, () => { btn.textContent = '▶'; });
}

// Auswahlliste „Stimme“ im Einrichten-Fenster
function lageStimmenListeFuellen() {
  const sel = document.getElementById('lage-stimme');
  if (!sel) return;
  const wahl = lageStimmenWahl();
  const beste = lageBesteStimme();
  const liste = lageStimmen().filter((v) => !LAGE_SPASS_STIMMEN.test(v.name))
    .sort((a, b) => lageStimmenWert(b) - lageStimmenWert(a) || a.name.localeCompare(b.name));
  const opt = (wert, text) => `<option value="${lageEsc(wert)}">${lageEsc(text)}</option>`;
  sel.innerHTML = opt('', `Automatisch${beste ? ` (${beste.name})` : ''}`) +
    liste.map((v) => opt(v.voiceURI, `${v.name}${/^de[-_]DE$/i.test(v.lang) ? '' : ` · ${v.lang}`}`)).join('') +
    opt(LAGE_KURZBEFEHL, 'Kurzbefehl „Lage“ (Stimme wie am iPhone)');
  sel.value = [...sel.options].some((o) => o.value === wahl) ? wahl : '';
}

/* ---------- Einrichten (URL eingeben, testen, speichern) ---------- */

function initLageModal() {
  const bd = document.getElementById('lage-modal-backdrop');
  if (!bd) return;
  const input = document.getElementById('lage-url-input');
  const status = document.getElementById('lage-modal-status');
  const zu = () => { bd.hidden = true; if (typeof resetMobileViewportZoom === 'function') resetMobileViewportZoom(); };
  document.getElementById('lage-modal-close')?.addEventListener('click', zu);
  document.getElementById('lage-cancel-btn')?.addEventListener('click', zu);
  bd.addEventListener('click', (e) => { if (e.target === bd) zu(); });
  document.getElementById('lage-toggle-visibility')?.addEventListener('click', () => { input.type = input.type === 'password' ? 'text' : 'password'; });
  document.getElementById('lage-delete-btn')?.addEventListener('click', () => {
    try { localStorage.removeItem(LAGE_URL_KEY); localStorage.removeItem(LAGE_CACHE_KEY); } catch {}
    lageState.daten = null; lageState.fehler = '';
    zu(); renderLage();
    if (typeof showToast === 'function') showToast('Lage-Adresse entfernt');
  });
  const stimmeSel = document.getElementById('lage-stimme');
  stimmeSel?.addEventListener('change', () => {
    try { stimmeSel.value ? localStorage.setItem(LAGE_STIMME_KEY, stimmeSel.value) : localStorage.removeItem(LAGE_STIMME_KEY); } catch {}
    lageStimmeHinweis();
  });
  document.getElementById('lage-stimme-test')?.addEventListener('click', () => {
    const st = lageGewaehlteStimme();
    if (st === LAGE_KURZBEFEHL) { window.location.href = 'shortcuts://run-shortcut?name=' + encodeURIComponent(LAGE_KURZBEFEHL_NAME); return; }
    if (!('speechSynthesis' in window)) return;
    lageSprechen(lageMitAktuellerZeit('Hallo Johannes. Es ist 12 Uhr. So klingt diese Stimme bei der Lage.'), st);
  });
  const speichern = document.getElementById('lage-save-btn');
  speichern?.addEventListener('click', async () => {
    const raw = (input.value || '').trim();
    if (!lageUrlGueltig(raw)) {
      status.textContent = 'Bitte die komplette Adresse einfügen: https://script.google.com/macros/s/…/exec?key=…';
      status.className = 'groq-modal-status err';
      return;
    }
    speichern.disabled = true; speichern.textContent = 'Prüfe…';
    status.textContent = 'Frage die Lage ab…'; status.className = 'groq-modal-status';
    try {
      const daten = await lageHolen(raw);
      const sauber = new URL(raw); sauber.searchParams.delete('lage'); sauber.searchParams.delete('datum');
      localStorage.setItem(LAGE_URL_KEY, sauber.toString());
      lageState.daten = daten; lageState.geholt = Date.now(); lageState.fehler = '';
      try { localStorage.setItem(LAGE_CACHE_KEY, JSON.stringify({ daten, geholt: lageState.geholt })); } catch {}
      status.textContent = '✅ Verbindung klappt – die Lage ist da.'; status.className = 'groq-modal-status ok';
      renderLage();
      setTimeout(() => { zu(); if (typeof showToast === 'function') showToast('Lage eingerichtet'); }, 500);
    } catch (err) {
      status.textContent = `❌ ${err && err.message ? err.message : 'Verbindung fehlgeschlagen'}`;
      status.className = 'groq-modal-status err';
    } finally {
      speichern.disabled = false; speichern.textContent = 'Testen & Speichern';
    }
  });
}

function lageModalOeffnen() {
  const bd = document.getElementById('lage-modal-backdrop');
  if (!bd) return;
  const input = document.getElementById('lage-url-input');
  const status = document.getElementById('lage-modal-status');
  const url = lageGetUrl();
  input.value = url;
  input.type = 'password';
  document.getElementById('lage-delete-btn').hidden = !url;
  status.textContent = url ? '✓ Adresse ist hinterlegt.' : '';
  status.className = url ? 'groq-modal-status ok' : 'groq-modal-status';
  lageStimmenListeFuellen();
  lageStimmeHinweis();
  bd.hidden = false;
  setTimeout(() => input.focus(), 60);
}

function lageStimmeHinweis() {
  const el = document.getElementById('lage-stimme-hinweis');
  if (!el) return;
  const st = lageGewaehlteStimme();
  if (st === LAGE_KURZBEFEHL) {
    el.textContent = '▶ startet den Kurzbefehl „Lage“. Er liest mit der Stimme vor, die in seiner Aktion „Text sprechen“ eingestellt ist.';
  } else if (st && /premium|enhanced|erweitert|verbessert/i.test(`${st.name} ${st.voiceURI}`)) {
    el.textContent = 'Hochwertige Stimme ausgewählt.';
  } else {
    el.textContent = 'Tipp: Hochwertige Stimmen (z. B. „Anna (Premium)“) lassen sich in den Systemeinstellungen laden – oder „Kurzbefehl ‚Lage‘“ wählen.';
  }
}
