/* ============================================================
   AMOUR JEWELS — Cookie notice
   ------------------------------------------------------------
   Today the site uses ONLY essential storage (sign-in cookies, your bag, saved
   addresses, currency…) and no analytics or advertising, so the notice simply
   explains that and links to the full details (privacy-terms.html#cookies).

   If you later switch analytics on (js/store-config.js → ANALYTICS.enabled = true
   with a GA4 / Meta Pixel id), the SAME notice automatically offers a choice —
   "Essential only" or "Accept analytics" — and analytics never loads until the
   visitor accepts. The choice is remembered in amour_cookie_notice_v1.
   ============================================================ */
(function () {
  'use strict';
  var KEY = 'amour_cookie_notice_v1', VER = 1;

  function read() { try { var c = JSON.parse(localStorage.getItem(KEY)); return c && c.v === VER ? c : null; } catch (e) { return null; } }
  function write(analytics) { try { localStorage.setItem(KEY, JSON.stringify({ v: VER, analytics: !!analytics, at: new Date().toISOString() })); } catch (e) {} }
  function analyticsConfigured() {
    return typeof ANALYTICS !== 'undefined' && ANALYTICS.enabled && (ANALYTICS.ga4 || ANALYTICS.metaPixel);
  }

  /* used by main.js: analytics may start only after an explicit "Accept analytics" */
  window.consentAnalytics = function () { var c = read(); return !!(c && c.analytics); };

  function close() { var n = document.getElementById('ckNotice'); if (n) n.remove(); }

  function show() {
    close();
    var choice = analyticsConfigured();
    var n = document.createElement('div');
    n.id = 'ckNotice'; n.className = 'ck-notice';
    n.setAttribute('role', 'region'); n.setAttribute('aria-label', 'Cookie notice');
    n.innerHTML =
      '<p><b>Cookies &amp; your data.</b> We use cookies and your browser’s storage to keep you signed in, remember your bag and saved addresses, and process your orders. ' +
      (choice ? 'We’d also like to use analytics cookies to improve the site — only if you agree. '
              : 'We don’t use advertising or tracking cookies. ') +
      '<a href="privacy-terms.html#cookies">How we use your data</a></p>' +
      '<div class="ck-acts">' +
      (choice ? '<button type="button" class="ck-btn" data-ck="essential">Essential only</button><button type="button" class="ck-btn dark" data-ck="analytics">Accept analytics</button>'
              : '<button type="button" class="ck-btn dark" data-ck="essential">OK, got it</button>') +
      '</div>';
    document.body.appendChild(n);
    n.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ck]');
      if (!b) return;
      var was = window.consentAnalytics();
      var yes = b.getAttribute('data-ck') === 'analytics';
      write(yes);
      close();
      if (yes && typeof loadAnalytics === 'function') loadAnalytics();
      if (!yes && was) location.reload();            /* analytics scripts already loaded can only be removed by reloading */
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!read()) show();
    /* "Review my cookie choice" buttons (privacy page) reopen the notice */
    document.addEventListener('click', function (e) { if (e.target.closest('[data-cookie-settings]')) show(); });
  });
  window.openCookieNotice = show;
})();
