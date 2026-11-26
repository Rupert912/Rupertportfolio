/* listen.js — "Listen" buttons that read sections of the page aloud.
   Uses the visitor's own device voice (Web Speech API): no audio files, no cost.
   Add to a page with one line, just before </body>:
       <script src="listen.js" defer></script>
   It finds the sections by itself:
     - story accordions (.accordion with .accordion-content)
     - experience cards (.xp-card with .xp-panel)
     - text blocks (.glass-text-block)
   Goal lists and very short sections are skipped. */
(function () {
  "use strict";
  if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) return;

  var synth = window.speechSynthesis;
  var MIN_CHARS = 150;          // shorter sections get no button
  var WORDS_PER_MIN = 160;

  /* ---------- styles (kept here so style.css does not need to change) ---------- */
  var css = [
    ".ls-btn{display:inline-flex;align-items:center;gap:8px;font:700 14px Arial,sans-serif;cursor:pointer;",
    "padding:7px 14px;margin:4px 0 12px;border-radius:99px;border:1px solid rgba(0,255,255,.45);",
    "background:rgba(38,199,190,.16);color:#E6EAF0;line-height:1.2}",
    ".ls-btn:hover{background:rgba(38,199,190,.32)}",
    ".ls-btn:focus-visible,.ls-bar button:focus-visible,.ls-bar select:focus-visible{outline:3px solid #FFB74D;outline-offset:2px}",
    ".ls-btn small{font-weight:400;opacity:.8}",
    ".ls-btn.ls-on{background:#26C7BE;color:#1A1A1A;border-color:#26C7BE}",
    ".ls-all{font-size:15px;padding:9px 18px}",
    "body.light-mode .ls-btn{color:#1A1A1A;border-color:rgba(0,0,0,.3);background:rgba(38,199,190,.22)}",
    "body.light-mode .ls-btn.ls-on{background:#26C7BE}",
    ".ls-reading{outline:3px solid #26C7BE;outline-offset:4px;border-radius:12px}",
    ".ls-bar{position:fixed;left:16px;bottom:16px;z-index:9998;max-width:min(560px,calc(100vw - 104px));",
    "display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px 10px 16px;border-radius:16px;",
    "background:rgba(9,13,17,.92);border:1px solid rgba(0,255,255,.35);color:#E6EAF0;",
    "box-shadow:0 8px 28px rgba(0,0,0,.45);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:14px Arial,sans-serif}",
    ".ls-bar[hidden]{display:none}",
    ".ls-info{flex:1 1 180px;min-width:0}",
    ".ls-info b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".ls-info span{font-size:12px;opacity:.75}",
    ".ls-bar button{width:38px;height:38px;border-radius:50%;border:1px solid rgba(0,255,255,.4);",
    "background:rgba(38,199,190,.18);color:#E6EAF0;font-size:16px;cursor:pointer;display:grid;place-items:center;padding:0}",
    ".ls-bar button.ls-main{background:#26C7BE;color:#1A1A1A;border-color:#26C7BE}",
    ".ls-bar button:disabled{opacity:.35;cursor:default}",
    ".ls-bar select{background:rgba(38,199,190,.12);color:inherit;border:1px solid rgba(0,255,255,.4);border-radius:8px;padding:6px;font:13px Arial,sans-serif}",
    ".ls-bar select option{color:#1A1A1A}",
    ".ls-prog{flex-basis:100%;height:4px;border-radius:99px;background:rgba(255,255,255,.15);overflow:hidden}",
    ".ls-prog i{display:block;height:100%;width:0;background:#26C7BE;transition:width .3s}",
    "body.light-mode .ls-bar{background:rgba(255,255,255,.95);color:#1A1A1A;border-color:rgba(0,0,0,.2)}",
    "body.light-mode .ls-bar button{color:#1A1A1A;border-color:rgba(0,0,0,.25)}",
    "body.light-mode .ls-prog{background:rgba(0,0,0,.12)}",
    "@media (max-width:600px){.ls-bar{left:8px;bottom:8px;max-width:calc(100vw - 86px);gap:8px;padding:8px 10px}.ls-bar select{display:none}}",
    "@media (prefers-reduced-motion:reduce){.ls-prog i{transition:none}}"
  ].join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- turning a section into speakable text ---------- */
  var EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}\u{1F1E6}-\u{1F1FF}]/gu;

  function textOf(el) {
    var c = el.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".ls-btn,script,style,iframe,button,svg,img"), function (n) { n.remove(); });
    Array.prototype.forEach.call(c.querySelectorAll("br"), function (n) { n.replaceWith("\n"); });
    Array.prototype.forEach.call(c.querySelectorAll("li,p,h1,h2,h3,h4,div,ol,ul,summary"), function (n) { n.append("\n"); });
    return c.textContent;
  }

  function clean(t) {
    return t.replace(EMOJI, " ")
      .replace(/[•▸✔✓☐❌]/g, " ")
      .replace(/(\d|\b(?:January|February|March|April|May|June|July|August|September|October|November|December))\s*[–—-]\s*(?=\d|Present|January|February|March|April|May|June|July|August|September|October|November|December)/g, "$1 to ")
      .replace(/\s*[–—]\s*/g, ", ")
      .replace(/\b[A-Z][A-Z&]{4,}\b/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); })
      .replace(/\bN\+/g, "Network plus").replace(/\bS\+/g, "Security plus").replace(/\bA\+/g, "A plus")
      .replace(/\bNetwork\+/g, "Network plus").replace(/\bSecurity\+/g, "Security plus")
      .replace(/\bJHB\b/g, "Johannesburg").replace(/\bPE\b/g, "Port Elizabeth")
      .replace(/[ \t ]+/g, " ");
  }

  function chunks(raw) {
    var lines = clean(raw).split(/\n+/).map(function (l) { return l.trim(); }).filter(function (l) { return l.length > 1; });
    var out = [];
    lines.forEach(function (line) {
      if (!/[.!?:;,]$/.test(line)) line += ".";
      var parts = line.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [line];
      var buf = "";
      parts.forEach(function (s) {
        if ((buf + s).length > 220 && buf) { out.push(buf.trim()); buf = ""; }
        buf += s;
      });
      if (buf.trim()) out.push(buf.trim());
    });
    return out;
  }

  function minutes(list) {
    var words = list.join(" ").split(/\s+/).length;
    return Math.max(1, Math.round(words / WORDS_PER_MIN));
  }

  /* ---------- find the sections on this page ---------- */
  var sections = [];

  function add(container, body, title, insertInto, open) {
    if (!body || body.closest(".ls-skip")) return;
    if (body.querySelector(".my-goal-list")) return;           // tick lists read badly
    var list = chunks(textOf(body));
    if (list.join(" ").length < MIN_CHARS) return;
    sections.push({ box: container, title: title, parts: list, mins: minutes(list), into: insertInto, open: open });
  }

  function label(el) { return clean(el ? el.textContent : "").replace(/\s+/g, " ").replace(/[:.]+$/, "").trim(); }

  Array.prototype.forEach.call(document.querySelectorAll(".glass-text-block, .accordion, .xp-card"), function (box) {
    if (box.classList.contains("accordion")) {
      var btn = box.querySelector(".accordion-btn"), body = box.querySelector(".accordion-content");
      add(box, body, label(btn), body, function () {
        Array.prototype.forEach.call(document.querySelectorAll(".accordion-content"), function (p) { if (p !== body) p.style.display = "none"; });
        body.style.display = "block";
      });
    } else if (box.classList.contains("xp-card")) {
      var panel = box.querySelector(".xp-panel");
      var t = label(box.querySelector(".xp-role")) + (box.querySelector(".xp-comp") && !/^self/i.test(label(box.querySelector(".xp-comp"))) ? " at " + label(box.querySelector(".xp-comp")) : "");
      add(box, panel, t, panel, function () { box.open = true; });
    } else {
      var first = box.querySelector("p,b,h2");
      add(box, box, box.querySelector(".homeguide") ? "Summary and website guide" : (label(first).slice(0, 60) || "This section"), box, null);
    }
  });
  if (!sections.length) return;

  /* ---------- buttons ---------- */
  sections.forEach(function (s, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "ls-btn";
    b.innerHTML = "<span aria-hidden=\"true\">🔊</span> Listen <small>· about " + s.mins + " min</small>";
    b.setAttribute("aria-label", "Listen to " + s.title + ", about " + s.mins + (s.mins === 1 ? " minute" : " minutes"));
    b.addEventListener("click", function () { if (cur && cur.queue[cur.qi] === i) toggle(); else play([i], 0); });
    s.into.insertBefore(b, s.into.firstChild);
    s.btn = b;
  });

  if (sections.length > 1) {
    var total = sections.reduce(function (a, s) { return a + s.mins; }, 0);
    var all = document.createElement("button");
    all.type = "button"; all.className = "ls-btn ls-all";
    all.innerHTML = "<span aria-hidden=\"true\">🎧</span> Listen to this whole page <small>· " + sections.length + " parts, about " + total + " min</small>";
    all.addEventListener("click", function () { play(sections.map(function (_, i) { return i; }), 0); });
    var tools = document.querySelector(".xp-tools");
    if (tools) tools.insertBefore(all, tools.firstChild);
    else {
      var wrap = document.createElement("div"); wrap.appendChild(all);
      var firstBox = sections[0].box;
      firstBox.parentNode.insertBefore(wrap, firstBox);
    }
  }

  /* ---------- player bar ---------- */
  var bar = document.createElement("div");
  bar.className = "ls-bar"; bar.hidden = true; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Audio player");
  bar.innerHTML =
    '<div class="ls-info"><b id="lsTitle"></b><span id="lsPart"></span></div>' +
    '<button type="button" id="lsPrev" aria-label="Previous section">⏮</button>' +
    '<button type="button" class="ls-main" id="lsPlay" aria-label="Pause">⏸</button>' +
    '<button type="button" id="lsNext" aria-label="Next section">⏭</button>' +
    '<select id="lsRate" aria-label="Reading speed"><option value="0.85">Slow</option><option value="1" selected>Normal</option><option value="1.2">Fast</option><option value="1.4">Faster</option></select>' +
    '<button type="button" id="lsStop" aria-label="Stop and close">✕</button>' +
    '<div class="ls-prog"><i id="lsProg"></i></div>';
  document.body.appendChild(bar);
  function $(id) { return document.getElementById(id); }

  var rate = 1;
  try { rate = parseFloat(localStorage.getItem("lsRate")) || 1; } catch (e) {}
  $("lsRate").value = String(rate);
  if ($("lsRate").value !== String(rate)) { rate = 1; $("lsRate").value = "1"; }

  /* ---------- choosing a voice ---------- */
  var voice = null;
  function pickVoice() {
    var vs = synth.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    if (!vs.length) return;
    function score(v) {
      var s = 0, n = v.name;
      if (/en[-_]ZA/i.test(v.lang)) s += 30;
      else if (/en[-_]GB/i.test(v.lang)) s += 20;
      else if (/en[-_](US|AU|NZ|IE)/i.test(v.lang)) s += 10;
      if (/natural|neural|online|premium|enhanced/i.test(n)) s += 25;
      if (/google/i.test(n)) s += 12;
      if (v.localService === false) s += 4;
      return s;
    }
    vs.sort(function (a, b) { return score(b) - score(a); });
    voice = vs[0];
  }
  pickVoice();
  if (typeof synth.onvoiceschanged !== "undefined") synth.onvoiceschanged = pickVoice;

  /* ---------- playback ----------
     Each sentence is spoken on its own. Pause stops the current sentence and remembers
     where it was; play starts again from that sentence. This works the same on phones,
     where the browser's own pause is unreliable. */
  var cur = null;   // { queue:[section index], qi, pi, playing }
  var token = 0;

  function play(queue, qi) {
    stop(true);
    cur = { queue: queue, qi: qi, pi: 0, playing: true };
    startSection();
  }

  function startSection() {
    var s = sections[cur.queue[cur.qi]];
    sections.forEach(function (x) { x.box.classList.remove("ls-reading"); x.btn.classList.remove("ls-on"); });
    s.box.classList.add("ls-reading"); s.btn.classList.add("ls-on");
    if (s.open) s.open();
    var r = s.box.getBoundingClientRect();
    if (r.top < 60 || r.top > window.innerHeight * 0.6) s.box.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    bar.hidden = false;
    $("lsTitle").textContent = s.title;
    speak();
  }

  function speak() {
    var s = sections[cur.queue[cur.qi]];
    update();
    if (!cur.playing) return;
    var u = new SpeechSynthesisUtterance(s.parts[cur.pi]);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-ZA";
    u.rate = rate;
    var my = ++token;
    u.onend = function () {
      if (my !== token || !cur || !cur.playing) return;
      cur.pi++;
      if (cur.pi < s.parts.length) speak();
      else if (cur.qi < cur.queue.length - 1) { cur.qi++; cur.pi = 0; startSection(); }
      else finish();
    };
    u.onerror = function (e) {
      if (my !== token || !cur) return;
      if (e.error === "interrupted" || e.error === "canceled") return;
      cur.pi++;
      if (cur.pi < s.parts.length) speak(); else finish();
    };
    synth.cancel();
    synth.speak(u);
  }

  function update() {
    var s = sections[cur.queue[cur.qi]];
    $("lsPart").textContent = (cur.queue.length > 1 ? "Part " + (cur.qi + 1) + " of " + cur.queue.length + " · " : "") +
      "about " + s.mins + " min · read aloud by your device";
    $("lsProg").style.width = Math.round(cur.pi / s.parts.length * 100) + "%";
    $("lsPlay").textContent = cur.playing ? "⏸" : "▶";
    $("lsPlay").setAttribute("aria-label", cur.playing ? "Pause" : "Play");
    $("lsPrev").disabled = cur.qi === 0 && cur.pi === 0;
    $("lsNext").disabled = cur.qi >= cur.queue.length - 1;
    $("lsPrev").hidden = $("lsNext").hidden = cur.queue.length === 1;
  }

  function toggle() {
    if (!cur) return;
    cur.playing = !cur.playing;
    token++;
    synth.cancel();
    if (cur.playing) speak(); else update();
  }

  function finish() {
    var s = sections[cur.queue[cur.qi]];
    $("lsProg").style.width = "100%";
    cur.playing = false; cur.pi = 0; cur.qi = 0;
    s.btn.classList.remove("ls-on"); s.box.classList.remove("ls-reading");
    setTimeout(function () { if (cur && !cur.playing) stop(); }, 1200);
  }

  function stop(keepBar) {
    token++;
    synth.cancel();
    sections.forEach(function (x) { x.box.classList.remove("ls-reading"); x.btn.classList.remove("ls-on"); });
    cur = null;
    if (!keepBar) bar.hidden = true;
  }

  $("lsPlay").addEventListener("click", toggle);
  $("lsStop").addEventListener("click", function () { stop(); });
  $("lsNext").addEventListener("click", function () {
    if (!cur || cur.qi >= cur.queue.length - 1) return;
    token++; synth.cancel(); cur.qi++; cur.pi = 0; cur.playing = true; startSection();
  });
  $("lsPrev").addEventListener("click", function () {
    if (!cur) return;
    token++; synth.cancel();
    if (cur.pi > 2 || cur.qi === 0) cur.pi = 0; else { cur.qi--; cur.pi = 0; }
    cur.playing = true; startSection();
  });
  $("lsRate").addEventListener("change", function () {
    rate = parseFloat(this.value) || 1;
    try { localStorage.setItem("lsRate", String(rate)); } catch (e) {}
    if (cur && cur.playing) { token++; synth.cancel(); speak(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && cur) stop();
  });
  window.addEventListener("pagehide", function () { synth.cancel(); });
})();
