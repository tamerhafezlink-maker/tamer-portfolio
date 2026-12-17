/* ------------------------------------------------------------------
   Portfolio analytics — no server, no cookies, no personal data.
   Counters live on a free public counter network (abacus) so the numbers
   are shared by every visitor. Country comes from a keyless IP lookup
   (ipwho.is), cached locally for 6 hours.
   Request budget matters: that free service refills about one request
   per second, so every page view sends only 4-5 counters, spaced out.
   ------------------------------------------------------------------ */
(function (global) {
  'use strict';

  var NS = 'tmh-pf-7k2q9d';
  var API = 'https://abacus.jasoncameron.dev';
  var GEO_URL = 'https://ipwho.is/';
  var LOG_KEY = 'tmh_visits_v1';
  var GEO_KEY = 'tmh_geo_v1';
  var SID_KEY = 'tmh_session_flag_v1';
  var VID_KEY = 'tmh_visitor_id_v1';
  var GEO_TTL_MS = 6 * 60 * 60 * 1000;
  var LOG_MAX = 200;
  var HIT_GAP_MS = 300;

  var memory = {};
  function getItem(store, key) {
    try { return global[store].getItem(key); } catch (e) { return memory[store + key] || null; }
  }
  function setItem(store, key, value) {
    try { global[store].setItem(key, value); } catch (e) { memory[store + key] = value; }
  }

  function isoDay(d) {
    var t = d || new Date();
    var m = String(t.getMonth() + 1), day = String(t.getDate());
    return t.getFullYear() + '-' + (m.length < 2 ? '0' + m : m) + '-' + (day.length < 2 ? '0' + day : day);
  }
  function lastDays(n) {
    var out = [], i;
    for (i = n - 1; i >= 0; i--) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      out.push(isoDay(d));
    }
    return out;
  }

  function pageSlug() {
    var p = (global.location && global.location.pathname) || '/';
    if (p.indexOf('/command-center') === 0) return 'command-center';
    if (p.indexOf('/developer-analytics') === 0) return 'developer';
    if (/\/404/.test(p)) return '404';
    return 'home';
  }

  function deviceClass(ua) {
    ua = ua || '';
    if (/iPad|Tablet/i.test(ua)) return 'tablet';
    if (/Mobi|Android|iPhone|iPod/i.test(ua)) return 'mobile';
    return 'desktop';
  }
  function browserName(ua) {
    ua = ua || '';
    if (/Edg\//.test(ua)) return 'Edge';
    if (/OPR\/|Opera/.test(ua)) return 'Opera';
    if (/SamsungBrowser/.test(ua)) return 'Samsung';
    if (/Firefox\//.test(ua)) return 'Firefox';
    if (/Chrome\//.test(ua)) return 'Chrome';
    if (/Safari\//.test(ua)) return 'Safari';
    return 'أخرى';
  }
  function osName(ua) {
    ua = ua || '';
    if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
    if (/Android/.test(ua)) return 'Android';
    if (/Windows/.test(ua)) return 'Windows';
    if (/Mac OS X/.test(ua)) return 'macOS';
    if (/Linux/.test(ua)) return 'Linux';
    return 'أخرى';
  }
  function sourceSlug(ref) {
    if (!ref) return 'direct';
    var h = '';
    try { h = new URL(ref).hostname.toLowerCase(); } catch (e) { return 'other'; }
    if (/linkedin/.test(h)) return 'linkedin';
    if (/wa\.me|whatsapp/.test(h)) return 'whatsapp';
    if (/google\./.test(h)) return 'google';
    if (/facebook|fb\./.test(h)) return 'facebook';
    if (/github\.io|github\.com/.test(h)) return 'github';
    if (/bing\.|duckduckgo|yahoo\./.test(h)) return 'search';
    return 'other';
  }

  /* ---------------- counters: one queued worker, spaced requests ---- */
  var queue = [], pumping = false;

  function request(path) {
    return fetch(API + path, { mode: 'cors', cache: 'no-store' })
      .then(function (r) {
        if (r.status === 429) return { retry: true };
        if (r.status === 404) return { value: 0 };   // العدّاد لسه مش موجود = صفر
        if (!r.ok) return null;
        return r.json().catch(function () { return null; });
      })
      .catch(function () { return null; });
  }

  function pump() {
    if (pumping || !queue.length) return;
    pumping = true;
    var job = queue.shift();
    request('/hit/' + NS + '/' + encodeURIComponent(job.key))
      .then(function (res) {
        if (res && res.retry) { queue.unshift(job); schedule();
          return; }
        if (job.resolve) job.resolve(res && typeof res.value === 'number' ? res.value : null);
      })
      .catch(function () { if (job.resolve) job.resolve(null); })
      .then(function () {
        pumping = false;
        if (queue.length) schedule();
      });
  }
  function schedule() { setTimeout(pump, HIT_GAP_MS); }

  function hit(key) {
    return new Promise(function (resolve) {
      queue.push({ key: key, resolve: resolve });
      pump();
    });
  }

  function read(key) {
    return request('/get/' + NS + '/' + encodeURIComponent(key))
      .then(function (res) {
        if (!res || res.retry) return null;              // مشكلة شبكة أو حد معدل → إعادة محاولة
        return typeof res.value === 'number' ? res.value : 0;
      })
      .catch(function () { return null; });
  }

  // Reads a set of counters gently: 2 at a time, 150ms apart, one retry.
  function readMany(keys, concurrency) {
    var out = {}, list = keys.slice(), running = 0, i = 0, limit = concurrency || 4;

    return new Promise(function (resolve) {
      function kick() {
        if (i >= list.length && running === 0) { resolve(out); return; }
        while (running < limit && i < list.length) {
          (function (key) {
            i++; running++;
            read(key)
              .then(function (v) {
                if (v !== null) { out[key] = v; return null; }
                return new Promise(function (d) { setTimeout(d, 1500); })
                  .then(function () { return read(key); })
                  .then(function (v2) { out[key] = v2; });
              })
              .catch(function () { out[key] = null; })
              .then(function () { running--; setTimeout(kick, 100); });
          })(list[i]);
        }
      }
      kick();
    });
  }


  // قراءة متتالية هادية: العدّاد المجاني بيسمح بعدد طلبات محدود في الدقيقة،
  // فبنقرأ واحد ورا التاني وبنبلّغ الصفحة بكل قيمة أول ما توصل.
  function readSequence(keys, onEach, gapMs) {
    var gap = gapMs || 1100;
    var index = 0;
    return new Promise(function (resolve) {
      function step() {
        if (index >= keys.length) { resolve(); return; }
        var key = keys[index++];
        read(key)
          .then(function (v) {
            if (v === null) return new Promise(function (d) { setTimeout(d, 2500); }).then(function () { return read(key); });
            return v;
          })
          .then(function (v) {
            if (onEach) onEach(key, v);
          })
          .catch(function () { if (onEach) onEach(key, null); })
          .then(function () { setTimeout(step, gap); });
      }
      step();
    });
  }

  /* ---------------- geo ---------------- */
  function cachedGeo() {
    var raw = getItem('localStorage', GEO_KEY);
    if (!raw) return null;
    try {
      var g = JSON.parse(raw);
      if (!g || !g.t || (Date.now() - g.t) > GEO_TTL_MS) return null;
      return g;
    } catch (e) { return null; }
  }

  function lookupGeo() {
    var cached = cachedGeo();
    if (cached) return Promise.resolve(cached);
    return fetch(GEO_URL, { mode: 'cors', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || j.success === false) return null;
        var g = {
          t: Date.now(),
          cc: String(j.country_code || '').toUpperCase(),
          country: j.country || '',
          city: j.city || '',
          flag: j.flag && j.flag.emoji ? j.flag.emoji : ''
        };
        setItem('localStorage', GEO_KEY, JSON.stringify(g));
        return g;
      })
      .catch(function () { return null; });
  }

  /* ---------------- local visit log (this device only) -------------- */
  function localLog() {
    var raw = getItem('localStorage', LOG_KEY);
    if (!raw) return [];
    try { var a = JSON.parse(raw); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function pushLog(entry) {
    var log = localLog();
    log.unshift(entry);
    if (log.length > LOG_MAX) log.length = LOG_MAX;
    setItem('localStorage', LOG_KEY, JSON.stringify(log));
  }
  function visitorId() {
    var id = getItem('localStorage', VID_KEY);
    if (!id) {
      id = 'v' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
      setItem('localStorage', VID_KEY, id);
    }
    return id;
  }

  /* ---------------- record one page view ---------------- */
  function record() {
    var ua = (global.navigator && global.navigator.userAgent) || '';
    var page = pageSlug();
    if (page === 'developer') return Promise.resolve(null); // the dashboard never counts itself

    var firstInSession = !getItem('sessionStorage', SID_KEY);
    if (firstInSession) setItem('sessionStorage', SID_KEY, '1');

    return lookupGeo().then(function (geo) {
      var cc = (geo && geo.cc) || 'XX';
      var day = isoDay();
      var src = sourceSlug(global.document && global.document.referrer);

      // 4 counters per view (5 on the first view of a session)
      hit('views');
      hit('day-' + day);
      hit('cc-' + cc);
      hit('page-' + page);
      if (src === 'linkedin' || src === 'whatsapp' || src === 'direct') hit('ref-' + src);
      if (firstInSession) hit('sessions');

      pushLog({
        t: Date.now(),
        cc: cc,
        country: (geo && geo.country) || 'غير معروف',
        city: (geo && geo.city) || '',
        flag: (geo && geo.flag) || '',
        page: page,
        src: src,
        device: deviceClass(ua),
        browser: browserName(ua),
        os: osName(ua),
        vid: visitorId()
      });
      return geo;
    }).catch(function () { return null; });
  }

  /* ---------------- reference lists ---------------- */
  var ARAB = [
    ['EG', 'مصر'], ['SA', 'السعودية'], ['AE', 'الإمارات'], ['KW', 'الكويت'], ['QA', 'قطر'],
    ['BH', 'البحرين'], ['OM', 'عمان'], ['JO', 'الأردن'], ['LB', 'لبنان'], ['SY', 'سوريا'],
    ['IQ', 'العراق'], ['PS', 'فلسطين'], ['YE', 'اليمن'], ['LY', 'ليبيا'], ['TN', 'تونس'],
    ['DZ', 'الجزائر'], ['MA', 'المغرب'], ['SD', 'السودان'], ['MR', 'موريتانيا'], ['SO', 'الصومال'],
    ['DJ', 'جيبوتي'], ['KM', 'جزر القمر']
  ];
  var PAGES = [['home', 'الصفحة الرئيسية'], ['command-center', 'Command Center'], ['404', 'صفحة الخطأ']];

  global.TMHAnalytics = {
    NS: NS,
    record: record,
    hit: hit,
    read: read,
    readMany: readMany,
    readSequence: readSequence,
    localLog: localLog,
    clearLocalLog: function () { setItem('localStorage', LOG_KEY, '[]'); },
    lookupGeo: lookupGeo,
    isoDay: isoDay,
    lastDays: lastDays,
    ARAB: ARAB,
    PAGES: PAGES,
    deviceClass: deviceClass,
    browserName: browserName,
    osName: osName,
    sourceSlug: sourceSlug
  };

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', record);
    } else {
      record();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
