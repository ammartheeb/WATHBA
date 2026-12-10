/* WATHBA homepage story: one rAF-throttled scroll listener writes --p (0..1) on each pinned scene.
   Hero: words gather into the drawing. Choose: Home 60 then Skill 90. Drawings: the deck turns with
   the scroll; the pager and the index jump the page to a sheet. Content stays readable without it. */
(function () {
  "use strict";
  var story = document.querySelector("[data-ws-story]");
  if (!story || !window.requestAnimationFrame) return;
  var root = document.documentElement;
  var en = root.lang === "en";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pins = Array.prototype.slice.call(document.querySelectorAll("[data-ws-pin]"));
  var hero = document.getElementById("start");
  var choose = document.getElementById("choose");
  var build = document.getElementById("drawings");
  var deck = build && build.querySelector(".ws-deck");
  var sheets = deck ? Array.prototype.slice.call(deck.children) : [];
  var index = build ? Array.prototype.slice.call(build.querySelectorAll(".ws-index li")) : [];
  var cap = build && build.querySelector(".ws-deck-cap");
  var now = build && build.querySelector("[data-ws-now]");
  var prev = build && build.querySelector("[data-ws-prev]");
  var next = build && build.querySelector("[data-ws-next]");
  var current = -1;
  var n = sheets.length;
  var tilts = ["-1.5deg", "1.2deg", "-.6deg", "2deg", "-2.2deg", ".8deg", "-1deg"];

  sheets.forEach(function (li, i) {
    li.style.setProperty("--i", i);
    li.style.setProperty("--tilt", tilts[i % tilts.length]);
  });
  /* The deck is driven straight from the scroll (owner, 2026-12-10: on iPhone the sheets flew off on a
     fast swipe and stuttered on a slow one). Each sheet gets its own transform, written only when it
     changes, with no CSS transition chasing the finger and no custom property on the whole section
     (that restyled every image in it on each frame). */
  var ltr = build ? getComputedStyle(build).direction === "ltr" : false;
  var fly = ltr ? 118 : -118, flyR = ltr ? 12 : -12;
  var sheetState = sheets.map(function () { return ""; });
  var track = build && build.querySelector(".ws-track span");
  var meter = choose && choose.querySelector(".ws-meter span");
  var lastTrack = "", lastMeter = "";
  function placeSheets(f) {
    for (var i = 0; i < n; i++) {
      var off = i < n - 1 ? Math.min(1, Math.max(0, f - i)) : 0;
      var t = "translateX(" + (off * fly).toFixed(2) + "%) translateY(calc(" + ((i - f) * -9).toFixed(2) + "px + " +
        (off * -4).toFixed(2) + "%)) rotate(" + (off * flyR + parseFloat(tilts[i % tilts.length])).toFixed(2) + "deg)";
      var o = Math.min(1, Math.max(0, 1 - off * 1.5)).toFixed(3);
      var key = t + o;
      if (key === sheetState[i]) continue;
      sheetState[i] = key;
      sheets[i].style.transform = t;
      sheets[i].style.opacity = o;
      sheets[i].style.visibility = o === "0.000" ? "hidden" : "";
    }
  }
  if (build) build.style.setProperty("--n", n);
  var all = build && build.querySelector("[data-ws-all]");
  if (all) all.textContent = String(n).padStart(2, "0");

  function sheetName(i) {
    var item = index[i];
    var label = item && item.querySelector("span");
    return label ? label.textContent : "";
  }

  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    for (var k = 0; k < pins.length; k++) {
      var s = pins[k];
      var r = s.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      if (s === hero) s.style.setProperty("--p", p.toFixed(4));
      if (s === choose) {
        var step = p < 0.5 ? "0" : "1";
        if (choose.dataset.step !== step) choose.dataset.step = step;
        var m = "scaleX(" + p.toFixed(3) + ")";
        if (meter && m !== lastMeter) { lastMeter = m; meter.style.transform = m; }
      }
      if (s === build && n) {
        var f = Math.min(n - 1, p * (n - 0.4));
        placeSheets(f);
        var on = Math.min(n - 1, Math.floor(f + 0.2));
        var tr = "scaleX(" + (f / (n - 1)).toFixed(3) + ")";
        if (track && tr !== lastTrack) { lastTrack = tr; track.style.transform = tr; }
        if (on !== current) {
          current = on;
          index.forEach(function (li, j) { li.classList.toggle("on", j === on); });
          if (now) now.textContent = String(on + 1).padStart(2, "0");
          if (cap) cap.textContent = sheetName(on);
          if (prev) prev.disabled = on === 0;
          if (next) next.disabled = on === n - 1;
        }
      }
    }
    if (closeArt && !reduce) {
      var c = closeArt.getBoundingClientRect();
      closeArt.style.setProperty("--cv", Math.min(1, Math.max(0, (vh - c.top) / (vh * 0.6))).toFixed(3));
    }
  }
  function queue() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }

  var closeArt = document.querySelector(".ws-close-art");
  if (closeArt && !reduce) closeArt.style.setProperty("--cv", 0);
  window.addEventListener("scroll", queue, {passive: true});
  window.addEventListener("resize", queue);
  update();

  /* Pager and index: scroll the page to a sheet; the deck follows the scroll. */
  function goSheet(i) {
    if (!build || !n) return;
    i = Math.max(0, Math.min(n - 1, i));
    var top = build.getBoundingClientRect().top + window.scrollY;
    var span = build.offsetHeight - window.innerHeight;
    var p = i === n - 1 ? 1 : (i + 0.25) / (n - 0.4);
    window.scrollTo({top: top + span * p, behavior: reduce ? "auto" : "smooth"});
  }
  if (prev) prev.addEventListener("click", function () { goSheet(current - 1); });
  if (next) next.addEventListener("click", function () { goSheet(current + 1); });
  index.forEach(function (li, i) { li.addEventListener("click", function () { goSheet(i); }); });

  /* Construction lines draw in once. */
  var stage = hero && hero.querySelector(".ws-stage");
  if (stage) {
    if (reduce) stage.style.setProperty("--ld", 1);
    else setTimeout(function () { stage.style.setProperty("--ld", 1); }, 150);
    if (!reduce && matchMedia("(pointer: fine)").matches) {
      stage.addEventListener("pointermove", function (e) {
        stage.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
        stage.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    }
  }

  /* Drawing viewer. */
  /* Drawing viewer: built in idle time so the first click only fills it in and opens it; the large
     image decodes off the main thread (a click that waited for it measured ~200 ms on a slow phone). */
  var dialog = null;
  function buildDialog() {
    if (dialog || typeof HTMLDialogElement !== "function") return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "ws-lb";
    dialog.setAttribute("aria-label", en ? "Drawing" : "المخطط");
    dialog.innerHTML = '<div class="bar"><span></span><button type="button" aria-label="' + (en ? "Close" : "إغلاق") +
      '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><img alt="" decoding="async">';
    document.body.appendChild(dialog);
    dialog.querySelector("button").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    return dialog;
  }
  if (window.requestIdleCallback) requestIdleCallback(buildDialog, {timeout: 4000});
  else setTimeout(buildDialog, 2000);
  function openFull(el) {
    if (!buildDialog()) return;
    var img = el.querySelector("img");
    var big = dialog.querySelector("img");
    var label = img ? img.alt : "";
    dialog.querySelector(".bar span").textContent = label;
    big.alt = label;
    var full = el.getAttribute("data-ws-full");
    // The hero sheet sits outside the copy markers: English pages open the English twin.
    if (en && full.indexOf("-en-") < 0) full = full.replace(/(drawings\/[a-z0-9]+)-(\d+-v\d+\.webp)$/, "$1-en-$2");
    big.src = full;
    dialog.showModal();
  }
  // Browse button: Dheeb leaps, then the products page opens (plain link without JS, reduced motion or a modified click).
  // The floating WhatsApp button would cover the hero buttons (one of them is WhatsApp itself): hide it while they show.
  var cta = document.querySelector(".ws-cta");
  if (cta && window.IntersectionObserver) new IntersectionObserver(function (entries) {
    document.body.classList.toggle("ws-cta-in-view", entries[0].isIntersecting);
  }).observe(cta);
  // Hero buttons: Dheeb leaps (browse), the WhatsApp logo pops, Sakhr rises (learning); then the link opens.
  if (!reduce) Array.prototype.forEach.call(document.querySelectorAll(".ws-cta > a"), function (link) {
    var cls = link.hasAttribute("data-ws-browse") ? "is-leaping" : "is-tapped";
    link.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === "_blank" || link.classList.contains(cls)) return;
      e.preventDefault();
      link.classList.add(cls);
      setTimeout(function () { window.location.href = link.href; }, 450);
      setTimeout(function () { link.classList.remove(cls); }, 1500);
    });
  });
  story.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-ws-full]");
    if (el) openFull(el);
  });
  story.addEventListener("keydown", function (e) {
    var el = e.target.closest && e.target.closest("[data-ws-full]");
    if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openFull(el); }
  });
})();
