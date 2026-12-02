/* AgentLabs December launch clocks (homepage only).
   Two honest countdowns, computed locally, no chain reads:
   1. Pool opening day: 10 December 2026 on Uniswap. Target is start of
      that UTC day; no opening hour has been announced, and none is
      implied here beyond "opening day".
   2. Next daily burn: unclaimed rewards burn at 17:00 UTC every day.
   Every lookup is null-guarded. */
(function () {
  function $(id) { return document.getElementById(id); }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function hms(totalSec) {
    var h = Math.floor(totalSec / 3600), m = Math.floor((totalSec % 3600) / 60), s = totalSec % 60;
    return p2(h) + ":" + p2(m) + ":" + p2(s);
  }

  var POOL_DAY = Date.UTC(2026, 11, 10, 0, 0, 0); // 10 December 2026, 00:00 UTC

  function tickPool() {
    var d = $("pool-d"), h = $("pool-h"), m = $("pool-m"), s = $("pool-s");
    if (!d && !h && !m && !s) return;
    var left = Math.floor((POOL_DAY - Date.now()) / 1000);
    if (left <= 0) {
      if (d) d.textContent = "00";
      if (h) h.textContent = "00";
      if (m) m.textContent = "00";
      if (s) s.textContent = "00";
      var note = $("pool-note");
      if (note && !note.getAttribute("data-live")) {
        note.setAttribute("data-live", "1");
        note.textContent = "Opening day is here: 10 December 2026. Pool routes go live on Uniswap once a pool exists on chain.";
      }
      return;
    }
    if (d) d.textContent = p2(Math.floor(left / 86400));
    if (h) h.textContent = p2(Math.floor((left % 86400) / 3600));
    if (m) m.textContent = p2(Math.floor((left % 3600) / 60));
    if (s) s.textContent = p2(left % 60);
  }

  function nextBurnTs(now) {
    var d = new Date(now);
    var t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 17, 0, 0);
    if (now >= t) t += 86400000;
    return t;
  }
  function tickBurn() {
    var txt = hms(Math.max(0, Math.floor((nextBurnTs(Date.now()) - Date.now()) / 1000)));
    var a = $("g-burn"); if (a) a.textContent = txt;
    var b = $("c-burn-in"); if (b) b.textContent = txt;
  }

  tickPool();
  tickBurn();
  setInterval(function () { tickPool(); tickBurn(); }, 1000);
})();
