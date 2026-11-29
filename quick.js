/* quick.js — the "Quick view" button next to Menu in the top bar.
   It opens a 30-second summary for recruiters, on every page.
   Add to a page with one line, just before </body>:
       <script src="quick.js" defer></script>

   TO UPDATE THE SUMMARY: change the text in QUICK below. This is the only place it lives. */
(function () {
  "use strict";

  var QUICK = {
    name: "Rupert Burger",
    photo: "Rupert CV pic.png",
    role: "Fleet Coordinator & Junior IT Technician",
    company: "African Analytics and Advisory (AAA) / Sithanda GeoScience (SG) · since May 2026",
    goal: "Working towards a career in cybersecurity: A+ → Network+ → Security+ → SOC analyst",
    facts: [
      ["Location", "Johannesburg, Gauteng"],
      ["Open to", "Relocating: Western Cape, Eastern Cape or abroad"],
      ["Availability", "Employed full time and part time · open to better opportunities (notice period applies)"],
      ["Certifications", "CompTIA A+ (valid to Sep 2028) · Network+ in progress (target mid 2027)"]
    ],
    skills: [
      "IT support & troubleshooting",
      "Windows & Microsoft 365",
      "Networking fundamentals",
      "Fleet & systems administration",
      "Web development (HTML, CSS, JavaScript, Node.js)",
      "Reports, SOPs & documentation"
    ],
    wins: [
      "Run the company's fleet department: 26 vehicles across Gauteng, North West, Limpopo and the Northern Cape.",
      "Sole developer and administrator of an internal fleet management system (Node.js, Express, MySQL) with role-based access and an audit log.",
      "Write the weekly Fleet Management Report from tracker and iCAM data, and run the driver misconduct process that follows from it.",
      "Wrote the company's SANRAL e-tag SOP, signed off by the Head of Department.",
      "Give first-line IT support to staff, including remote support to a branch office."
    ],
    cv: "https://drive.google.com/file/d/1nJkZ-3uCPL-CpsWMXp3v0uTYSpmYwA2G/view?usp=drive_link",
    whatsapp: "https://wa.me/27815173861"
  };

  var nav = document.querySelector(".navbar");
  if (!nav || !window.HTMLDialogElement) return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* the button */
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "nav-quick";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.innerHTML = '<span aria-hidden="true">⚡</span><span class="nq-text">Quick view</span>';
  btn.setAttribute("aria-label", "Quick view: my profile in 30 seconds");
  var menu = nav.querySelector(".nav-menu");
  if (menu && menu.nextSibling) nav.insertBefore(btn, menu.nextSibling); else nav.appendChild(btn);

  /* the panel */
  var dlg = document.createElement("dialog");
  dlg.className = "qv";
  dlg.setAttribute("aria-labelledby", "qvTitle");
  dlg.innerHTML =
    '<div class="qv-in">' +
      '<div class="qv-top">' +
        '<img src="' + esc(encodeURI(QUICK.photo)) + '" alt="" onerror="this.remove()">' +
        '<div><h2 id="qvTitle">' + esc(QUICK.name) + '</h2>' +
        '<p class="qv-role">' + esc(QUICK.role) + '</p>' +
        '<p class="qv-sub">' + esc(QUICK.company) + '</p></div>' +
        '<button type="button" class="qv-x" aria-label="Close">✕</button>' +
      '</div>' +
      '<p class="qv-sub" style="margin-top:12px">🎯 ' + esc(QUICK.goal) + '</p>' +
      '<dl class="qv-facts">' + QUICK.facts.map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + '</dl>' +
      '<h3>Top skills</h3><ul class="qv-skills">' + QUICK.skills.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul>' +
      '<h3>What I do now</h3><ul class="qv-wins">' + QUICK.wins.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + '</ul>' +
      '<div class="qv-actions">' +
        '<a class="qv-main" href="' + esc(QUICK.cv) + '" target="_blank" rel="noopener">📄 My CV (PDF)</a>' +
        '<a href="Workexperience.html#achievements">💼 Full experience</a>' +
        '<a href="Contactme.html">📞 Contact</a>' +
        '<a href="' + esc(QUICK.whatsapp) + '" target="_blank" rel="noopener">💬 WhatsApp</a>' +
      '</div>' +
    '</div>';
  document.body.appendChild(dlg);

  btn.addEventListener("click", function () {
    var m = document.querySelector(".nav-menu");
    if (m) m.open = false;
    dlg.showModal();
  });
  dlg.querySelector(".qv-x").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });   // click outside the panel
  dlg.addEventListener("close", function () { btn.focus(); });
})();
