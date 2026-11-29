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
  var MIN_CHARS = 20;           // only empty or near-empty sections get no button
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
    ".ls-bar{position:fixed;left:16px;bottom:16px;z-index:9998;width:min(440px,calc(100vw - 104px));",
    "display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:16px;",
    "background:rgba(9,13,17,.94);border:1px solid rgba(0,255,255,.35);color:#E6EAF0;",
    "box-shadow:0 8px 28px rgba(0,0,0,.45);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:14px Arial,sans-serif}",
    ".ls-bar[hidden]{display:none}",
    ".ls-top{display:flex;gap:10px;align-items:flex-start}",
    ".ls-info{flex:1;min-width:0}",
    ".ls-info b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".ls-info span{font-size:12px;opacity:.75}",
    ".ls-seek{display:flex;align-items:center;gap:10px}",
    ".ls-time{font:12px ui-monospace,Consolas,monospace;font-variant-numeric:tabular-nums;opacity:.85;min-width:36px}",
    ".ls-time:last-child{text-align:right}",
    ".ls-seek input{flex:1;min-width:0;-webkit-appearance:none;appearance:none;height:22px;background:transparent;cursor:pointer;margin:0;--ls-fill:0%}",
    ".ls-seek input::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:linear-gradient(90deg,#26C7BE var(--ls-fill),rgba(255,255,255,.22) var(--ls-fill))}",
    ".ls-seek input::-moz-range-track{height:6px;border-radius:99px;background:rgba(255,255,255,.22)}",
    ".ls-seek input::-moz-range-progress{height:6px;border-radius:99px;background:#26C7BE}",
    ".ls-seek input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid #26C7BE;margin-top:-5px}",
    ".ls-seek input::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid #26C7BE}",
    ".ls-seek input:focus-visible{outline:3px solid #FFB74D;outline-offset:2px;border-radius:6px}",
    ".ls-ctrl{display:flex;align-items:center;justify-content:center;gap:10px}",
    ".ls-bar button{width:40px;height:40px;flex:none;border-radius:50%;border:1px solid rgba(0,255,255,.4);",
    "background:rgba(38,199,190,.16);color:#E6EAF0;font-size:16px;cursor:pointer;display:grid;place-items:center;padding:0;line-height:1}",
    ".ls-bar button:hover{background:rgba(38,199,190,.32)}",
    ".ls-bar button.ls-main{width:48px;height:48px;font-size:18px;background:#26C7BE;color:#1A1A1A;border-color:#26C7BE}",
    ".ls-bar button.ls-x{width:30px;height:30px;font-size:13px}",
    ".ls-bar button.ls-skip{position:relative;font-size:20px}",
    ".ls-bar button.ls-skip small{position:absolute;font:700 8px Arial,sans-serif;top:50%;left:50%;transform:translate(-50%,-38%)}",
    ".ls-bar button:disabled{opacity:.35;cursor:default}",
    ".ls-bar button[hidden]{display:none}",
    ".ls-bar select{margin-left:4px;background:rgba(38,199,190,.12);color:inherit;border:1px solid rgba(0,255,255,.4);border-radius:8px;padding:6px 4px;font:13px Arial,sans-serif}",
    ".ls-bar select option{color:#1A1A1A}",
    "body.light-mode .ls-bar{background:rgba(255,255,255,.96);color:#1A1A1A;border-color:rgba(0,0,0,.2)}",
    "body.light-mode .ls-bar button{color:#1A1A1A;border-color:rgba(0,0,0,.25)}",
    "body.light-mode .ls-seek input::-webkit-slider-runnable-track{background:linear-gradient(90deg,#1a9e96 var(--ls-fill),rgba(0,0,0,.15) var(--ls-fill))}",
    "@media (max-width:600px){.ls-bar{left:8px;bottom:8px;width:calc(100vw - 88px);padding:10px}.ls-ctrl{gap:6px}.ls-bar button{width:36px;height:36px}.ls-bar button.ls-main{width:44px;height:44px}}",
    "@media (prefers-reduced-motion:reduce){.ls-prog i{transition:none}}"
  ].join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- turning a section into speakable text ---------- */
  var EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}\u{1F1E6}-\u{1F1FF}]/gu;

  function textOf(el) {
    var c = el.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".ls-btn,.ls-all-slot,script,style,iframe,button,svg,img,.goal-done,.acc-count,[aria-hidden=true]"), function (n) { n.remove(); });
    Array.prototype.forEach.call(c.querySelectorAll(".goal-chip,.goal-status"), function (n) { n.prepend(", "); });
    Array.prototype.forEach.call(c.querySelectorAll("br"), function (n) { n.replaceWith("\n"); });
    Array.prototype.forEach.call(c.querySelectorAll("li,p,h1,h2,h3,h4,div,ol,ul,summary"), function (n) { n.append("\n"); });
    return c.textContent;
  }

  var ACRO = /^(IT|PC|OS|AAA|SG|HDD|SSD|GPU|RAM|BIOS|UEFI|POST|TCP|IP|LAN|CCTV|RJ45|BNC|CAT5|CAT6|RG59|ESD|UAC|CNC|EGD|SATA|HTML|CSS|AI|CV|USB|DVR|PDF|SOC|HR|PE|JHB|COVID|MSCONFIG|ID|CPU|PSU)$/;
  function capsLine(line) {
    var letters = line.replace(/[^A-Za-z]/g, ""), up = line.replace(/[^A-Z]/g, "");
    if (letters.length < 4 || up.length / letters.length < 0.7) return line;
    return line.replace(/[A-Za-z][A-Za-z0-9'’]*/g, function (w) {
      var bare = w.replace(/['’].*$/, "");
      if (ACRO.test(bare.toUpperCase()) && bare === bare.toUpperCase()) return w;
      return w.charAt(0) + w.slice(1).toLowerCase();
    });
  }
  function clean(t) {
    t = t.split("\n").map(capsLine).join("\n");
    return t.replace(EMOJI, " ")
      .replace(/[•▸✔✓☐❌]/g, " ")
      .replace(/(\d|\b(?:January|February|March|April|May|June|July|August|September|October|November|December))\s*[–—-]\s*(?=\d|Present|January|February|March|April|May|June|July|August|September|October|November|December)/g, "$1 to ")
      .replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s*[–—-]\s*(?=Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)/g, "$1 to ")
      .replace(/\s*\((?:N|S|A)\+\)/g, "")
      .replace(/\s*[–—]\s*/g, ", ")
      .replace(/\b[A-Z][A-Z&]{4,}\b/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); })
      .replace(/\bN\+/g, "Network plus").replace(/\bS\+/g, "Security plus").replace(/\bA\+/g, "A plus")
      .replace(/\bNetwork\+/g, "Network plus").replace(/\bSecurity\+/g, "Security plus")
      .replace(/\bJHB\b/g, "Johannesburg").replace(/\bPE\b/g, "Port Elizabeth")
      .replace(/[#*]+/g, " ")
      .replace(/\s*,\s*(?=[,.])/g, "")
      .replace(/\s+,/g, ",")
      .replace(/\.\s*,/g, ",")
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
    var list = chunks(textOf(body));
    if (list.join(" ").length < MIN_CHARS) return;
    sections.push({ box: container, title: title, parts: list, mins: minutes(list), into: insertInto, open: open });
  }

  function label(el) {
    if (!el) return "";
    var c = el.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".acc-count,.pg-ico,.ls-btn,[aria-hidden=true]"), function (n) { n.remove(); });
    return clean(c.textContent).replace(/\s+/g, " ").replace(/^[\s,.:;\/-]+|[\s,:.;\/-]+$/g, "").trim();
  }

  Array.prototype.forEach.call(document.querySelectorAll(".glass-text-block, .accordion, .xp-card"), function (box) {
    if (box.classList.contains("accordion")) {
      var btn = box.querySelector(".accordion-btn"), body = box.querySelector(".accordion-content");
      add(box, body, label(btn), body, function () {
        Array.prototype.forEach.call(document.querySelectorAll(".accordion-content"), function (p) {
          if (p === body) return;
          p.style.display = "none";
          if (p.previousElementSibling) p.previousElementSibling.setAttribute("aria-expanded", "false");
        });
        body.style.display = "block";
        if (btn) btn.setAttribute("aria-expanded", "true");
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
    var slot = document.querySelector(".ls-all-slot"), tools = document.querySelector(".xp-tools");
    if (slot) slot.appendChild(all);
    else if (tools) tools.insertBefore(all, tools.firstChild);
    else {
      var wrap = document.createElement("div"); wrap.appendChild(all);
      var firstBox = sections[0].box;
      firstBox.parentNode.insertBefore(wrap, firstBox);
    }
  }

  /* ---------- timing ---------- */
  var CPS_BASE = 15;   // characters spoken per second at normal speed (about 160 words a minute)
  sections.forEach(function (s) {
    var at = 0;
    s.starts = s.parts.map(function (p) { var a = at; at += p.length + 1; return a; });
    s.len = at;
  });
  function cps() { return CPS_BASE * rate; }
  function fmt(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); }

  /* ---------- player bar ---------- */
  var bar = document.createElement("div");
  bar.className = "ls-bar"; bar.hidden = true; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Audio player");
  bar.innerHTML =
    '<div class="ls-top"><div class="ls-info"><b id="lsTitle"></b><span id="lsPart"></span></div>' +
    '<button type="button" class="ls-x" id="lsStop" aria-label="Stop and close">✕</button></div>' +
    '<div class="ls-seek"><span class="ls-time" id="lsNow">0:00</span>' +
    '<input type="range" id="lsSeek" min="0" max="100" value="0" step="1" aria-label="Position in this section">' +
    '<span class="ls-time" id="lsTotal">0:00</span></div>' +
    '<div class="ls-ctrl">' +
    '<button type="button" id="lsPrev" aria-label="Previous section" title="Previous section">⏮</button>' +
    '<button type="button" id="lsBack" class="ls-skip" aria-label="Back 10 seconds" title="Back 10 seconds">↺<small>10</small></button>' +
    '<button type="button" class="ls-main" id="lsPlay" aria-label="Pause">⏸</button>' +
    '<button type="button" id="lsFwd" class="ls-skip" aria-label="Forward 10 seconds" title="Forward 10 seconds">↻<small>10</small></button>' +
    '<button type="button" id="lsNext" aria-label="Next section" title="Next section">⏭</button>' +
    '<select id="lsRate" aria-label="Reading speed"><option value="0.85">0.85×</option><option value="1" selected>1×</option><option value="1.2">1.2×</option><option value="1.4">1.4×</option></select>' +
    '</div>';
  document.body.appendChild(bar);
  function $(id) { return document.getElementById(id); }
  var seekEl = $("lsSeek");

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
     Like an mp3: every section has a timeline measured in characters. Playing from any
     point speaks from the start of the word at that point, so the timeline can be dragged
     and the 10-second buttons jump back and forward. */
  var cur = null;       // { queue, qi, pos, playing }
  var live = null;      // what is being spoken now: { base, partEnd, t0, bPos, bAt }
  var token = 0, dragging = false, timer = null;

  function sec() { return sections[cur.queue[cur.qi]]; }

  function nowPos() {
    if (!cur) return 0;
    if (!cur.playing || !live) return cur.pos;
    var t = Date.now();
    var p = live.bPos != null ? live.bPos + (t - live.bAt) / 1000 * cps() * 0.5 : live.base + (t - live.t0) / 1000 * cps();
    return Math.min(p, live.partEnd);
  }

  function play(queue, qi) {
    stop(true);
    cur = { queue: queue, qi: qi, pos: 0, playing: true };
    openSection();
    speakFrom(0);
  }

  function openSection() {
    var s = sec();
    sections.forEach(function (x) { x.box.classList.remove("ls-reading"); x.btn.classList.remove("ls-on"); });
    s.box.classList.add("ls-reading"); s.btn.classList.add("ls-on");
    if (s.open) s.open();
    var r = s.box.getBoundingClientRect();
    if (r.top < 60 || r.top > window.innerHeight * 0.6) s.box.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    bar.hidden = false;
    $("lsTitle").textContent = s.title;
    seekEl.max = String(s.len);
    seekEl.step = String(Math.max(1, Math.round(cps())));
    $("lsPart").textContent = (cur.queue.length > 1 ? "Part " + (cur.qi + 1) + " of " + cur.queue.length + " · " : "") + "read aloud by your device";
    $("lsPrev").hidden = $("lsNext").hidden = cur.queue.length === 1;
    $("lsPrev").disabled = cur.qi === 0;
    $("lsNext").disabled = cur.qi >= cur.queue.length - 1;
    draw();
  }

  function speakFrom(pos) {
    var s = sec(), my = ++token;
    pos = Math.max(0, Math.min(pos, s.len - 1));
    var pi = 0;
    while (pi < s.parts.length - 1 && s.starts[pi + 1] <= pos) pi++;
    var text = s.parts[pi], off = Math.min(pos - s.starts[pi], text.length);
    while (off > 0 && !/\s/.test(text.charAt(off - 1))) off--;      // back to the start of the word
    cur.pos = s.starts[pi] + off;
    synth.cancel();
    live = null;
    if (!cur.playing) { draw(); return; }
    var u = new SpeechSynthesisUtterance(text.slice(off));
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-ZA";
    u.rate = rate;
    var base = cur.pos, partEnd = s.starts[pi] + text.length;
    u.onstart = function () { if (my === token) live = { base: base, partEnd: partEnd, t0: Date.now(), bPos: null, bAt: 0 }; };
    u.onboundary = function (e) {
      if (my !== token || !live || typeof e.charIndex !== "number") return;
      live.bPos = base + e.charIndex; live.bAt = Date.now();
    };
    u.onend = function () {
      if (my !== token || !cur || !cur.playing) return;
      live = null;
      var next = s.starts[pi + 1];
      if (next != null) speakFrom(next);
      else if (cur.qi < cur.queue.length - 1) { cur.qi++; openSection(); speakFrom(0); }
      else finish();
    };
    u.onerror = function (e) {
      if (my !== token || !cur) return;
      if (e.error === "interrupted" || e.error === "canceled") return;
      u.onend();
    };
    // a short gap after cancel() stops some browsers from dropping the new sentence
    setTimeout(function () { if (my === token) synth.speak(u); }, 60);
    // until speech starts, show the position we asked for
    live = { base: base, partEnd: partEnd, t0: Date.now() + 60, bPos: null, bAt: 0 };
    draw();
  }

  function draw() {
    if (!cur) return;
    var s = sec(), p = nowPos();
    if (!dragging) seekEl.value = String(Math.round(p));
    var pct = s.len ? (dragging ? +seekEl.value : p) / s.len * 100 : 0;
    seekEl.style.setProperty("--ls-fill", pct.toFixed(1) + "%");
    $("lsNow").textContent = fmt((dragging ? +seekEl.value : p) / cps());
    $("lsTotal").textContent = fmt(s.len / cps());
    $("lsPlay").textContent = cur.playing ? "⏸" : "▶";
    $("lsPlay").setAttribute("aria-label", cur.playing ? "Pause" : "Play");
  }

  function tick() { if (cur && cur.playing) draw(); }

  function seekTo(pos) {
    if (!cur) return;
    var s = sec();
    if (pos >= s.len - 2) {                         // past the end: next section, or the end
      if (cur.qi < cur.queue.length - 1) { cur.qi++; openSection(); speakFrom(0); }
      else { cur.playing = false; token++; synth.cancel(); live = null; cur.pos = s.len - 1; draw(); }
      return;
    }
    if (pos < 0) pos = 0;
    speakFrom(pos);
  }

  function skip(seconds) { if (cur) seekTo(nowPos() + seconds * cps()); }

  function toggle() {
    if (!cur) return;
    if (cur.playing) { cur.pos = nowPos(); cur.playing = false; token++; synth.cancel(); live = null; draw(); }
    else {
      cur.playing = true;
      if (cur.pos >= sec().len - 2) cur.pos = 0;    // finished: play again from the start
      speakFrom(cur.pos);
    }
  }

  function finish() {
    cur.playing = false; live = null; cur.pos = sec().len;
    draw();
    sec().btn.classList.remove("ls-on");
  }

  function stop(keepBar) {
    token++;
    synth.cancel();
    live = null;
    sections.forEach(function (x) { x.box.classList.remove("ls-reading"); x.btn.classList.remove("ls-on"); });
    cur = null;
    if (!keepBar) bar.hidden = true;
  }

  timer = setInterval(tick, 250);

  $("lsPlay").addEventListener("click", toggle);
  $("lsStop").addEventListener("click", function () { stop(); });
  $("lsBack").addEventListener("click", function () { skip(-10); });
  $("lsFwd").addEventListener("click", function () { skip(10); });
  $("lsNext").addEventListener("click", function () {
    if (!cur || cur.qi >= cur.queue.length - 1) return;
    cur.qi++; cur.playing = true; openSection(); speakFrom(0);
  });
  $("lsPrev").addEventListener("click", function () {
    if (!cur) return;
    if (nowPos() / cps() > 3 || cur.qi === 0) { seekTo(0); return; }   // like a music player: first restart, then go back
    cur.qi--; cur.playing = true; openSection(); speakFrom(0);
  });

  // the timeline: drag to preview the time, let go to jump there
  seekEl.addEventListener("input", function () { dragging = true; draw(); });
  seekEl.addEventListener("change", function () { dragging = false; seekTo(+seekEl.value); });
  seekEl.addEventListener("pointerup", function () { if (dragging) { dragging = false; seekTo(+seekEl.value); } });

  $("lsRate").addEventListener("change", function () {
    var p = cur ? nowPos() : 0;
    rate = parseFloat(this.value) || 1;
    try { localStorage.setItem("lsRate", String(rate)); } catch (e) {}
    if (cur) { seekEl.step = String(Math.max(1, Math.round(cps()))); if (cur.playing) speakFrom(p); else draw(); }
  });

  // keyboard, while the player is open: space = play/pause, arrows = 10 seconds
  document.addEventListener("keydown", function (e) {
    if (!cur) return;
    if (e.key === "Escape") { stop(); return; }
    var t = e.target, typing = t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable);
    if (typing && t !== seekEl) return;
    if (t === seekEl && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); }
    if (e.key === "ArrowLeft") { skip(-10); }
    else if (e.key === "ArrowRight") { skip(10); }
    else if ((e.key === " " || e.key === "k") && (bar.contains(t) || t === document.body)) { e.preventDefault(); toggle(); }
  });
  window.addEventListener("pagehide", function () { synth.cancel(); });
})();
