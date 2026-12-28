(function () {
  // The dashboard is published twice: on Cloudflare Pages (which owns /api) and
  // on GitHub Pages (static only). On the static copy a relative /api/... would
  // hit GitHub and 404, so the calls are pointed at the Cloudflare origin.
  var API_ORIGIN = (/\.pages\.dev$/).test(location.hostname) || location.hostname === 'localhost' || location.hostname === '127.0.0.1'
    ? ''
    : 'https://tamerhafezlink-tamer-portfolio.pages.dev';

  'use strict';

  const AUTH_KEY = 'tamer_developer_demo_auth_v1';
  const TOKEN_KEY = 'tamer_developer_cloud_token_v1';
  const LANGUAGE_KEY = 'tamer_portfolio_language_v1';
  // SHA-256 only. This is a local gate, not secure authentication.
  const DEVELOPER_PASSWORD_SHA256 = 'a6fe65b49094d88aca3304675bbb4df6abcfa87bd00385757d94aba352b90ac0';
  const COLORS = ['#0a1b35', '#cdaa60', '#617ba7', '#8fb3a1', '#b88c8c', '#8b7bb8', '#d9c8a9', '#6f8fa8'];
  // The chosen period and region scope are remembered, so a page refresh no
  // longer snaps the dashboard back to "last 30 days / Egypt & Gulf only" and
  // silently changes the numbers on screen.
  const VIEW_KEY = 'tamer_developer_view_v1';
  // Last cloud snapshot, so a reload paints the real figures immediately
  // instead of flashing zero while the request is still in flight.
  const SNAPSHOT_KEY = 'tamer_developer_cloud_snapshot_v1';

  // In-memory mirror: when storage throws (private mode) the token and the auth
  // flag still live for the lifetime of the tab, so logging in actually opens
  // the dashboard instead of silently falling back to local-only.
  const memStore = new Map();

  function sGet(storage, key) {
    try { return storage.getItem(key); } catch (error) {
      return memStore.has(key) ? memStore.get(key) : null;
    }
  }

  function sSet(storage, key, value) {
    memStore.set(key, value);
    try { storage.setItem(key, value); return true; } catch (error) { return false; }
  }

  function sRemove(storage, key) {
    memStore.delete(key);
    try { storage.removeItem(key); return true; } catch (error) { return false; }
  }

  function readStoredView() {
    try {
      const parsed = JSON.parse(sGet(localStorage, VIEW_KEY) || 'null');
      if (!parsed || typeof parsed !== 'object') return null;
      return parsed;
    } catch (error) {
      return null;
    }
  }

  function storedPeriod(value) {
    return ['today', '7', '30', '90', 'custom'].indexOf(String(value)) !== -1 ? String(value) : '30';
  }

  function storedDate(value) {
    return /^\d{4}-\d{2}-\d{2}$/.test(String(value || '')) ? String(value) : '';
  }

  const storedView = readStoredView() || {};
  const storedPeriodValue = storedPeriod(storedView.period);

  let language = sGet(localStorage, LANGUAGE_KEY) === 'ar' ? 'ar' : 'en';
  let state = {
    period: storedPeriodValue,
    from: null,
    to: null,
    // Custom range: the exact dates the owner picked are restored too, so the
    // numbers after a refresh match the numbers before it.
    customFrom: storedPeriodValue === 'custom' ? storedDate(storedView.from) : '',
    customTo: storedPeriodValue === 'custom' ? storedDate(storedView.to) : '',
    granularity: 'daily',
    page: 1,
    pageSize: 10,
    filters: { country: '', event: '', source: '', search: '' },
    // Region scope OFF by default (owner's decision): the dashboard opens
    // showing every country, so no visit is silently dropped from the
    // counters. The toggle is still there for anyone who wants the old view.
    regionOnly: storedView.regionOnly === true,
    cloudEvents: [],
    cloudStatus: 'local',
    cloudDetail: '',
    cloudLastSync: null,
    // How many rows the server reported in each store. The old status line only
    // said "cloud", which hid the fact that KV records existed but were not
    // returned (the merge used to cut the list at D1's read cap).
    cloudSplit: null
  };

  function saveView() {
    try {
      sSet(localStorage, VIEW_KEY, JSON.stringify({
        period: state.period,
        from: state.period === 'custom' ? state.customFrom : '',
        to: state.period === 'custom' ? state.customTo : '',
        regionOnly: state.regionOnly
      }));
    } catch (error) {
      // Storage can be unavailable in private or restricted browsing modes.
    }
  }

  // Snapshot helpers: only the newest events are kept so the stored value stays
  // small even after a long-running deployment.
  function readSnapshot() {
    try {
      const parsed = JSON.parse(sGet(localStorage, SNAPSHOT_KEY) || 'null');
      if (!parsed || !Array.isArray(parsed.events)) return null;
      return parsed;
    } catch (error) {
      return null;
    }
  }

  function saveSnapshot(events) {
    if (!Array.isArray(events) || !events.length) return;
    try {
      sSet(localStorage, SNAPSHOT_KEY, JSON.stringify({
        at: Date.now(),
        // Newest first: the list arrives sorted descending, so slice(0, 500)
        // keeps the most recent rows. slice(-500) kept the OLDEST ones, which
        // is backwards for a snapshot meant to show the last known figures.
        events: events.slice(0, 500)
      }));
    } catch (error) {
      // Quota or private mode: the snapshot is an optimisation, never required.
    }
  }

  const eventLabels = {
    en: { visit: 'Site visit', cv_preview: 'CV preview', cv_download: 'CV download', section_view: 'Section view', email_copy: 'Email copied' },
    ar: { visit: 'زيارة الموقع', cv_preview: 'معاينة CV', cv_download: 'تحميل CV', section_view: 'مشاهدة قسم', email_copy: 'نسخ الإيميل' }
  };

  const sectionLabels = {
    en: { profile: 'Executive Profile', experience: 'Professional Experience', projects: 'Projects Gallery', expertise: 'Skills & Expertise', credentials: 'Certifications & Education', contact: 'Contact' },
    ar: { profile: 'الملف التنفيذي', experience: 'الخبرة المهنية', projects: 'معرض المشروعات', expertise: 'المهارات والكفاءات', credentials: 'الشهادات والتعليم', contact: 'التواصل' }
  };

  async function sha256(value) {
    if (!window.crypto || !window.crypto.subtle) throw new Error('Web Crypto unavailable');
    const data = new TextEncoder().encode(value);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest)).map(function (byte) { return byte.toString(16).padStart(2, '0'); }).join('');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character];
    });
  }

  function formatNumber(value) {
    return new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US').format(value || 0);
  }

  function formatDate(value, withTime) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', withTime
      ? { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' }
      : { year: 'numeric', month: 'short', day: '2-digit' }).format(date);
  }

  // Static names for the report region and the countries seen most often.
  // Intl.DisplayNames is missing in older Safari/Firefox and in some embedded
  // webviews, where it would otherwise print the bare code ("SA") instead of a
  // readable country name.
  var COUNTRY_FALLBACK = {
    EG: { en: 'Egypt', ar: 'مصر' },
    SA: { en: 'Saudi Arabia', ar: 'السعودية' },
    AE: { en: 'United Arab Emirates', ar: 'الإمارات' },
    KW: { en: 'Kuwait', ar: 'الكويت' },
    QA: { en: 'Qatar', ar: 'قطر' },
    BH: { en: 'Bahrain', ar: 'البحرين' },
    OM: { en: 'Oman', ar: 'عُمان' },
    JO: { en: 'Jordan', ar: 'الأردن' },
    LB: { en: 'Lebanon', ar: 'لبنان' },
    IQ: { en: 'Iraq', ar: 'العراق' },
    MA: { en: 'Morocco', ar: 'المغرب' },
    TN: { en: 'Tunisia', ar: 'تونس' },
    DZ: { en: 'Algeria', ar: 'الجزائر' },
    SD: { en: 'Sudan', ar: 'السودان' },
    US: { en: 'United States', ar: 'الولايات المتحدة' },
    GB: { en: 'United Kingdom', ar: 'المملكة المتحدة' },
    DE: { en: 'Germany', ar: 'ألمانيا' },
    FR: { en: 'France', ar: 'فرنسا' },
    NL: { en: 'Netherlands', ar: 'هولندا' },
    IN: { en: 'India', ar: 'الهند' },
    PK: { en: 'Pakistan', ar: 'باكستان' },
    TR: { en: 'Türkiye', ar: 'تركيا' },
    CA: { en: 'Canada', ar: 'كندا' },
    AU: { en: 'Australia', ar: 'أستراليا' },
    SG: { en: 'Singapore', ar: 'سنغافورة' },
    RU: { en: 'Russia', ar: 'روسيا' },
    CN: { en: 'China', ar: 'الصين' },
    IE: { en: 'Ireland', ar: 'أيرلندا' },
    CY: { en: 'Cyprus', ar: 'قبرص' }
  };

  function countryName(value) {
    if (!value || value === 'Not collected') return '—';
    if (value === 'XX') return language === 'ar' ? 'غير معروفة' : 'Unknown';
    if (value === 'T1') return language === 'ar' ? 'شبكة Tor' : 'Tor network';
    if (!/^[A-Z]{2}$/.test(value)) return value;
    const key = language === 'ar' ? 'ar' : 'en';
    const fallback = COUNTRY_FALLBACK[value];
    try {
      const display = new Intl.DisplayNames([key], { type: 'country' });
      const name = display.of(value);
      if (name && name !== value) return name;
    } catch (error) {
      // Older runtime without Intl.DisplayNames: use the static name below.
    }
    return fallback ? fallback[key] : value;
  }

  function toInputDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  function setRange(period) {
    state.period = period;
    const now = new Date();
    const to = new Date(now);
    const from = new Date(now);
    if (period === 'today') {
      from.setHours(0, 0, 0, 0);
    } else if (period === 'custom') {
      const fromValue = document.getElementById('date-from').value || state.customFrom;
      const toValue = document.getElementById('date-to').value || state.customTo;
      if (!fromValue || !toValue) return;
      state.customFrom = fromValue;
      state.customTo = toValue;
      state.from = new Date(fromValue + 'T00:00:00');
      state.to = new Date(toValue + 'T23:59:59.999');
      if (state.from > state.to) [state.from, state.to] = [state.to, state.from];
      state.page = 1;
      saveView();
      return;
    } else {
      from.setDate(from.getDate() - (Number(period) - 1));
      from.setHours(0, 0, 0, 0);
    }
    to.setHours(23, 59, 59, 999);
    state.from = from;
    state.to = to;
    state.page = 1;
    document.getElementById('date-from').value = toInputDate(from);
    document.getElementById('date-to').value = toInputDate(to);
    saveView();
  }

  // The owner's outreach is Egypt + the Gulf only, so the analytics log is
  // scoped to that region. This is a REPORTING scope, not a collection filter:
  // the worker still stores every real visit (the old country block was removed
  // on purpose because it hid VPN and proxy visitors), and a visit from outside
  // the region is simply not shown by default. The country dropdown can be
  // switched to any country to inspect it.
  var REGION_COUNTRIES = ['EG', 'SA', 'AE', 'KW', 'QA', 'BH', 'OM'];

  // Only a country we can POSITIVELY place outside the region is hidden.
  // Unknown geo ('', XX, T1) stays visible: a Gulf visitor behind a VPN has an
  // unknown country, and hiding that row would look like a lost visit.
  function isOutsideRegion(event) {
    var code = String(event.country || '').toUpperCase();
    // XX is Cloudflare's "unknown", not a country: keep the row visible.
    if (code === 'XX' || !/^[A-Z]{2}$/.test(code)) return false;
    return REGION_COUNTRIES.indexOf(code) === -1;
  }

  function regionScoped(events) {
    if (!state.regionOnly) return events;
    return events.filter(function (event) { return !isOutsideRegion(event); });
  }

  function syncRegionToggle() {
    var input = document.getElementById('log-region-only');
    if (!input) return;
    input.checked = state.regionOnly;
    var wrap = input.closest('.filter-toggle');
    if (wrap) wrap.classList.toggle('is-off', !state.regionOnly);
  }

  function eventDataType(event) {
    // D1 / ARCHIVE = the row came back from the server. Never call those local.
    if (event.dataType === 'CLOUD' || event.dataType === 'D1' || event.dataType === 'ARCHIVE' || event.synced === true) return 'CLOUD';
    // Local by design: the owner's own visit (?internal=1) or a non-browser
    // agent. Saying "LOCAL" alone made it look like the sync had failed.
    if (event.localOnly === true || event.internal === true) return 'LOCAL-BY-DESIGN';
    return 'LOCAL';
  }

  function allEvents() {
    const merged = new Map();
    state.cloudEvents.forEach(function (event) {
      if (event && event.id) merged.set(event.id, event);
    });
    window.PortfolioAnalytics.getEvents().forEach(function (event) {
      if (!merged.has(event.id)) merged.set(event.id, event);
    });
    return Array.from(merged.values());
  }

  function eventsInRange(from, to) {
    return allEvents().filter(function (event) {
      return window.PortfolioAnalytics.inRange(event, from, to);
    });
  }

  // Transient platform failures (Cloudflare error 1102/edge blips) recover on
  // their own, so retry before reporting anything to the user.
  const CLOUD_RETRY_DELAYS = [400, 1200];

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function setRefreshBusy(busy) {
    const button = document.getElementById('refresh-cloud');
    if (!button) return;
    button.disabled = busy;
    button.setAttribute('aria-busy', busy ? 'true' : 'false');
  }

  // The log is stored in two places (D1 is primary, KV is the fallback for the
  // moments D1 was unavailable). Showing the split makes it obvious that KV
  // records are present and counted, instead of a single opaque "cloud" number.
  function splitLine() {
    const split = state.cloudSplit;
    if (!split) return '';
    const d1 = split.d1Total !== null ? split.d1Total : split.d1;
    if (d1 === null && split.kv === null) return '';
    const label = language === 'ar'
      ? ' · D1 ' + formatNumber(d1 || 0) + ' · KV ' + formatNumber(split.kv || 0)
      : ' · D1 ' + formatNumber(d1 || 0) + ' · KV ' + formatNumber(split.kv || 0);
    return label + (split.truncated ? (language === 'ar' ? ' (مقتطع)' : ' (truncated)') : '');
  }

  function renderCloudStatus() {
    const element = document.getElementById('cloud-status');
    const detail = state.cloudDetail ? ' · ' + state.cloudDetail : '';
    const syncedAt = state.cloudLastSync
      ? (language === 'ar' ? ' · آخر مزامنة ' : ' · synced ')
        + formatDate(new Date(state.cloudLastSync), true)
      : '';
    const messages = language === 'ar' ? {
      local: 'الوضع المحلي فقط. أدخل رمز المسؤول لمزامنة جميع الأجهزة.',
      loading: 'جارٍ تحميل أحداث Cloudflare KV…',
      connected: 'السجل متصل · ' + formatNumber(state.cloudEvents.length) + ' حدثًا' + splitLine() + syncedAt,
      unauthorized: 'رمز المسؤول غير صحيح أو غير مضبوط في Cloudflare.',
      unavailable: 'تعذّرت المزامنة مؤقتًا' + detail + '؛ تُعرض آخر أرقام معروفة. اضغط «تحديث السحابة» للمحاولة مرة أخرى.',
      notConfigured: 'Cloudflare KV غير مهيأ بعد؛ تُعرض الأرقام المحفوظة فقط.'
    } : {
      local: 'Local-only mode. Enter the admin token to sync all devices.',
      loading: 'Loading Cloudflare KV events…',
      connected: 'Log connected · ' + formatNumber(state.cloudEvents.length) + ' events' + splitLine() + syncedAt,
      unauthorized: 'The admin token is incorrect or not configured in Cloudflare.',
      unavailable: 'Cloud sync failed temporarily' + detail + '; showing the last known figures. Press Refresh Cloud to retry.',
      notConfigured: 'Cloudflare KV is not configured yet; showing the saved figures only.'
    };
    element.textContent = messages[state.cloudStatus] || messages.local;
  }

  async function readCloudEvents(token) {
    const response = await fetch(API_ORIGIN + '/api/analytics/events', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { 'Authorization': 'Bearer ' + token }
    });
    let payload = null;
    try {
      payload = await response.json();
    } catch (error) {
      payload = null; // Platform error pages are HTML, not JSON.
    }
    return { response: response, payload: payload };
  }

  // Restore the last successful sync into memory. Called before a request and
  // after a failed one, so the dashboard always has real figures to draw.
  function hydrateFromSnapshot() {
    if (state.cloudEvents.length) return false;
    const snapshot = readSnapshot();
    if (!snapshot || !snapshot.events.length) return false;
    state.cloudEvents = snapshot.events;
    if (!state.cloudLastSync) state.cloudLastSync = snapshot.at || null;
    return true;
  }

  async function refreshCloud(options) {
    const settings = options || {};
    const token = sGet(sessionStorage, TOKEN_KEY);
    if (!token) {
      state.cloudStatus = 'local';
      state.cloudDetail = '';
      state.cloudEvents = [];
      renderCloudStatus();
      if (!document.getElementById('analytics-app').hidden) renderDashboard();
      return false;
    }
    // Paint the last known figures before the request starts, so the counters
    // never flash zero while the cloud is answering.
    hydrateFromSnapshot();
    if (state.cloudStatus === 'loading') return false; // Ignore repeated clicks.
    state.cloudStatus = 'loading';
    state.cloudDetail = '';
    renderCloudStatus();
    setRefreshBusy(true);
    let lastStatus = 'unavailable';
    let lastDetail = '';
    try {
      for (let attempt = 0; attempt <= CLOUD_RETRY_DELAYS.length; attempt += 1) {
        if (attempt > 0) await wait(CLOUD_RETRY_DELAYS[attempt - 1]);
        let result;
        try {
          result = await readCloudEvents(token);
        } catch (error) {
          lastStatus = 'unavailable';
          lastDetail = language === 'ar' ? 'تعذر الاتصال بالشبكة' : 'network error';
          continue;
        }
        const response = result.response;
        const payload = result.payload;
        if (response.status === 401 || response.status === 403) {
          lastStatus = 'unauthorized';
          lastDetail = '';
          break;
        }
        if (response.ok) {
          state.cloudEvents = payload && Array.isArray(payload.events) ? payload.events : [];
          state.cloudStatus = 'connected';
          state.cloudDetail = '';
          state.cloudLastSync = Date.now();
          state.cloudSplit = payload ? {
            d1: typeof payload.d1Count === 'number' ? payload.d1Count : null,
            d1Total: typeof payload.d1Total === 'number' ? payload.d1Total : null,
            kv: typeof payload.kvCount === 'number' ? payload.kvCount : null,
            count: typeof payload.count === 'number' ? payload.count : null,
            // Stored events on the server. `count` only reflects what this
            // response carried, and D1 reads are capped, so it froze at
            // 1,000 + KV while new rows kept landing in D1.
            total: typeof payload.totalCount === 'number' ? payload.totalCount : null,
            truncated: payload.truncated === true,
            storage: payload.storage || ''
          } : null;
          saveSnapshot(state.cloudEvents);
          lastStatus = 'connected';
          break;
        }
        // Only a real worker "not configured" answer means KV is missing; any
        // other 503 (for example Cloudflare error 1102) is a temporary failure.
        if (payload && payload.error === 'analytics_not_configured') {
          lastStatus = 'notConfigured';
          lastDetail = '';
          break;
        }
        lastStatus = 'unavailable';
        lastDetail = 'HTTP ' + response.status;
        if (response.status < 500 && response.status !== 429) break;
      }
      if (lastStatus !== 'connected') {
        state.cloudStatus = lastStatus;
        state.cloudDetail = lastDetail;
        // A failed refresh must never wipe the figures already on screen: keep
        // whatever the last successful sync loaded (live or from the snapshot)
        // and let the status line say the numbers are the last known ones.
        if (!state.cloudEvents.length) hydrateFromSnapshot();
        renderCloudStatus();
        if (settings.strict) {
          throw new Error(lastStatus === 'unauthorized' ? 'unauthorized' : 'cloud_unavailable');
        }
      }
    } finally {
      setRefreshBusy(false);
    }
    renderCloudStatus();
    if (!document.getElementById('analytics-app').hidden) renderDashboard();
    return state.cloudStatus === 'connected';
  }

  function visitsOnly(events) {
    return events.filter(function (event) { return event.type === 'visit'; });
  }

  function countBy(events, key) {
    const counts = {};
    events.forEach(function (event) {
      const value = event[key] || 'Unknown';
      counts[value] = (counts[value] || 0) + 1;
    });
    return Object.keys(counts).map(function (name) { return { name: name, value: counts[name] }; }).sort(function (a, b) { return b.value - a.value; });
  }

  function comparison(current, previous, label) {
    if (!previous && !current) return { text: '— ' + label, className: '' };
    if (!previous && current) return { text: 'New ' + label, className: 'positive' };
    const change = (current - previous) / previous * 100;
    return { text: (change >= 0 ? '↑ ' : '↓ ') + Math.abs(change).toFixed(1) + '% ' + label, className: change >= 0 ? 'positive' : 'negative' };
  }

  function setComparison(id, current, previous, label) {
    const element = document.getElementById(id);
    const result = comparison(current, previous, label);
    element.textContent = result.text;
    element.className = result.className;
  }

  function aggregate(events, granularity) {
    const buckets = {};
    const cursor = new Date(state.from);
    cursor.setHours(0, 0, 0, 0);
    if (granularity === 'monthly') cursor.setDate(1);
    if (granularity === 'weekly') {
      const day = cursor.getDay();
      const diff = day === 0 ? -6 : 1 - day;
      cursor.setDate(cursor.getDate() + diff);
    }
    while (cursor <= state.to) {
      let key;
      if (granularity === 'monthly') key = cursor.getFullYear() + '-' + String(cursor.getMonth() + 1).padStart(2, '0');
      else key = toInputDate(cursor);
      buckets[key] = { label: cursor, visits: 0, downloads: 0, previews: 0 };
      if (granularity === 'monthly') cursor.setMonth(cursor.getMonth() + 1);
      else if (granularity === 'weekly') cursor.setDate(cursor.getDate() + 7);
      else cursor.setDate(cursor.getDate() + 1);
    }
    events.forEach(function (event) {
      const date = new Date(event.timestamp);
      let key;
      if (granularity === 'monthly') key = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
      else {
        const bucketDate = new Date(date);
        if (granularity === 'weekly') {
          const day = bucketDate.getDay();
          bucketDate.setDate(bucketDate.getDate() - (day === 0 ? 6 : 1 - day));
        }
        key = toInputDate(bucketDate);
      }
      if (!buckets[key]) buckets[key] = { label: date, visits: 0, downloads: 0, previews: 0 };
      if (event.type === 'visit') buckets[key].visits += 1;
      if (event.type === 'cv_download') buckets[key].downloads += 1;
      if (event.type === 'cv_preview') buckets[key].previews += 1;
    });
    return Object.keys(buckets).sort().map(function (key) { return buckets[key]; });
  }

  function shortLabel(date, granularity) {
    const options = granularity === 'monthly'
      ? { month: 'short', year: '2-digit' }
      : { month: 'short', day: 'numeric' };
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', options).format(date);
  }

  function renderLineChart(events) {
    const svg = document.getElementById('line-chart');
    const data = aggregate(events, state.granularity);
    const width = 720, height = 260, left = 42, right = 18, top = 34, bottom = 38;
    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;
    const max = Math.max.apply(null, [1].concat(data.map(function (item) { return Math.max(item.visits, item.downloads); })));
    const x = function (index) { return left + (data.length <= 1 ? chartWidth / 2 : index / (data.length - 1) * chartWidth); };
    const y = function (value) { return top + chartHeight - value / max * chartHeight; };
    let html = '<defs><linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdaa60" stop-opacity=".22"/><stop offset="1" stop-color="#cdaa60" stop-opacity="0"/></linearGradient></defs>';
    for (let i = 0; i <= 4; i += 1) {
      const value = max / 4 * i;
      const lineY = y(value);
      html += '<line x1="' + left + '" y1="' + lineY + '" x2="' + (width - right) + '" y2="' + lineY + '" stroke="#e7eaf0"/>';
      html += '<text x="' + (left - 8) + '" y="' + (lineY + 3) + '" text-anchor="end">' + Math.round(value) + '</text>';
    }
    const labelStep = Math.max(1, Math.ceil(data.length / 8));
    data.forEach(function (item, index) {
      if (index % labelStep === 0 || index === data.length - 1) {
        html += '<text x="' + x(index) + '" y="' + (height - 12) + '" text-anchor="middle">' + escapeHtml(shortLabel(item.label, state.granularity)) + '</text>';
      }
    });
    const visitPoints = data.map(function (item, index) { return x(index) + ',' + y(item.visits); }).join(' ');
    const downloadPoints = data.map(function (item, index) { return x(index) + ',' + y(item.downloads); }).join(' ');
    if (data.length) {
      html += '<polygon points="' + left + ',' + y(0) + ' ' + visitPoints + ' ' + x(data.length - 1) + ',' + y(0) + '" fill="url(#area-gradient)"/>';
      html += '<polyline points="' + visitPoints + '" fill="none" stroke="#0a1b35" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
      html += '<polyline points="' + downloadPoints + '" fill="none" stroke="#cdaa60" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    } else {
      html += '<text x="360" y="130" text-anchor="middle">No data</text>';
    }
    html += '<rect x="480" y="8" width="8" height="8" fill="#0a1b35"/><text x="494" y="16">Visits</text><rect x="550" y="8" width="8" height="8" fill="#cdaa60"/><text x="564" y="16">CV downloads</text>';
    svg.innerHTML = html;
  }

  function siteLabelName(value) {
    const key = String(value || '').toLowerCase();
    if (key === 'pages') return 'Cloudflare Pages';
    if (key === 'github') return 'GitHub Pages';
    if (key === 'direct' || key === '') return language === 'ar' ? 'مباشر' : 'Direct';
    // Visits recorded before the site column existed have no label yet.
    if (key === 'unknown') return language === 'ar' ? 'زيارات قديمة' : 'Earlier visits';
    return String(value);
  }

  function renderDonut(svgId, legendId, entries) {
    const svg = document.getElementById(svgId);
    const legend = document.getElementById(legendId);
    const total = entries.reduce(function (sum, entry) { return sum + entry.value; }, 0);
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    let html = '<circle cx="90" cy="90" r="' + radius + '" fill="none" stroke="#edf0f5" stroke-width="20"/>';
    entries.forEach(function (entry, index) {
      const length = total ? entry.value / total * circumference : 0;
      html += '<circle cx="90" cy="90" r="' + radius + '" fill="none" stroke="' + COLORS[index % COLORS.length] + '" stroke-width="20" stroke-dasharray="' + length + ' ' + (circumference - length) + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 90 90)"/>';
      offset += length;
    });
    html += '<text x="90" y="86" text-anchor="middle" fill="#0a1b35" font-family="Georgia, serif" font-size="26">' + formatNumber(total) + '</text><text x="90" y="106" text-anchor="middle" fill="#667085" font-family="Arial, sans-serif" font-size="9">TOTAL</text>';
    svg.innerHTML = html;
    legend.innerHTML = entries.length ? entries.map(function (entry, index) {
      return '<div class="legend-row"><span class="legend-swatch" style="background:' + COLORS[index % COLORS.length] + '"></span><span>' + escapeHtml(entry.name) + '</span><strong>' + formatNumber(entry.value) + '</strong></div>';
    }).join('') : '<div class="legend-row"><span>No data</span></div>';
  }

  function renderBars(id, entries) {
    const container = document.getElementById(id);
    const max = Math.max.apply(null, [1].concat(entries.map(function (entry) { return entry.value; })));
    container.innerHTML = entries.length ? entries.slice(0, 8).map(function (entry) {
      return '<div class="bar-row"><span>' + escapeHtml(entry.name) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + (entry.value / max * 100) + '%"></div></div><strong>' + formatNumber(entry.value) + '</strong></div>';
    }).join('') : '<div class="empty-state">No data</div>';
  }

  function eventBadge(type) {
    const className = type === 'cv_preview' ? 'event-preview' : type === 'cv_download' ? 'event-download' : type === 'section_view' ? 'event-section' : 'event-visit';
    return '<span class="event-badge ' + className + '">' + escapeHtml(eventLabels[language][type] || type) + '</span>';
  }

  function dataTypeTag(event) {
    const kind = eventDataType(event);
    if (kind === 'LOCAL-BY-DESIGN') {
      // Explain the flag in the tooltip instead of leaving a bare "LOCAL".
      return '<span class="data-tag data-tag-local" title="' +
        (language === 'ar' ? 'زيارتك أنت أو وكيل آلي: لا تُرسل إلى السحابة بحسب التصميم' : 'Your own visit or an automated agent: never sent to the cloud by design') +
        '">' + (language === 'ar' ? 'محلي مقصود' : 'LOCAL-BY-DESIGN') + '</span>';
    }
    return dataTypeTagOriginal(event);
  }

  function dataTypeTagOriginal(event) {
    return '<span class="local-tag">' + eventDataType(event) + '</span>';
  }

  function renderSectionBars(events) {
    const sectionEvents = events.filter(function (event) { return event.type === 'section_view'; });
    const entries = countBy(sectionEvents, 'section').map(function (entry) {
      return { name: sectionLabels[language][entry.name] || entry.name, value: entry.value };
    });
    renderBars('section-bars', entries);
  }

  function renderRecentVisits(visits) {
    const rows = visits.slice().sort(function (a, b) { return new Date(b.timestamp) - new Date(a.timestamp); }).slice(0, 10);
    document.getElementById('recent-visits-body').innerHTML = rows.length ? rows.map(function (event) {
      return '<tr><td>' + formatDate(event.timestamp, true) + '</td><td>' + escapeHtml(event.source) + '</td><td>' + escapeHtml(countryName(event.country)) + '</td><td>' + escapeHtml(cityCell(event)) + '</td><td>' + escapeHtml(event.device) + '</td><td>' + escapeHtml(event.browser) + '</td><td>' + escapeHtml(event.os) + '</td></tr>';
    }).join('') : '<tr><td colspan="7" class="empty-state">' + (language === 'ar' ? 'لا توجد زيارات بعد' : 'No visits yet') + '</td></tr>';
  }

  function renderCVActivity(events) {
    const rows = events.filter(function (event) { return event.type === 'cv_preview' || event.type === 'cv_download'; }).sort(function (a, b) { return new Date(b.timestamp) - new Date(a.timestamp); }).slice(0, 10);
    document.getElementById('cv-activity-body').innerHTML = rows.length ? rows.map(function (event) {
      return '<tr><td>' + formatDate(event.timestamp, true) + '</td><td>' + eventBadge(event.type) + dataTypeTag(event) + '</td><td>' + escapeHtml(event.source) + '</td><td>' + escapeHtml(countryName(event.country)) + '</td><td>' + escapeHtml(cityCell(event)) + '</td><td>' + escapeHtml(event.device) + '</td></tr>';
    }).join('') : '<tr><td colspan="6" class="empty-state">No CV activity</td></tr>';
  }

  function filteredLog(events) {
    const search = state.filters.search.toLowerCase();
    events = regionScoped(events);
    return events.filter(function (event) {
      if (state.filters.country && event.country !== state.filters.country) return false;
      if (state.filters.event && event.type !== state.filters.event) return false;
      if (state.filters.source && event.source !== state.filters.source) return false;
      if (search) {
        const haystack = [event.country, event.city, event.device, event.browser, event.os, event.section, event.source, event.site, event.type, event.utmSource, event.utmRegion].join(' ').toLowerCase();
        if (haystack.indexOf(search) === -1) return false;
      }
      return true;
    }).sort(function (a, b) { return new Date(b.timestamp) - new Date(a.timestamp); });
  }

  function renderActivityLog(events) {
    const rows = filteredLog(events);
    const pages = Math.max(1, Math.ceil(rows.length / state.pageSize));
    state.page = Math.min(state.page, pages);
    const start = (state.page - 1) * state.pageSize;
    const visible = rows.slice(start, start + state.pageSize);
    document.getElementById('activity-log-body').innerHTML = visible.length ? visible.map(function (event) {
      return '<tr><td>' + formatDate(event.timestamp, true) + '</td><td>' + eventBadge(event.type) + (event.section ? '<br><small>' + escapeHtml(event.section) + '</small>' : '') + '</td><td>' + escapeHtml(event.source) + '</td><td>' + escapeHtml(countryName(event.country)) + '</td><td>' + escapeHtml(cityCell(event)) + '</td><td>' + escapeHtml(event.device) + '</td><td>' + escapeHtml(event.browser) + '</td><td>' + escapeHtml(event.os) + '</td><td>' + dataTypeTag(event) + '</td></tr>';
    }).join('') : '<tr><td colspan="9" class="empty-state">No matching events</td></tr>';
    document.getElementById('log-count').textContent = formatNumber(rows.length) + (language === 'ar' ? ' حدث' : ' events') + ' · ' + state.page + ' / ' + pages;
    document.getElementById('log-prev').disabled = state.page <= 1;
    document.getElementById('log-next').disabled = state.page >= pages;
  }

  function populateCountryFilter(events) {
    const select = document.getElementById('log-country');
    const current = state.filters.country;
    const countries = Array.from(new Set(events.map(function (event) { return event.country || 'Unknown'; }))).sort();
    select.innerHTML = '<option value="">' + (language === 'ar' ? 'كل الدول' : 'All countries') + '</option>' + countries.map(function (country) {
      return '<option value="' + escapeHtml(country) + '">' + escapeHtml(countryName(country)) + '</option>';
    }).join('');
    select.value = current;
  }

  const pathLabels = {
    en: { '/': 'Home', '/index.html': 'Home', '/command-center/': 'Command Center', '/command-center': 'Command Center' },
    ar: { '/': 'الصفحة الرئيسية', '/index.html': 'الصفحة الرئيسية', '/command-center/': 'مركز العمليات', '/command-center': 'مركز العمليات' }
  };

  function pathLabel(value) {
    const path = value || '/';
    const labels = language === 'ar' ? pathLabels.ar : pathLabels.en;
    return labels[path] || path;
  }

  // Empty city = the free plan did not resolve it. Show a dash, never filler text.
  // The city cell also carries the campaign that produced the visit, so a row
  // reads "Riyadh · linkedin/KSA" and a UTM region can be tied to a city
  // without opening the CSV.
  function utmLabel(event) {
    if (!event) return '';
    const source = String(event.utmSource || event.utm_source || '').trim();
    const region = String(event.utmRegion || event.utm_region || '').trim();
    if (!source && !region) return '';
    return source && region ? source + '/' + region : (source || region);
  }

  function cityCell(event) {
    const city = event && event.city ? String(event.city).trim() : '';
    const utm = utmLabel(event);
    const base = (!city || city === 'Not collected') ? '' : city;
    if (!base && !utm) return '—';
    if (!utm) return base;
    return base ? base + ' · ' + utm : utm;
  }

  function geoLabel(value, kind) {
    if (!value || value === 'Unknown') return language === 'ar' ? 'غير معروف' : 'Unknown';
    if (value === 'Not collected') {
      // A missing city is not an error: the free plan does not resolve cities in
      // most countries. An empty cell says that honestly.
      if (kind === 'city') return '—';
      return language === 'ar' ? 'غير متاحة' : 'Not collected';
    }
    return kind === 'country' ? countryName(value) : value;
  }

  function renderGeoPanels(visits) {
    renderBars('country-bars', countBy(visits, 'country').map(function (entry) {
      return { name: geoLabel(entry.name, 'country'), value: entry.value };
    }));
    renderBars('city-bars', countBy(visits, 'city').map(function (entry) {
      return { name: geoLabel(entry.name, 'city'), value: entry.value };
    }));
    renderBars('path-bars', countBy(visits, 'path').map(function (entry) {
      return { name: pathLabel(entry.name), value: entry.value };
    }));
  }

  // Makes it obvious that every copy of this dashboard (Cloudflare + GitHub)
  // reads one shared store, so the numbers can never disagree.
  // Gulf breakdown: only the markets the CV is actually sent to get their own
  // number. Kuwait is deliberately NOT here — no outreach goes there, so a
  // permanent 0 in the row was just noise. Add { code: 'KW', … } back if that
  // ever changes.
  var GULF_COUNTRIES = [
    { code: 'SA', ar: 'السعودية', en: 'Saudi Arabia' },
    { code: 'AE', ar: 'الإمارات', en: 'UAE' },
    { code: 'QA', ar: 'قطر', en: 'Qatar' },
    { code: 'BH', ar: 'البحرين', en: 'Bahrain' },
    { code: 'OM', ar: 'عمان', en: 'Oman' }
  ];

  function renderGulf(rangeEvents) {
    var grid = document.getElementById('gcc-grid');
    if (!grid) return;
    var counts = {};
    rangeEvents.forEach(function (event) {
      var code = String(event.country || '').toUpperCase();
      counts[code] = (counts[code] || 0) + 1;
    });
    var total = 0;
    grid.innerHTML = GULF_COUNTRIES.map(function (country) {
      var value = counts[country.code] || 0;
      total += value;
      return '<div style="flex:0 0 auto;min-width:86px;border:1px solid rgba(127,163,214,.35);border-radius:9px;padding:7px 10px;text-align:center">'
        + '<span style="display:block;font-size:11.5px;opacity:.72;line-height:1.35;white-space:nowrap">' + (language === 'ar' ? country.ar : country.en) + '</span>'
        + '<strong style="display:block;font-size:16px;margin-top:2px;font-variant-numeric:tabular-nums">' + formatNumber(value) + '</strong>'
        + '</div>';
    }).join('');
    var badge = document.getElementById('gcc-total');
    if (badge) badge.textContent = (language === 'ar' ? 'الإجمالي ' : 'Total ') + formatNumber(total);
  }

  function paintSourceNote() {
    const target = document.getElementById('source-origin');
    if (!target) return;
    const here = location.hostname;
    const store = API_ORIGIN ? API_ORIGIN.replace(/^https:\/\//, '') : '';
    target.textContent = language === 'ar'
      ? 'أنت الآن على ' + here + ' · ' + (store ? 'البيانات من ' + store : 'البيانات على نفس الخادم') + ' · نفس الأرقام على كل النسخ'
      : 'you are on ' + here + ' · ' + (store ? 'data from ' + store : 'data on this same server') + ' · same numbers on every copy';
  }

  function renderDashboard() {
    paintSourceNote();
    if (!state.from || !state.to) return;
    const allInRange = eventsInRange(state.from, state.to);
    renderGulf(allInRange);
    const events = regionScoped(allInRange);
    const visits = visitsOnly(events);
    syncRegionToggle();
    const summary = window.PortfolioAnalytics.summarize(events);
    const durationDays = Math.max(1, Math.round((state.to - state.from) / 86400000) + 1);
    const previousTo = new Date(state.from.getTime() - 1);
    const previousFrom = new Date(state.from.getTime() - durationDays * 86400000);
    const previous = window.PortfolioAnalytics.summarize(eventsInRange(previousFrom, previousTo));
    const label = language === 'ar' ? 'مقارنة بالفترة السابقة' : 'vs previous period';

    document.getElementById('kpi-visits').textContent = formatNumber(summary.visits);
    document.getElementById('kpi-unique').textContent = formatNumber(summary.unique);
    document.getElementById('kpi-previews').textContent = formatNumber(summary.previews);
    document.getElementById('kpi-downloads').textContent = formatNumber(summary.downloads);
    document.getElementById('kpi-sessions').textContent = formatNumber(summary.sessions);
    document.getElementById('kpi-conversion').textContent = summary.conversion.toFixed(1) + '%';
    // "Stored Events" must report all-time stored rows, not the read-capped
    // slice the log view received. Falls back to the visible list offline.
    const storedTotal = state.cloudSplit && typeof state.cloudSplit.total === 'number'
      ? state.cloudSplit.total
      : null;
    document.getElementById('kpi-events').textContent =
      formatNumber(storedTotal !== null ? storedTotal : events.length);
    const eventsNote = document.getElementById('kpi-events-note');
    if (eventsNote) {
      eventsNote.textContent = storedTotal !== null
        ? (language === 'ar'
            ? 'المخزّن على الخادم · ' + formatNumber(events.length) + ' محمّلة للفلترة'
            : 'stored on the server · ' + formatNumber(events.length) + ' loaded for filtering')
        : (language === 'ar' ? 'سجل المتصفح فقط (بدون مزامنة)' : 'browser log only (not synced)');
    }
    const today = window.PortfolioAnalytics.startOfDay(new Date());
    const todayEnd = new Date(); todayEnd.setHours(23, 59, 59, 999);
    document.getElementById('kpi-today').textContent = formatNumber(visitsOnly(eventsInRange(today, todayEnd)).length);

    setComparison('compare-visits', summary.visits, previous.visits, label);
    setComparison('compare-unique', summary.unique, previous.unique, label);
    setComparison('compare-previews', summary.previews, previous.previews, label);
    setComparison('compare-downloads', summary.downloads, previous.downloads, label);
    setComparison('compare-sessions', summary.sessions, previous.sessions, label);

    renderLineChart(events);
    renderDonut('source-donut', 'source-legend', countBy(visits, 'source'));
    // Which published copy the visit came from (Cloudflare Pages / GitHub Pages).
    renderDonut('site-donut', 'site-legend', countBy(visits, 'site').map(function (entry) {
      return { name: siteLabelName(entry.name), value: entry.value };
    }));
    renderDonut('device-donut', 'device-legend', countBy(visits, 'device'));
    renderBars('browser-bars', countBy(visits, 'browser'));
    renderGeoPanels(visits);
    renderSectionBars(events);
    renderRecentVisits(visits);
    renderCVActivity(events);
    populateCountryFilter(events);
    renderActivityLog(events);
    document.getElementById('last-updated').textContent = formatDate(new Date(), true);
  }

  function showDashboard() {
    document.getElementById('login-screen').hidden = true;
    document.getElementById('analytics-app').hidden = false;
    // Restore the remembered period (and its custom dates) into the controls,
    // then paint the last known figures so no counter starts at zero.
    const periodSelect = document.getElementById('period-select');
    if (periodSelect) periodSelect.value = storedPeriod(state.period);
    if (state.period === 'custom' && state.customFrom && state.customTo) {
      document.getElementById('date-from').value = state.customFrom;
      document.getElementById('date-to').value = state.customTo;
      const fromField = document.getElementById('custom-from-field');
      const toField = document.getElementById('custom-to-field');
      if (fromField) fromField.hidden = false;
      if (toField) toField.hidden = false;
    }
    hydrateFromSnapshot();
    setRange(state.period);
    saveView();
    renderDashboard();
  }

  function showLogin() {
    document.getElementById('analytics-app').hidden = true;
    document.getElementById('login-screen').hidden = false;
  }

  function applyLanguage() {
    document.body.dataset.lang = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-ar]').forEach(function (element) {
      const value = element.getAttribute(language === 'ar' ? 'data-ar' : 'data-en');
      if (value !== null) element.textContent = value;
    });
    document.getElementById('language-toggle').textContent = language === 'ar' ? 'English' : 'العربية';
    document.title = language === 'ar' ? 'تحليلات المطور | سحابي ومحلي' : 'Developer Analytics | Cloud + Local';
    document.getElementById('analytics-root').setAttribute('aria-label', language === 'ar' ? 'تحليلات المطور السحابية والمحلية' : 'Cloud and local developer analytics');
    renderCloudStatus();
    if (!document.getElementById('analytics-app').hidden) renderDashboard();
  }

  function exportCSV() {
    const events = eventsInRange(state.from, state.to);
    const rows = filteredLog(events);
    const headers = ['Date & Time', 'Event', 'Source', 'UTM Source', 'UTM Region', 'Country', 'City', 'Device', 'Browser', 'OS', 'Section', 'Data Type'];
    const lines = [headers.join(',')].concat(rows.map(function (event) {
      return [event.timestamp, event.type, event.source, event.utmSource || event.utm_source || '', event.utmRegion || event.utm_region || '', countryName(event.country), event.city, event.device, event.browser, event.os, event.section || '', eventDataType(event)].map(function (value) {
        return '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"';
      }).join(',');
    }));
    const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-analytics-' + toInputDate(state.from) + '-to-' + toInputDate(state.to) + '.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLanguage();
    document.getElementById('developer-login-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      const input = document.getElementById('developer-password');
      const error = document.getElementById('login-error');
      const password = input.value;
      const token = document.getElementById('developer-token').value.trim();
      if (token) {
        sSet(sessionStorage, TOKEN_KEY, token);
        document.getElementById('developer-token').value = '';
        let failure = null;
        try {
          await refreshCloud({ strict: true });
        } catch (cloudError) {
          failure = cloudError;
        }
        if (failure && failure.message === 'unauthorized') {
          // Only a rejected token blocks entry.
          sRemove(sessionStorage, TOKEN_KEY);
          error.textContent = language === 'ar' ? 'رمز المسؤول غير صحيح.' : 'Incorrect admin token.';
          return;
        }
        // A server or network problem must not lock the owner out: the
        // dashboard opens in local mode, the status line states what failed and
        // Refresh Cloud keeps retrying once the service recovers.
        error.textContent = '';
        sSet(sessionStorage, AUTH_KEY, 'true');
        showDashboard();
        return;
      }
      if (!password) {
        error.textContent = language === 'ar' ? 'يرجى إدخال كلمة المرور أو رمز المسؤول.' : 'Please enter the password or admin token.';
        input.focus();
        return;
      }
      try {
        const digest = await sha256(password);
        if (digest === DEVELOPER_PASSWORD_SHA256) {
          error.textContent = '';
          input.value = '';
          sSet(sessionStorage, AUTH_KEY, 'true');
          showDashboard();
        } else {
          error.textContent = language === 'ar' ? 'كلمة المرور غير صحيحة.' : 'Incorrect developer password.';
          input.select();
        }
      } catch (cryptoError) {
        error.textContent = language === 'ar' ? 'التحقق غير متاح في هذا المتصفح. استخدم خادمًا محليًا أو متصفحًا حديثًا.' : 'Verification is unavailable in this browser. Use a local server or a modern browser.';
      }
    });
    document.getElementById('logout').addEventListener('click', function () {
      sRemove(sessionStorage, AUTH_KEY);
      sRemove(sessionStorage, TOKEN_KEY);
      state.cloudEvents = [];
      state.cloudStatus = 'local';
      state.cloudDetail = '';
      state.cloudLastSync = null;
      showLogin();
    });
    document.getElementById('language-toggle').addEventListener('click', function () {
      language = language === 'en' ? 'ar' : 'en';
      sSet(localStorage, LANGUAGE_KEY, language);
      applyLanguage();
    });
    document.getElementById('period-select').addEventListener('change', function () {
      const custom = this.value === 'custom';
      document.getElementById('custom-from-field').hidden = !custom;
      document.getElementById('custom-to-field').hidden = !custom;
      if (!custom) {
        setRange(this.value);
        renderDashboard();
      } else if (state.customFrom && state.customTo) {
        // Re-opening a saved custom range keeps the remembered dates.
        document.getElementById('date-from').value = state.customFrom;
        document.getElementById('date-to').value = state.customTo;
        setRange('custom');
        renderDashboard();
      }
    });
    document.getElementById('granularity-select').addEventListener('change', function () {
      state.granularity = this.value;
      renderDashboard();
    });
    document.getElementById('apply-filters').addEventListener('click', function () {
      const selected = document.getElementById('period-select').value;
      setRange(selected);
      saveView();
      renderDashboard();
    });
    document.getElementById('refresh-cloud').addEventListener('click', function () { refreshCloud(); });
    document.getElementById('export-csv').addEventListener('click', exportCSV);
    document.getElementById('print-report').addEventListener('click', function () { window.print(); });

  // "Clean Up Log" removes the events that should never have been counted —
  // automated agents and datacentre crawlers — from BOTH the browser log and
  // Cloudflare KV + D1. A two-step confirmation shows the exact count first,
  // so nothing is ever deleted blindly.
  async function purgeCloud(token, dryRun) {
    const response = await fetch(API_ORIGIN + '/api/analytics/purge' + (dryRun ? '?dry_run=1' : ''), {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.json();
  }

  function localNoiseCount() {
    const events = window.PortfolioAnalytics ? window.PortfolioAnalytics.getEvents() : [];
    return events.filter(function (event) {
      if (event.internal === true) return true;
      const device = String(event.device || 'Other');
      const browser = String(event.browser || 'Other');
      const os = String(event.os || 'Other');
      return device === 'Other' && browser === 'Other' && os === 'Other';
    }).length;
  }

  function removeLocalNoise() {
    if (!window.PortfolioAnalytics) return 0;
    const events = window.PortfolioAnalytics.getEvents();
    const keep = events.filter(function (event) {
      if (event.internal === true) return false;
      const device = String(event.device || 'Other');
      const browser = String(event.browser || 'Other');
      const os = String(event.os || 'Other');
      return !(device === 'Other' && browser === 'Other' && os === 'Other');
    });
    const cleared = events.length - keep.length;
    // Written back unchanged: the survivors keep their original id, timestamp
    // and synced flag, so cleaning the log never re-counts a real visit as a
    // brand-new one (the old re-logEvent path did exactly that).
    window.PortfolioAnalytics.replaceEvents(keep);
    return cleared;
  }

  async function runCleanup() {
    const isAr = language === 'ar';
    const token = sGet(sessionStorage, TOKEN_KEY);
    const localCount = localNoiseCount();
    let cloudPreview = null;

    if (token) {
      try {
        cloudPreview = await purgeCloud(token, true);
      } catch (error) { cloudPreview = { error: error.message }; }
    }

    const lines = [];
    lines.push(isAr ? 'ستُحذف الأحداث الآلية فقط (روبوتات وفاحصات)، ولن يُمسّ أي زيارة بشرية.' : 'Only automated events (bots and crawlers) are removed. No human visit is touched.');
    lines.push('');
    lines.push((isAr ? 'في هذا المتصفح: ' : 'In this browser: ') + localCount);
    if (cloudPreview && !cloudPreview.error) {
      lines.push((isAr ? 'في السحابة: ' : 'In the cloud: ') + cloudPreview.remove + ' ' + (isAr ? '(يبقى ' + cloudPreview.keep + ' زيارة بشرية)' : '(keeps ' + cloudPreview.keep + ' human visits)'));
      const r = cloudPreview.reasons || {};
      lines.push((isAr ? 'التفصيل: بلا هوية ' : 'Breakdown: unidentified ') + (r.unidentified_agent || 0) + (isAr ? ' · زاحف مراكز بيانات ' : ' · datacentre crawler ') + (r.datacenter_crawler || 0));
      if (typeof cloudPreview.d1Keep === 'number' || typeof cloudPreview.kvKeep === 'number') {
        lines.push((isAr ? 'المصدر: D1 ' : 'Source: D1 ') + (cloudPreview.d1Keep || 0) + (isAr ? ' · KV ' : ' · KV ') + (cloudPreview.kvKeep || 0));
      }
    } else if (!token) {
      lines.push(isAr ? 'السحابة: أدخل رمز المسؤول لتنقية السحابة أيضًا.' : 'Cloud: enter the admin token to clean the cloud too.');
    } else {
      lines.push(isAr ? 'السحابة: تعذّرت القراءة المسبقة (' + cloudPreview.error + ').' : 'Cloud: preview failed (' + cloudPreview.error + ').');
    }
    lines.push('');
    lines.push(isAr ? 'هل تريد المتابعة؟' : 'Continue?');

    if (!window.confirm(lines.join('\n'))) return;

    const removedLocal = removeLocalNoise();
    let cloudResult = null;
    if (token) {
      try { cloudResult = await purgeCloud(token, false); } catch (error) { cloudResult = { error: error.message }; }
    }

    state.page = 1;
    if (typeof refreshCloud === 'function') {
      try { await refreshCloud(); } catch (error) { /* keep local view */ }
    }
    renderDashboard();

    const done = [];
    done.push((isAr ? 'حُذف محليًا: ' : 'Removed locally: ') + removedLocal);
    if (cloudResult && !cloudResult.error) {
      done.push((isAr ? 'حُذف من السحابة: ' : 'Removed from cloud: ') + cloudResult.removed + (cloudResult.d1Removed ? ' (+' + cloudResult.d1Removed + ' D1)' : ''));
      done.push((isAr ? 'بقيت: ' : 'Kept: ') + cloudResult.keep);
    } else if (cloudResult && cloudResult.error) {
      done.push((isAr ? 'فشلت السحابة: ' : 'Cloud failed: ') + cloudResult.error);
    }
    window.alert(done.join('\n'));
  }

    // ── Purge EU / datacenters ─────────────────────────────────────────────
    // The profile targets Egypt and the Gulf, so visits that geolocate to a
    // European hosting region (Amsterdam, Dublin, …) or to a cloud data centre
    // (Manassas, Ashburn, San Jose, The Dalles) are pure noise. Two steps:
    // preview the exact count, then confirm.
    // US is included on purpose: every US row in the log came from a cloud
    // region (Des Moines/Boardman/Boydton/Prineville/Moncks Corner …) or a
    // browser the CV was never sent to. Remove 'US' from this list if a real
    // American lead ever shows up.
    var PURGE_SCOPE = {
      countries: ['NL', 'IE', 'DE', 'FR', 'GB', 'US'],
      cities: ['Amsterdam', 'Dublin', 'Manassas', 'Ashburn', 'San Jose', 'The Dalles', 'Council Bluffs', 'Groningen']
    };

    function purgeScopeCloud(token, dryRun) {
      return fetch(API_ORIGIN + '/api/analytics/purge-scope', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ countries: PURGE_SCOPE.countries, cities: PURGE_SCOPE.cities, dry_run: dryRun })
      }).then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      });
    }

    function inPurgeScope(event) {
      var code = String(event.country || '').toUpperCase();
      var city = String(event.city || '').toLowerCase();
      return PURGE_SCOPE.countries.indexOf(code) !== -1 ||
        PURGE_SCOPE.cities.some(function (name) { return name.toLowerCase() === city; });
    }

    function purgeScopeLocal() {
      if (!window.PortfolioAnalytics) return 0;
      var events = window.PortfolioAnalytics.getEvents();
      var keep = events.filter(function (event) { return !inPurgeScope(event); });
      var cleared = events.length - keep.length;
      window.PortfolioAnalytics.replaceEvents(keep);
      return cleared;
    }

    async function runPurgeScope() {
      var isAr = language === 'ar';
      var token = sGet(sessionStorage, TOKEN_KEY);
      if (!token) {
        window.alert(isAr ? 'اكتب توكن Cloudflare الإداري الأول.' : 'Enter the Cloudflare admin token first.');
        return;
      }
      var localCount = (window.PortfolioAnalytics ? window.PortfolioAnalytics.getEvents() : []).filter(inPurgeScope).length;

      var preview;
      try { preview = await purgeScopeCloud(token, true); }
      catch (error) { window.alert((isAr ? 'فشلت المعاينة: ' : 'Preview failed: ') + error.message); return; }

      var text = (isAr ? 'حذف زيارات أوروبا والداتا سنتر\n\n' : 'Purge EU / datacenter visits\n\n') +
        (isAr ? 'الدول: ' : 'Countries: ') + PURGE_SCOPE.countries.join(', ') + '\n' +
        (isAr ? 'المدن: ' : 'Cities: ') + PURGE_SCOPE.cities.join(', ') + '\n\n' +
        (isAr ? 'في هذا المتصفح: ' : 'In this browser: ') + localCount + '\n' +
        (isAr ? 'في السحابة: ' : 'In the cloud: ') + (preview.matched || 0) +
        ' (D1 ' + ((preview.d1 && preview.d1.matched) || 0) + ' · KV ' + ((preview.kv && preview.kv.matched) || 0) + ')\n\n' +
        (isAr ? 'الحذف نهائي — هل تريد المتابعة؟' : 'Deletion is permanent — continue?');
      if (!window.confirm(text)) return;

      var localRemoved = purgeScopeLocal();
      var result;
      try { result = await purgeScopeCloud(token, false); }
      catch (error) { window.alert((isAr ? 'فشل الحذف من السحابة: ' : 'Cloud delete failed: ') + error.message); return; }

      window.alert(
        (isAr ? 'حُذف من هذا المتصفح: ' : 'Removed from this browser: ') + localRemoved + '\n' +
        (isAr ? 'حُذف من السحابة: ' : 'Removed from the cloud: ') + (result.removed || 0) +
        ' (D1 ' + ((result.d1 && result.d1.removed) || 0) + ' · KV ' + ((result.kv && result.kv.removed) || 0) + ')'
      );
      refreshCloud();
    }

    // ── Purge Alexandria ───────────────────────────────────────────────────
    // Removes the owner's own visits (city = PURGE_CITY) from this browser AND
    // from the cloud, in two steps: preview the count, then confirm. Every
    // other city is untouched — the worker only deletes LOWER(city)=LOWER(?) .
    var PURGE_CITY = 'Alexandria';

    function purgeCityCloud(token, city, dryRun) {
      return fetch(API_ORIGIN + '/api/analytics/purge-city', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ city: city, dry_run: dryRun })
      }).then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      });
    }

    function purgeCityLocal(city) {
      if (!window.PortfolioAnalytics) return 0;
      var wanted = String(city || '').toLowerCase();
      var events = window.PortfolioAnalytics.getEvents();
      var keep = events.filter(function (event) {
        return String(event.city || '').toLowerCase() !== wanted;
      });
      var cleared = events.length - keep.length;
      window.PortfolioAnalytics.replaceEvents(keep);
      return cleared;
    }

    async function runPurgeCity() {
      var isAr = language === 'ar';
      var token = sGet(sessionStorage, TOKEN_KEY);
      if (!token) {
        window.alert(isAr ? 'اكتب توكن Cloudflare الإداري الأول.' : 'Enter the Cloudflare admin token first.');
        return;
      }
      var localCount = (window.PortfolioAnalytics ? window.PortfolioAnalytics.getEvents() : [])
        .filter(function (event) { return String(event.city || '').toLowerCase() === PURGE_CITY.toLowerCase(); }).length;

      var preview = null;
      try { preview = await purgeCityCloud(token, PURGE_CITY, true); }
      catch (error) { window.alert((isAr ? 'فشلت المعاينة: ' : 'Preview failed: ') + error.message); return; }

      var cloudCount = preview.matched || 0;
      var text = (isAr ? 'زيارات مسجّلة من ' : 'Visits logged from ') + PURGE_CITY + (isAr ? ' (دي زياراتك أنت)\n' : ' (these are yours)\n') +
        (isAr ? 'في هذا المتصفح: ' : 'In this browser: ') + localCount + '\n' +
        (isAr ? 'في السحابة: ' : 'In the cloud: ') + cloudCount +
        ' (D1 ' + ((preview.d1 && preview.d1.matched) || 0) + ' · KV ' + ((preview.kv && preview.kv.matched) || 0) + ')\n\n' +
        (isAr ? 'الحذف نهائي — هل تريد المتابعة؟' : 'Deletion is permanent — continue?');
      if (!window.confirm(text)) return;

      var localRemoved = purgeCityLocal(PURGE_CITY);
      var result = null;
      try { result = await purgeCityCloud(token, PURGE_CITY, false); }
      catch (error) { window.alert((isAr ? 'فشل الحذف من السحابة: ' : 'Cloud delete failed: ') + error.message); return; }

      window.alert(
        (isAr ? 'حُذف من هذا المتصفح: ' : 'Removed from this browser: ') + localRemoved + '\n' +
        (isAr ? 'حُذف من السحابة: ' : 'Removed from the cloud: ') + (result.removed || 0) +
        ' (D1 ' + ((result.d1 && result.d1.removed) || 0) + ' · KV ' + ((result.kv && result.kv.removed) || 0) + ')\n' +
        (isAr ? 'باقي في السجل: ' : 'Kept in the log: ') + Math.max(0, cloudCount - (result.removed || 0))
      );
      refreshCloud();
    }

    document.getElementById('clear-local').addEventListener('click', async function () {
      await runCleanup();
    });
    var purgeCityBtn = document.getElementById('purge-city');
    if (purgeCityBtn) {
      purgeCityBtn.addEventListener('click', function () { runPurgeCity(); });
    }
    var purgeScopeBtn = document.getElementById('purge-scope');
    if (purgeScopeBtn) {
      purgeScopeBtn.addEventListener('click', function () { runPurgeScope(); });
    }
    var regionInput = document.getElementById('log-region-only');
    if (regionInput) {
      regionInput.checked = state.regionOnly;
      regionInput.addEventListener('change', function () {
        state.regionOnly = this.checked;
        state.page = 1;
        saveView();
        renderDashboard();
      });
    }
    ['log-country', 'log-event', 'log-source'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', function () {
        state.filters[id.replace('log-', '')] = this.value;
        state.page = 1;
        renderDashboard();
      });
    });
    document.getElementById('log-search').addEventListener('input', function () {
      state.filters.search = this.value;
      state.page = 1;
      renderDashboard();
    });
    document.getElementById('log-page-size').addEventListener('change', function () {
      state.pageSize = Number(this.value);
      state.page = 1;
      renderDashboard();
    });
    document.getElementById('log-prev').addEventListener('click', function () { state.page -= 1; renderDashboard(); });
    document.getElementById('log-next').addEventListener('click', function () { state.page += 1; renderDashboard(); });

    if (sGet(sessionStorage, AUTH_KEY) === 'true') {
      showDashboard();
      if (sGet(sessionStorage, TOKEN_KEY)) refreshCloud();
    }
  });
})();
