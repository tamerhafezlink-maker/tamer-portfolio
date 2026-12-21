/* Privacy-friendly analytics: local history plus optional same-origin KV sync. */
(function (global) {
  'use strict';

  const EVENTS_KEY = 'tamer_portfolio_analytics_events_v1';
  const VISITOR_KEY = 'tamer_portfolio_visitor_id_v1';
  const SESSION_KEY = 'tamer_portfolio_session_id_v1';
  const GEO_KEY = 'tamer_portfolio_geo_country_v1';
  const GEO_TTL_MS = 86400000;
  const DEFAULT_ENDPOINT = '/api/analytics/events';
  let syncInFlight = null;
  let syncAgain = false;

  function readJSON(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      // localStorage can be blocked in private / restricted modes; the
      // in-memory mirror below is the fallback so the event is not lost.
      return memoryStore.has(key) ? memoryStore.get(key) : fallback;
    }
  }

  // Private browsing and "block third-party data" modes make localStorage
  // throw. Every access used to be swallowed silently, so the visit was
  // written to nothing at all and never sent. This mirror keeps the event in
  // the page for the lifetime of the tab and still lets sendEvent() post it.
  const memoryStore = new Map();

  function writeJSON(key, value) {
    memoryStore.set(key, value);
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Storage can be unavailable in private or restricted browsing modes.
      // The in-memory copy above keeps the value readable for this page view.
    }
  }

  function uid(prefix) {
    if (global.crypto && typeof global.crypto.randomUUID === 'function') return prefix + global.crypto.randomUUID();
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  // Storage helpers that never throw: private browsing blocks localStorage and
  // an unguarded getItem there killed logEvent() before the visit was created.
  function safeGet(storage, key) {
    try { return storage.getItem(key); } catch (error) { return null; }
  }

  function safeSet(storage, key, value) {
    try { storage.setItem(key, value); } catch (error) { /* private mode */ }
  }

  function getVisitorId() {
    let id = safeGet(localStorage, VISITOR_KEY);
    if (!id) {
      id = uid('visitor_');
      safeSet(localStorage, VISITOR_KEY, id);
    }
    return id;
  }

  function getSessionId() {
    let id = safeGet(sessionStorage, SESSION_KEY);
    if (!id) {
      id = uid('session_');
      safeSet(sessionStorage, SESSION_KEY, id);
    }
    return id;
  }

  function detectDevice() {
    const ua = navigator.userAgent || '';
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return 'Tablet';
    if (/Mobi|Android|iPhone|iPod/i.test(ua)) return 'Mobile';
    return 'Desktop';
  }

  function detectBrowser() {
    const ua = navigator.userAgent || '';
    if (/Edg\//.test(ua)) return 'Edge';
    if (/OPR\//.test(ua)) return 'Opera';
    if (/Chrome\//.test(ua) && !/Edg\//.test(ua)) return 'Chrome';
    if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) return 'Safari';
    if (/Firefox\//.test(ua)) return 'Firefox';
    return 'Other';
  }

  function detectOS() {
    const ua = navigator.userAgent || '';
    if (/Windows NT/.test(ua)) return 'Windows';
    if (/Android/i.test(ua)) return 'Android';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
    if (/Mac OS X/.test(ua)) return 'macOS';
    if (/Linux/i.test(ua)) return 'Linux';
    return 'Other';
  }

  function classifySource(referrer) {
    if (!referrer) return 'Direct';
    try {
      const host = new URL(referrer).hostname.toLowerCase();
      if (host.includes('linkedin')) return 'LinkedIn';
      if (host.includes('google')) return 'Google';
      if (host.includes('bing') || host.includes('yahoo') || host.includes('duckduckgo')) return 'Other';
      return 'Referral';
    } catch (error) {
      return 'Other';
    }
  }

  function isActualEvent(event) {
    return Boolean(event) && event.demo !== true
      && !String(event.id || '').startsWith('demo_')
      && !String(event.visitorId || '').startsWith('demo_');
  }

  function getEvents() {
    const stored = readJSON(EVENTS_KEY, []);
    const events = Array.isArray(stored) ? stored : [];
    const actual = events.filter(isActualEvent);
    if (actual.length !== events.length) saveEvents(actual);
    return actual;
  }

  function saveEvents(events) {
    writeJSON(EVENTS_KEY, events.slice(-10000));
  }

  function remoteEnabled() {
    if (!/^https?:$/.test(location.protocol)) return false;
    if (global.PORTFOLIO_ANALYTICS_ENABLED === true) return true;
    if (global.PORTFOLIO_ANALYTICS_ENABLED === false) return false;
    if (['localhost', '127.0.0.1', '0.0.0.0'].includes(location.hostname)) return false;
    return true;
  }

  function endpoint() {
    return global.PORTFOLIO_ANALYTICS_ENDPOINT || DEFAULT_ENDPOINT;
  }

  function cachedCountry() {
    const entry = readJSON(GEO_KEY, null);
    if (!entry || typeof entry !== 'object') return '';
    if (Date.now() - (entry.at || 0) > GEO_TTL_MS) return '';
    return /^[A-Z]{2}$/.test(entry.country || '') ? entry.country : '';
  }

  // Best-effort country enrichment from Cloudflare's own same-origin trace:
  // /cdn-cgi/trace answers loc=XX without any third-party request, so the IP
  // never leaves Cloudflare. Local servers and file:// keep "Not collected".
  function warmGeoCountry() {
    if (!remoteEnabled() || cachedCountry()) return;
    // The trace endpoint only exists on a real Cloudflare deployment; local
    // test servers would answer 404 and pollute the browser console.
    if (['localhost', '127.0.0.1', '0.0.0.0'].includes(location.hostname)) return;
    fetch('/cdn-cgi/trace', { cache: 'no-store', credentials: 'same-origin' })
      .then(function (response) { return response.ok ? response.text() : ''; })
      .then(function (text) {
        const match = /^loc=([A-Z]{2})$/m.exec(text);
        if (!match) return;
        writeJSON(GEO_KEY, { country: match[1], at: Date.now() });
        // Backfill older local records captured before geo was available, so
        // the countries panel shows real history instead of "Not collected".
        const events = getEvents();
        let changed = false;
        events.forEach(function (event) {
          if (!event.country || event.country === 'Not collected') {
            event.country = match[1];
            changed = true;
          }
        });
        if (changed) saveEvents(events);
      })
      .catch(function () { /* offline or blocked: keep "Not collected" */ });
  }

  function markSynced(event) {
    event.synced = true;
    event.syncedAt = new Date().toISOString();
    const events = getEvents();
    const stored = events.find(function (candidate) { return candidate.id === event.id; });
    if (stored) {
      stored.synced = true;
      stored.syncedAt = event.syncedAt;
      saveEvents(events);
    }
  }

  // An event that must never be sent is flagged once, so the dashboard can say
  // "local by design" instead of implying the sync failed.
  function markLocalOnly(event) {
    event.localOnly = true;
    const events = getEvents();
    const stored = events.find(function (candidate) { return candidate.id === event.id; });
    if (stored && !stored.localOnly) {
      stored.localOnly = true;
      saveEvents(events);
    }
  }

  async function sendEvent(event) {
    if (!remoteEnabled() || event.synced) return false;
    // Owner's own visits and obvious bots stay local: they must never reach the
    // cloud. The event is marked localOnly so it leaves the pending queue for
    // good instead of being retried and shown as "LOCAL" on every reload.
    if (event.internal === true || event.localOnly === true || isBotSession()) {
      markLocalOnly(event);
      return false;
    }
    const controller = new AbortController();
    const timeout = setTimeout(function () { controller.abort(); }, 8000);
    try {
      const response = await fetch(endpoint(), {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event),
        signal: controller.signal
      });
      if (!response.ok) return false;
      markSynced(event);
      return true;
    } catch (error) {
      return false;
    } finally {
      clearTimeout(timeout);
    }
  }

  function syncPendingEvents() {
    if (!remoteEnabled()) return Promise.resolve(false);
    // A run already in flight took its pending list BEFORE this call, so the
    // event that just arrived would be missed and stay unsent until the next
    // page load. Remember that another run is due and start it when the
    // current one finishes.
    if (syncInFlight) {
      syncAgain = true;
      return syncInFlight;
    }
    syncInFlight = (async function () {
      let synced = 0;
      let again = true;
      while (again) {
        again = false;
        const pending = getEvents().filter(function (event) { return !event.synced; }).slice(-100);
        for (const event of pending) {
          if (await sendEvent(event)) synced += 1;
        }
        // logEvent() during this pass flagged another run.
        if (syncAgain) {
          syncAgain = false;
          again = true;
        }
      }
      return synced > 0;
    })().finally(function () {
      syncInFlight = null;
      // An event arrived in the tiny gap after the last pass: run once more.
      if (syncAgain) {
        syncAgain = false;
        setTimeout(syncPendingEvents, 0);
      }
    });
    return syncInFlight;
  }

  // ?internal=1 on any page marks the owner's own browsing. Such events are
  // kept in the local log for debugging but never sent to the cloud, so the
  // published numbers stay free of the owner's own visits.
  // `?internal=1` persists for the whole tab session once used.
  const INTERNAL_KEY = 'tamer_portfolio_internal_v1';
  const INTERNAL_TTL_DAYS = 180;   // the owner's own devices stay excluded for 6 months
  const INTERNAL_COOKIE = 'th_internal';

  function readInternalStore() {
    try {
      const raw = localStorage.getItem(INTERNAL_KEY);
      if (!raw) return 0;
      const stamp = Number(JSON.parse(raw));
      return Number.isFinite(stamp) ? stamp : 0;
    } catch (error) { return 0; }
  }

  function writeInternalStore() {
    try { localStorage.setItem(INTERNAL_KEY, JSON.stringify(Date.now())); } catch (error) { /* private mode */ }
    try {
      document.cookie = INTERNAL_COOKIE + '=1; path=/; max-age=' + (INTERNAL_TTL_DAYS * 86400) + '; SameSite=Lax';
    } catch (error) { /* cookies blocked */ }
  }

  function isInternalSession() {
    try {
      // FIX: the owner flag used to live in sessionStorage, so every new tab
      // started counting the owner as a real visitor again (one visitor was 62%
      // of all events). It is now persisted for INTERNAL_TTL_DAYS.
      if (safeGet(sessionStorage, INTERNAL_KEY) === '1') return true;
      if (/(?:^|;\s*)th_internal=1(?:;|$)/.test(document.cookie || '')) return true;
      const last = readInternalStore();
      if (last && (Date.now() - last) < INTERNAL_TTL_DAYS * 86400000) return true;
      const params = new URLSearchParams(location.search);
      if (params.get('internal') === '1' || params.get('owner') === '1') {
        safeSet(sessionStorage, INTERNAL_KEY, '1');
        writeInternalStore();
        return true;
      }
    } catch (error) { /* private mode: treat as public */ }
    return false;
  }

  // Second line of defence: obvious non-browser agents never reach the worker.
  const BOT_UA = /bot\b|crawler|spider|slurp|headless|phantom|puppeteer|playwright|selenium|lighthouse|pingdom|uptime|uptimerobot|uptime-kuma|pingdom|uptime|uptimerobot|uptime-kuma|monitor\.io|statuscake|site24x7|scanner|scan|nessus|nikto|acunetix|preview|linkpreview|previewer|curl\/|wget|python-requests|httpclient|go-http-client|facebookexternalhit|telegrambot|slackbot|discordbot|embedly|gtmetrix|site24x7/i;

  function isBotSession() {
    return BOT_UA.test(navigator.userAgent || '');
  }

  // Where the copy that produced the event lives (pages / github / local / host).
  function detectSite() {
    try {
      const host = String(location.hostname || '').toLowerCase();
      if (!host || location.protocol === 'file:') return 'local';
      if (host === 'tamerhafezlink-tamer-portfolio.pages.dev' || /(^|\.)pages\.dev$/.test(host)) return 'pages';
      if (/(^|\.)github\.io$/.test(host)) return 'github';
      return host.slice(0, 40);
    } catch (error) { return 'direct'; }
  }

  function logEvent(type, details) {
    const extra = details || {};
    const event = {
      id: uid('event_'),
      timestamp: new Date().toISOString(),
      type: type,
      sessionId: extra.sessionId || getSessionId(),
      visitorId: extra.visitorId || getVisitorId(),
      // Never send the filler: an unknown country/city must reach the server
      // as an empty string and render as a dash. The worker decides the real
      // country from request.cf and this value is ignored there anyway.
      country: extra.country || cachedCountry() || '',
      city: extra.city || '',
      source: extra.source || classifySource(document.referrer),
      device: extra.device || detectDevice(),
      browser: extra.browser || detectBrowser(),
      os: extra.os || detectOS(),
      path: extra.path || location.pathname || 'index.html',
      // FIX: 1,374 events reached the dashboard with an empty section; a
      // visible 'unknown' bucket exposes broken wiring instead of hiding it.
      section: extra.section || 'unknown',
      // FIX: the client never sent a site label, so 1,374 rows showed site ''.
      site: extra.site || detectSite(),
      synced: false
    };
    if (isInternalSession()) event.internal = true;
    const events = getEvents();
    events.push(event);
    saveEvents(events);
    global.dispatchEvent(new CustomEvent('portfolio-analytics-event', { detail: event }));
    // Let any startup retry finish before sending the newly appended event.
    setTimeout(syncPendingEvents, 0);
    return event;
  }

  function clearLocalEvents() {
    saveEvents([]);
  }

  // Replace the local log with a filtered set WITHOUT re-tagging the kept
  // events. "Clean Up Log" used to call logEvent() for every survivor, which
  // minted a new id, a new timestamp and synced:false — so already-counted
  // visits were re-sent to the server as fresh duplicates. This writes the
  // survivors back exactly as they were.
  function replaceEvents(kept) {
    if (!Array.isArray(kept)) return;
    saveEvents(kept);
  }

  function startOfDay(date) {
    const value = new Date(date);
    value.setHours(0, 0, 0, 0);
    return value;
  }

  function inRange(event, from, to) {
    const time = new Date(event.timestamp).getTime();
    return time >= from.getTime() && time <= to.getTime();
  }

  function summarize(events) {
    const visits = events.filter(function (event) { return event.type === 'visit'; });
    const unique = new Set(visits.map(function (event) { return event.visitorId; })).size;
    const sessions = new Set(visits.map(function (event) { return event.sessionId; })).size;
    const previews = events.filter(function (event) { return event.type === 'cv_preview'; }).length;
    const downloads = events.filter(function (event) { return event.type === 'cv_download'; }).length;
    return { visits: visits.length, unique: unique, sessions: sessions, previews: previews, downloads: downloads, conversion: visits.length ? downloads / visits.length * 100 : 0 };
  }

  // Warm the geo cache as soon as the module loads on a real deployment.
  warmGeoCountry();

  global.PortfolioAnalytics = {
    getEvents: getEvents,
    logEvent: logEvent,
    clearLocalEvents: clearLocalEvents,
    replaceEvents: replaceEvents,
    summarize: summarize,
    inRange: inRange,
    startOfDay: startOfDay,
    getVisitorId: getVisitorId,
    getSessionId: getSessionId,
    isRemoteEnabled: remoteEnabled,
    syncPendingEvents: syncPendingEvents,
    isInternalSession: isInternalSession,
    isBotSession: isBotSession,
    getPendingEvents: function () { return getEvents().filter(function (event) { return !event.synced && event.localOnly !== true; }); }
  };
})(window);
