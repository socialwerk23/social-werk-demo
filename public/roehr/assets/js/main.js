/* Röhr GmbH – gemeinsames Skript (ohne Framework) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header: Schatten beim Scrollen ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1080) setOpen(false); });
  }

  /* ---------- Einblenden ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Hochzählende Zahlen ---------- */
  var counters = document.querySelectorAll("[data-count]");
  var fmt = function (n) { return n.toLocaleString("de-DE"); };
  var runCounter = function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1400, start = null;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && !reduceMotion) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) {
      el.textContent = (el.getAttribute("data-prefix") || "") + "0" + (el.getAttribute("data-suffix") || "");
      co.observe(el);
    });
  }

  /* ---------- Lange Bewertungen einklappen ---------- */
  document.querySelectorAll(".review blockquote").forEach(function (bq) {
    if (bq.textContent.trim().length < 300) return;
    bq.classList.add("is-clamped");
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "review__more"; btn.textContent = "Weiterlesen";
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var open = bq.classList.toggle("is-clamped") === false;
      btn.textContent = open ? "Weniger anzeigen" : "Weiterlesen";
      btn.setAttribute("aria-expanded", String(open));
    });
    bq.insertAdjacentElement("afterend", btn);
  });

  /* ---------- Karte erst nach Klick laden (Datenschutz) ---------- */
  document.querySelectorAll("[data-map-src]").forEach(function (box) {
    var btn = box.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = box.getAttribute("data-map-src");
      iframe.title = box.getAttribute("data-map-title") || "Karte";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer";
      box.innerHTML = "";
      box.appendChild(iframe);
      box.classList.add("is-loaded");
    });
  });

  /* ---------- Formulare ---------- */
  var MIN_SECONDS = 4; // Zeitprüfung: schneller ausgefüllt = vermutlich Bot

  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var started = Date.now();
    var ts = form.querySelector('input[name="_ts"]');
    if (ts) ts.value = String(Math.floor(started / 1000));
    var status = form.querySelector(".form-status");

    var showStatus = function (ok, msg) {
      if (!status) return;
      status.hidden = false;
      status.className = "form-status " + (ok ? "form-status--ok" : "form-status--err");
      status.textContent = msg;
      status.focus();
    };

    var validate = function () {
      var firstInvalid = null;
      form.querySelectorAll("[required]").forEach(function (field) {
        var wrap = field.closest(".field") || field.parentElement;
        var err = wrap.querySelector(".error");
        var valid = field.type === "checkbox" ? field.checked : field.checkValidity() && field.value.trim() !== "";
        field.setAttribute("aria-invalid", valid ? "false" : "true");
        if (!valid) {
          if (!err) {
            err = document.createElement("span");
            err.className = "error";
            err.id = (field.id || field.name) + "-error";
            wrap.appendChild(err);
            field.setAttribute("aria-describedby", ((field.getAttribute("aria-describedby") || "") + " " + err.id).trim());
          }
          err.textContent = field.getAttribute("data-error") || "Bitte füllen Sie dieses Feld aus.";
          if (!firstInvalid) firstInvalid = field;
        } else if (err) {
          err.remove();
        }
      });
      // Dateigröße prüfen (data-max-mb)
      form.querySelectorAll('input[type="file"][data-max-mb]').forEach(function (fi) {
        var max = parseFloat(fi.getAttribute("data-max-mb")) * 1024 * 1024;
        var wrap = fi.closest(".field");
        var old = wrap.querySelector(".error"); if (old) old.remove();
        if (fi.files && fi.files[0] && fi.files[0].size > max) {
          var err = document.createElement("span");
          err.className = "error"; err.textContent = "Die Datei ist zu groß (maximal " + fi.getAttribute("data-max-mb") + " MB).";
          wrap.appendChild(err); fi.setAttribute("aria-invalid", "true");
          if (!firstInvalid) firstInvalid = fi;
        } else { fi.setAttribute("aria-invalid", "false"); }
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;

      // Spam-Schutz: Honeypot + Zeitprüfung (kein reCAPTCHA)
      var hp = form.querySelector('input[name="website"]');
      var tooFast = (Date.now() - started) / 1000 < MIN_SECONDS;
      if ((hp && hp.value) || tooFast) {
        // Bots bekommen eine neutrale Erfolgsmeldung, es wird nichts versendet.
        showStatus(true, "Vielen Dank! Ihre Nachricht ist bei uns angekommen.");
        form.reset();
        return;
      }

      var submit = form.querySelector('[type="submit"]');
      if (submit) { submit.disabled = true; submit.dataset.label = submit.textContent; submit.textContent = "Wird gesendet …"; }

      window.RoehrForms.send(form.getAttribute("data-form"), new FormData(form))
        .then(function () {
          showStatus(true, form.getAttribute("data-success") || "Vielen Dank! Wir melden uns so schnell wie möglich bei Ihnen.");
          form.reset();
          started = Date.now();
          if (ts) ts.value = String(Math.floor(started / 1000));
        })
        .catch(function () {
          showStatus(false, "Das hat leider nicht geklappt. Bitte rufen Sie uns an (07731 946677) oder schreiben Sie uns per WhatsApp.");
        })
        .then(function () {
          if (submit) { submit.disabled = false; submit.textContent = submit.dataset.label; }
        });
    });
  });
})();
