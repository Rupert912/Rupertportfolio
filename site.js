/* site.js — the one script every page links.
   Handles: dark/light mode, accordions, Open all / Close all (Experience),
   project filter chips, the Gallery accordion + lightbox, and the visit log. */
(function () {
  "use strict";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------- dark / light mode (remembered across pages) ---------- */
  var track = '<div class="toggle-track"><div class="toggle-thumb"></div></div>';
  var modeBtn = document.getElementById("modeBtn");
  function applyMode(light) {
    document.body.classList.toggle("light-mode", light);
    if (modeBtn) modeBtn.innerHTML = (light ? "☀️ Light " : "🌙 Dark ") + track;
  }
  function saved() { try { return localStorage.getItem("siteMode"); } catch (e) { return null; } }
  function save(light) { try { localStorage.setItem("siteMode", light ? "light" : "dark"); } catch (e) {} }
  if (saved() === "light") applyMode(true);
  if (modeBtn) modeBtn.addEventListener("click", function () {
    var light = !document.body.classList.contains("light-mode");
    applyMode(light); save(light);
  });

  /* ---------- accordions (one open at a time) ---------- */
  $$(".accordion-btn").forEach(function (btn) {
    var panel = btn.nextElementSibling;
    if (!panel) return;
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var open = panel.style.display === "block";
      $$(".accordion-content").forEach(function (p) {
        p.style.display = "none";
        if (p.previousElementSibling) p.previousElementSibling.setAttribute("aria-expanded", "false");
      });
      if (!open) { panel.style.display = "block"; btn.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------- Experience: Open all / Close all ---------- */
  var xpOpen = document.getElementById("xpOpen"), xpClose = document.getElementById("xpClose");
  if (xpOpen && xpClose) {
    var cards = $$(".xp-card");
    xpOpen.addEventListener("click", function () { cards.forEach(function (c) { c.open = true; }); });
    xpClose.addEventListener("click", function () { cards.forEach(function (c) { c.open = false; }); });
  }

  /* ---------- Projects: filter chips ---------- */
  var chips = $$("#pgFilters .pg-chip"), items = $$("#pgGrid .pg-item");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      items.forEach(function (it) { it.hidden = !(f === "all" || it.getAttribute("data-cat") === f); });
    });
  });

  /* ---------- Gallery: accordion + lightbox ---------- */
  var gBtns = $$(".gallery-btn");
  if (gBtns.length) {
    gBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = btn.nextElementSibling;
        $$(".gallery-content").forEach(function (c) { if (c !== panel) c.style.maxHeight = null; });
        panel.style.maxHeight = panel.style.maxHeight ? null : panel.scrollHeight + "px";
      });
    });
    var lightbox = document.getElementById("lightbox"), lbImg = document.getElementById("lightbox-img");
    var images = [], current = 0;
    function show() { lbImg.src = images[current]; }
    $$(".thumb").forEach(function (img) {
      img.addEventListener("click", function (e) {
        var group = $$(".thumb", e.target.parentElement);
        images = group.map(function (i) { return i.src; });
        current = group.indexOf(e.target);
        show(); lightbox.style.display = "flex";
      });
    });
    $(".right").onclick = function () { current = (current + 1) % images.length; show(); };
    $(".left").onclick = function () { current = (current - 1 + images.length) % images.length; show(); };
    document.getElementById("close-btn").onclick = function () { lightbox.style.display = "none"; };
    lightbox.onclick = function (e) { if (e.target === lightbox) lightbox.style.display = "none"; };
    document.addEventListener("keydown", function (e) {
      if (lightbox.style.display !== "flex") return;
      if (e.key === "Escape") lightbox.style.display = "none";
      if (e.key === "ArrowRight") $(".right").onclick();
      if (e.key === "ArrowLeft") $(".left").onclick();
    });
  }


  /* ---------- Places: photos come from Wikipedia when a country is opened ---------- */
  function loadPhoto(a) {
    var title = a.getAttribute("data-wiki");
    fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.thumbnail) return;
        var src = j.thumbnail.source, img = new Image();
        img.alt = a.getAttribute("data-alt") || "";
        img.onload = function () { a.textContent = ""; a.appendChild(img); };
        img.onerror = function () { img.onerror = null; img.src = src; };
        img.src = src.replace(/\/\d+px-/, "/500px-");
      })
      .catch(function () {});
  }
  $$(".pl-country").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open || d.getAttribute("data-loaded")) return;
      d.setAttribute("data-loaded", "1");
      $$("[data-wiki]", d).forEach(loadPhoto);
    });
  });

  /* ---------- IT Lab button: hide it if ITLab.html is missing from the site ---------- */
  /* Only a clear "not found" hides it, so the button still shows while testing on your own PC. */
  var labBtn = $(".lab-float");
  if (labBtn && window.fetch && location.protocol.indexOf("http") === 0) {
    labBtn.style.visibility = "hidden";
    fetch(labBtn.getAttribute("href"), { method: "HEAD", cache: "no-store" })
      .then(function (r) {
        if (r.status === 404) {
          labBtn.remove();
          if (window.console) console.warn("IT Lab button hidden: ITLab.html was not found on the website. Upload ITLab.html next to index.html.");
        } else {
          labBtn.style.visibility = "";
        }
      })
      .catch(function () { labBtn.style.visibility = ""; });
  }

  /* ---------- links to a card (for example Workexperience.html#achievements) open it ---------- */
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (!el) return;
    var d = el.tagName === "DETAILS" ? el : el.closest("details");
    if (d) d.open = true;
    setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 50);
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  /* ---------- visit log (only on pages whose script tag has data-visit-log) ---------- */
  var me = document.currentScript;
  if (me && me.hasAttribute("data-visit-log")) {
    var s = document.createElement("script");
    s.src = "visit-log.js";
    s.defer = true;
    document.head.appendChild(s);
  }
})();
