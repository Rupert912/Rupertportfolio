/* Entertainment page extras: jump buttons, F1 2027 countdown + calendar.
   To update the F1 calendar for a new season, edit the RACES list below
   ([round, Grand Prix, first day "YYYY-MM-DD", last day = race Sunday]). */
(function () {
  "use strict";
  var RACES = [
    [1,"Bahrain","2027-03-12","2027-03-14"],[2,"Saudi Arabia","2027-03-19","2027-03-21"],
    [3,"Australia","2027-04-02","2027-04-04"],[4,"Japan","2027-04-09","2027-04-11"],
    [5,"China","2027-04-16","2027-04-18"],[6,"Miami","2027-04-30","2027-05-02"],
    [7,"Canada","2027-05-21","2027-05-23"],[8,"Monaco","2027-06-04","2027-06-06"],
    [9,"Portugal","2027-06-18","2027-06-20"],[10,"Great Britain","2027-07-02","2027-07-04"],
    [11,"Austria","2027-07-09","2027-07-11"],[12,"Belgium","2027-07-23","2027-07-25"],
    [13,"Hungary","2027-07-30","2027-08-01"],[14,"Italy","2027-09-03","2027-09-05"],
    [15,"Spain","2027-09-10","2027-09-12"],[16,"Azerbaijan","2027-09-24","2027-09-26"],
    [17,"Türkiye","2027-10-01","2027-10-03"],[18,"Singapore","2027-10-08","2027-10-10"],
    [19,"United States (Austin)","2027-10-22","2027-10-24"],[20,"Mexico","2027-10-29","2027-10-31"],
    [21,"São Paulo","2027-11-05","2027-11-07"],[22,"Las Vegas","2027-11-18","2027-11-20"],
    [23,"Qatar","2027-12-03","2027-12-05"],[24,"Abu Dhabi","2027-12-10","2027-12-12"]
  ];
  var M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function d(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function short(s) { var x = d(s); return x.getDate() + " " + M[x.getMonth()]; }
  function range(r) { return short(r[2]) + " – " + short(r[3]); }

  /* ---- jump buttons: scroll to the section and open it ---- */
  document.querySelectorAll(".ent-jump a[data-open]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var sec = document.querySelector(a.getAttribute("href"));
      if (!sec) return;
      e.preventDefault();
      var btn = sec.querySelector(".accordion-btn");
      if (btn && btn.getAttribute("aria-expanded") !== "true") btn.click();
      sec.scrollIntoView({ behavior: "smooth", block: "start" });
      if (btn) btn.focus({ preventScroll: true });
    });
  });

  /* ---- F1 ---- */
  var countEl = document.querySelector("[data-f1-count]");
  var listEl = document.querySelector("[data-f1-list]");
  var nextName = document.querySelector("[data-f1-next]");
  var nextWhen = document.querySelector("[data-f1-when]");
  function nextRace(now) {
    for (var i = 0; i < RACES.length; i++) {
      var end = d(RACES[i][3]); end.setHours(23, 59, 59);
      if (end >= now) return RACES[i];
    }
    return null;
  }
  if (listEl) {
    var now0 = new Date(), nx0 = nextRace(now0);
    listEl.innerHTML = RACES.map(function (r) {
      var end = d(r[3]); end.setHours(23, 59, 59);
      var cls = end < now0 ? "past" : (nx0 && r[0] === nx0[0] ? "next" : "");
      return '<li class="' + cls + '"><span class="f1-rd">R' + r[0] + '</span><span class="f1-gp">' + r[1] +
        '</span><span class="f1-dt">' + range(r) + '</span></li>';
    }).join("");
  }
  function tick() {
    var now = new Date(), nx = nextRace(now);
    if (!nx) {
      if (countEl) countEl.textContent = "The 2027 season is over — see you next year!";
      if (nextName) nextName.textContent = "Season over";
      return;
    }
    var start = d(nx[2]), raceDay = d(nx[3]);
    if (nextName) nextName.textContent = "R" + nx[0] + " " + nx[1];
    if (nextWhen) nextWhen.textContent = range(nx) + " " + raceDay.getFullYear();
    if (!countEl) return;
    if (now >= start) { countEl.innerHTML = "<b>🟢 Race weekend now:</b> " + nx[1] + " Grand Prix (" + range(nx) + ")"; return; }
    var ms = raceDay - now, dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5),
        mm = Math.floor(ms % 36e5 / 6e4), ss = Math.floor(ms % 6e4 / 1e3);
    countEl.innerHTML = '<span class="f1-next">Next: <b>Round ' + nx[0] + " · " + nx[1] + "</b> (" + range(nx) + ")</span>" +
      '<span class="f1-units"><span><b>' + dd + "</b>days</span><span><b>" + hh + "</b>hrs</span><span><b>" + mm +
      "</b>min</span><span><b>" + ss + "</b>sec</span></span>";
  }
  tick(); setInterval(tick, 1000);
})();
