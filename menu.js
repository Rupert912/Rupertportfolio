/* menu.js — the page menu in the top bar (every page links it).
   The menu itself is a <details> element, so it still opens if this script fails.
   This script only adds: closing on outside click / Escape / choosing a page,
   and marking the page you are on. */
(function () {
  "use strict";
  var menu = document.querySelector(".nav-menu");
  if (!menu) return;

  var here = decodeURIComponent(location.pathname.split("/").pop() || "index.html").toLowerCase();
  Array.prototype.forEach.call(menu.querySelectorAll(".nav-panel a"), function (a) {
    var target = decodeURIComponent(a.getAttribute("href")).toLowerCase();
    if (target === here) a.setAttribute("aria-current", "page");
    a.addEventListener("click", function () { menu.open = false; });
  });

  document.addEventListener("click", function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
  });
})();
