// LocalTieout privacy-friendly usage measurement (GoatCounter, cookieless).
// Off unless window.LT_ANALYTICS.goatcounterCode is set (see analytics-config.js).
//
// Uses GoatCounter's image-pixel endpoint directly instead of count.js, because count.js
// always attaches the full query string (location.search) — which can contain
// ?license_key=... after checkout — and the full referrer URL.
// We send only: page path (no query/hash) or a whitelisted event name, the referrer
// origin (or a whitelisted utm_source), and screen width. Never statement contents,
// transaction text, amounts, file names, account numbers, query strings or hashes.
(function () {
  "use strict";
  var cfg = window.LT_ANALYTICS || {};
  var code = String(cfg.goatcounterCode || "").trim().toLowerCase();
  var valid = /^[a-z0-9][a-z0-9-]{0,62}$/.test(code);
  var ENDPOINT = valid ? "https://" + code + ".goatcounter.com/count" : "";
  var ALLOWED = /^(statement-converted|sample-loaded|tieout-(tied|mismatch|unchecked|error)|export-(csv|simple|xlsx|qbo|ofx|copy)|export-blocked-(pro|limit|empty)|feedback-(submit-(parsing|suggestion|other)|sent|failed|unavailable)|purchase-interest-(lifetime|pass|upgrade-dialog))$/;

  function optedOut() {
    try { if (localStorage.getItem("lt-analytics-optout") === "1") return true; } catch (e) { /* ignore */ }
    return navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.msDoNotTrack === "1" || navigator.globalPrivacyControl === true;
  }

  function pagePath() {
    var p = location.pathname.replace(/index\.html$/, "");
    return p || "/";
  }

  // Campaign tag: only a short, plain utm_source / ref value is kept.
  function campaign() {
    try {
      var q = new URLSearchParams(location.search);
      var v = q.get("utm_source") || q.get("ref") || "";
      return /^[a-z0-9._-]{1,40}$/i.test(v) ? v.toLowerCase() : "";
    } catch (e) { return ""; }
  }

  // Referrer: origin only (scheme + host), never the referring path or query.
  function refOrigin() {
    try {
      if (!document.referrer) return "";
      var u = new URL(document.referrer);
      if (u.origin === location.origin) return ""; // internal navigation
      return u.origin;
    } catch (e) { return ""; }
  }

  function hit(path, isEvent, ref) {
    if (!valid || optedOut()) return;
    var url = ENDPOINT + "?p=" + encodeURIComponent(path) + (isEvent ? "&e=1" : "") +
      (ref ? "&r=" + encodeURIComponent(ref) : "") + "&s=" + (window.screen ? window.screen.width : "");
    try { var img = new Image(); img.referrerPolicy = "no-referrer"; img.src = url; } catch (e) { /* ignore */ }
  }

  function track(name) {
    if (!ALLOWED.test(String(name))) return; // whitelist: arbitrary strings are never sent
    hit(String(name), true, "");
  }

  window.ltTrack = track;
  window.ltAnalyticsEnabled = valid && !optedOut();

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-lt-event]") : null;
    if (t) track(t.getAttribute("data-lt-event"));
  }, true);

  // Purchase interest: purchase buttons are disabled until checkout opens, and disabled
  // buttons swallow clicks, so detect clicks by position instead.
  document.addEventListener("pointerdown", function (e) {
    var btns = document.querySelectorAll("[data-buy]");
    for (var i = 0; i < btns.length; i++) {
      var r = btns[i].getBoundingClientRect();
      if (r.width && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        track("purchase-interest-" + (btns[i].getAttribute("data-buy") === "pass" ? "pass" : "lifetime"));
        return;
      }
    }
  }, true);

  if (!valid || optedOut()) return;
  var c = campaign();
  hit(pagePath(), false, c ? "utm_source=" + c : refOrigin());
})();
