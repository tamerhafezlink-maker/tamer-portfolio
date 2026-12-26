/* Privacy-friendly analytics: local history plus optional same-origin KV sync. */
(function (global) {
  'use strict';

  const EVENTS_KEY = 'tamer_portfolio_analytics_events_v1';
  const VISITOR_KEY = 'tamer_portfolio_visitor_id_v1';
  const SESSION_KEY = 'tamer_portfolio_session_id_v1';
  const GEO_KEY = 'tamer_portfolio_geo_country_v1';
  const GEO_TTL_MS = 86400000;
  // The profile is published twice: Cloudflare Pages owns /api, while the
  // GitHub Pages mirror is static only. A relative path there would 404 and the
  // visit would be lost, so every non-Pages host posts to the Cloudflare origin
  // (the worker's CORS allow-list already includes the mirror).
  const API_ORIGIN = /\.pages\.dev$/.test(location.hostname) ||
    ['localhost', '127.0.0.1', '0.0.0.0'].includes(location.hostname)
    ? ''
    : 'https://tamerhafezlink-tamer-portfolio.pages.dev';
  const DEFAULT_ENDPOINT = API_ORIGIN + '/api/analytics/events';
  let syncInFlight = null;
  let syncAgain = false;
  let retryTimer = null;
  const SEND_TIMEOUT_MS = 8000;
  const RETRY_BASE_MS = 1500;
  const RETRY_MAX_MS = 15 * 60 * 1000;
  const MAX_EVENTS_PER_PASS = 100;
  const SEND_CONCURRENCY = 4;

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

  // Collect only lightweight visit context; these are hints for company-VPN
  // egress, not proof of physical location. The Worker still trusts IP country
  // whenever Cloudflare places it in Egypt or the Gulf.
  function getVisitGeoSignals() {
    let timezone = '';
    let locale = '';
    let utmRegion = '';
    let utmSource = '';
    let tzOffset = null;
    try {
      if (global.Intl && typeof global.Intl.DateTimeFormat === 'function') {
        timezone = global.Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      }
    } catch (error) { /* timezone unavailable */ }
    try {
      tzOffset = new Date().getTimezoneOffset();
      if (!Number.isFinite(tzOffset)) tzOffset = null;
    } catch (error) { tzOffset = null; }
    try {
      locale = navigator.language || (navigator.languages && navigator.languages[0]) || '';
    } catch (error) { locale = ''; }
    try {
      const params = new URLSearchParams(location.search);
      const candidate = params.get('utm_region') || '';
      const code = candidate.trim().toUpperCase();
      if (/^[A-Z]{2}$/.test(code) && ['EG', 'SA', 'AE', 'KW', 'QA', 'BH', 'OM'].includes(code)) {
        utmRegion = code;
      }
      utmSource = (params.get('utm_source') || '').trim().slice(0, 64).replace(/[^A-Za-z0-9 ._-]/g, '');
    } catch (error) { /* malformed URL context */ }
    return { timezone: timezone, tzOffset: tzOffset, locale: locale, utmRegion: utmRegion, utmSource: utmSource };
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

  function notifyDelivery(event) {
    global.dispatchEvent(new CustomEvent('portfolio-analytics-sync', {
      detail: {
        id: event.id,
        type: event.type,
        status: event.syncStatus || (event.synced ? 'synced' : 'pending'),
        attempts: event.attempts || 0,
        httpStatus: event.lastHttpStatus || null,
        error: event.lastSyncError || ''
      }
    }));
  }

  function updateStoredEvent(event, updates) {
    const events = getEvents();
    const stored = events.find(function (candidate) { return candidate.id === event.id; });
    if (!stored) return;
    Object.assign(stored, updates);
    Object.assign(event, updates);
    saveEvents(events);
    notifyDelivery(event);
  }

  function markSynced(event, response) {
    updateStoredEvent(event, {
      synced: true,
      deliveryVerified: true,
      syncStatus: 'synced',
      syncedAt: new Date().toISOString(),
      lastHttpStatus: response.status,
      lastSyncError: '',
      nextAttemptAt: null,
      terminalFailure: false
    });
  }

  // Explicit server-side exclusions (bots, internal traffic, or an optional
  // country rule) are terminal, but are kept distinct from delivery failures.
  function markFiltered(event, payload, response) {
    updateStoredEvent(event, {
      localOnly: true,
      syncStatus: 'filtered',
      filterReason: String(payload.reason || 'server_filter').slice(0, 40),
      lastHttpStatus: response.status,
      lastSyncError: '',
      nextAttemptAt: null
    });
  }

  // Owner's own visits and obvious bots are never sent to the cloud.
  function markLocalOnly(event) {
    updateStoredEvent(event, { localOnly: true, syncStatus: 'local_only', nextAttemptAt: null });
  }

  function markRejected(event, status, reason) {
    updateStoredEvent(event, {
      syncStatus: 'rejected',
      terminalFailure: true,
      lastHttpStatus: status || null,
      lastSyncError: reason,
      nextAttemptAt: null
    });
  }

  function retryDelay(attempt) {
    const exponent = Math.min(Math.max(attempt - 1, 0), 10);
    const base = Math.min(RETRY_MAX_MS, RETRY_BASE_MS * Math.pow(2, exponent));
    return Math.round(base * (0.8 + Math.random() * 0.4));
  }

  function markRetry(event, status, reason) {
    const attempts = (Number(event.attempts) || 0) + 1;
    const delay = retryDelay(attempts);
    updateStoredEvent(event, {
      synced: false,
      syncStatus: 'retrying',
      attempts: attempts,
      lastAttemptAt: new Date().toISOString(),
      lastHttpStatus: status || null,
      lastSyncError: String(reason || 'network_error').slice(0, 80),
      nextAttemptAt: Date.now() + delay
    });
  }

  async function sendEvent(event) {
    if (!remoteEnabled() || event.synced || event.localOnly || event.terminalFailure) return false;
    if (event.internal === true || isBotSession()) {
      markLocalOnly(event);
      return false;
    }
    const controller = new AbortController();
    const timeout = setTimeout(function () { controller.abort(); }, SEND_TIMEOUT_MS);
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
      let payload = null;
      try { payload = await response.json(); } catch (error) { /* malformed response is not proof of storage */ }

      // An HTTP 2xx alone is insufficient: require the Worker to confirm this
      // exact event ID and a known storage/duplicate outcome before marking it
      // delivered. Replaying the same ID is idempotent on the Worker.
      const confirmed = Boolean(payload && payload.ok === true && payload.id === event.id);
      if (confirmed && payload.filtered === true) {
        markFiltered(event, payload, response);
        return false;
      }
      if (confirmed && (payload.stored === 'd1' || payload.stored === 'kv' || payload.duplicate === true)) {
        markSynced(event, response);
        return true;
      }
      if (response.ok || response.status === 408 || response.status === 425 || response.status === 429 || response.status >= 500) {
        markRetry(event, response.status, confirmed ? 'unrecognized_storage_result' : 'unconfirmed_response');
        return false;
      }
      markRejected(event, response.status, 'http_' + response.status);
      return false;
    } catch (error) {
      markRetry(event, null, error && error.name === 'AbortError' ? 'timeout' : 'network_error');
      return false;
    } finally {
      clearTimeout(timeout);
    }
  }

  function scheduleNextRetry() {
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = null;
    if (!remoteEnabled()) return;
    const pending = getEvents().filter(function (event) {
      return !event.synced && !event.localOnly && !event.terminalFailure;
    });
    if (!pending.length) return;
    const now = Date.now();
    const nextAt = Math.min.apply(null, pending.map(function (event) {
      return Number(event.nextAttemptAt) || now;
    }));
    retryTimer = setTimeout(function () {
      retryTimer = null;
      syncPendingEvents();
    }, Math.max(25, nextAt - now));
  }

  // A final best-effort flush for rapid tab closes/app-browser navigations.
  // A beacon has no response channel, so events remain pending until fetch later
  // confirms the same event ID; the Worker's idempotency key absorbs duplicates.
  function sendFinalBeacon() {
    if (!remoteEnabled() || !global.navigator || typeof global.navigator.sendBeacon !== 'function') return;
    if (isBotSession()) return;
    let budget = 0;
    const pending = getEvents().filter(function (event) {
      return !event.synced && !event.localOnly && !event.terminalFailure && event.internal !== true;
    }).sort(function (left, right) {
      return new Date(right.timestamp).getTime() - new Date(left.timestamp).getTime();
    }).slice(0, 8);
    pending.forEach(function (event) {
      try {
        const body = JSON.stringify(event);
        const bytes = new Blob([body], { type: 'application/json' }).size;
        if (bytes > 8192 || budget + bytes > 48000) return;
        if (global.navigator.sendBeacon(endpoint(), new Blob([body], { type: 'application/json' }))) budget += bytes;
      } catch (error) { /* keep the event queued for the next page load */ }
    });
  }

  global.addEventListener('pagehide', sendFinalBeacon);

  function syncPendingEvents() {
    if (!remoteEnabled()) return Promise.resolve(false);
    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    // If a send pass is already running, ask it to take another snapshot once
    // the current batch finishes; this covers events created during a retry.
    if (syncInFlight) {
      syncAgain = true;
      return syncInFlight;
    }
    syncInFlight = (async function () {
      let synced = 0;
      do {
        syncAgain = false;
        const now = Date.now();
        const pending = getEvents().filter(function (event) {
          return !event.synced && !event.localOnly && !event.terminalFailure
            && (!Number(event.nextAttemptAt) || Number(event.nextAttemptAt) <= now);
        }).sort(function (left, right) {
          // Send fresh events before old backlog so the current visit is not
          // held behind a long queue of earlier retries.
          return new Date(right.timestamp).getTime() - new Date(left.timestamp).getTime();
        }).slice(0, MAX_EVENTS_PER_PASS);
        for (let index = 0; index < pending.length; index += SEND_CONCURRENCY) {
          const results = await Promise.all(pending.slice(index, index + SEND_CONCURRENCY).map(sendEvent));
          synced += results.filter(Boolean).length;
        }
      } while (syncAgain);
      return synced > 0;
    })().finally(function () {
      syncInFlight = null;
      if (syncAgain) {
        syncAgain = false;
        setTimeout(syncPendingEvents, 0);
      } else {
        // Retry 5xx/network failures automatically while the page remains
        // open; future page loads also resume the persisted queue.
        scheduleNextRetry();
      }
    });
    return syncInFlight;
  }

  // ?internal=1 on any page marks the owner's own browsing. Such events are
  // kept in the local log for debugging but never sent to the cloud, so the
  // published numbers stay free of the owner's own visits.
  // `?internal=1` persists for the whole tab session once used.
  const INTERNAL_KEY = 'tamer_portfolio_internal_v1';

  function isInternalSession() {
    try {
      if (safeGet(sessionStorage, INTERNAL_KEY) === '1') return true;
      const params = new URLSearchParams(location.search);
      if (params.get('internal') === '1') {
        safeSet(sessionStorage, INTERNAL_KEY, '1');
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
      section: extra.section || '',
      synced: false
    };
    if (type === 'visit') {
      const visitSignals = getVisitGeoSignals();
      event.timezone = typeof extra.timezone === 'string' ? extra.timezone : visitSignals.timezone;
      event.tzOffset = Number.isFinite(extra.tzOffset) ? extra.tzOffset : visitSignals.tzOffset;
      event.locale = typeof extra.locale === 'string' ? extra.locale : visitSignals.locale;
      event.utmRegion = typeof extra.utmRegion === 'string' ? extra.utmRegion : visitSignals.utmRegion;
      event.utmSource = typeof extra.utmSource === 'string' ? extra.utmSource : visitSignals.utmSource;
    }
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

  function getDeliverySummary() {
    const events = getEvents();
    return {
      confirmed: events.filter(function (event) { return event.deliveryVerified === true; }).length,
      legacyUnverified: events.filter(function (event) { return event.synced === true && event.deliveryVerified !== true; }).length,
      pending: events.filter(function (event) { return !event.synced && !event.localOnly && !event.terminalFailure; }).length,
      retrying: events.filter(function (event) { return event.syncStatus === 'retrying'; }).length,
      rejected: events.filter(function (event) { return event.terminalFailure === true; }).length,
      filtered: events.filter(function (event) { return event.syncStatus === 'filtered'; }).length
    };
  }

  // Retry immediately when connectivity returns or a suspended tab becomes
  // visible again. Timed exponential backoff remains the normal retry path.
  global.addEventListener('online', syncPendingEvents);
  global.addEventListener('pageshow', syncPendingEvents);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') syncPendingEvents();
  });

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
    getVisitGeoSignals: getVisitGeoSignals,
    isRemoteEnabled: remoteEnabled,
    syncPendingEvents: syncPendingEvents,
    getDeliverySummary: getDeliverySummary,
    isInternalSession: isInternalSession,
    isBotSession: isBotSession,
    getPendingEvents: function () { return getEvents().filter(function (event) { return !event.synced && event.localOnly !== true && event.terminalFailure !== true; }); }
  };
})(window);
