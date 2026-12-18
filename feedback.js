// LocalTieout in-page feedback form.
// Sends ONLY: category, message, optional issuer name, optional reply email, page path
// (no query string), browser user agent. Never reads or sends the uploaded PDF, extracted
// transactions, amounts, balances or file names. No success message unless the receiving
// service confirms delivery.
(function () {
  "use strict";
  var form = document.getElementById("feedback-form");
  if (!form) return;
  var cfg = window.LT_FEEDBACK || {};
  var key = String(cfg.accessKey || "").trim();
  var ENDPOINTS = {
    silentforms: "https://silentforms.com/api/submit",
    web3forms: "https://api.web3forms.com/submit",
  };
  var endpoint = ENDPOINTS[cfg.provider] || "";
  // FormSubmit: the endpoint contains the form's random id (used as accessKey). The id
  // replaces the receiving email address, so the address is not exposed in public files.
  if (cfg.provider === "formsubmit" && /^[a-f0-9]{16,64}$/i.test(key)) endpoint = "https://formsubmit.co/ajax/" + key;
  var enabled = !!key && !!endpoint;
  var status = document.getElementById("fb-status");
  var btn = document.getElementById("fb-submit");
  var track = function (n) { try { window.ltTrack && window.ltTrack(n); } catch (e) {} };

  if (!enabled) {
    var note = document.getElementById("fb-availability");
    if (note) note.hidden = false;
  }

  function say(msg, cls) { status.textContent = msg; status.className = "small " + (cls || ""); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var message = document.getElementById("fb-message").value.trim();
    var catEl = form.querySelector('input[name="fb-category"]:checked');
    var category = catEl ? catEl.value : "other";
    if (["parsing", "suggestion", "other"].indexOf(category) < 0) category = "other";
    if (message.length < 3) { say("Please write a short message first.", "err"); return; }
    if (document.getElementById("fb-website").value) { say("Could not send feedback.", "err"); return; } // honeypot

    track("feedback-submit-" + category);
    if (!enabled) {
      say("Sorry — feedback sending isn’t available yet, so your message was NOT sent. Please keep it and try again later.", "err");
      track("feedback-unavailable");
      return;
    }

    var email = document.getElementById("fb-email").value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say("That email address doesn’t look valid. Fix it or leave it empty.", "err"); return; }

    var payload = cfg.provider === "formsubmit" ? {
      _subject: "LocalTieout feedback: " + category,
      _template: "table",
      _captcha: "false",
      category: category,
      message: message.slice(0, 1500),
      issuer: document.getElementById("fb-issuer").value.trim().slice(0, 60),
      page: location.pathname,
      browser: navigator.userAgent,
    } : {
      accessKey: key,
      subject: "LocalTieout feedback: " + category,
      from_name: "LocalTieout feedback",
      category: category,
      message: message.slice(0, 1500),
      issuer: document.getElementById("fb-issuer").value.trim().slice(0, 60),
      page: location.pathname,
      browser: navigator.userAgent,
    };
    if (email) payload.email = email;
    if (cfg.provider === "web3forms") payload.botcheck = "";

    btn.disabled = true;
    say("Sending…");
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        var ok = res.ok && (data.success === true || data.success === "true" || data.ok === true || data.status === "success");
        if (ok) {
          say("Thanks! Your feedback was sent.", "ok");
          form.reset();
          track("feedback-sent");
        } else {
          say("Sorry, your feedback was NOT sent (service error). Please try again later.", "err");
          track("feedback-failed");
        }
      });
    }).catch(function () {
      say("Sorry, your feedback was NOT sent (network error). Please try again later.", "err");
      track("feedback-failed");
    }).then(function () { btn.disabled = false; });
  });
})();
