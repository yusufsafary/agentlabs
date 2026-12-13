/* AgentLabs Cultures: seat checker plus mint countdown.
   Checker hashes a pasted address in-browser (SHA-256, lowercase)
   and compares against hashed lists from cultures-data.js.
   Nothing leaves visitor devices. No wallet connects here. */
(function () {
  "use strict";

  var data = window.AGENTLABS_CULTURES || { published: false, gtd: [], wl: [] };

  function sha256Hex(text) {
    var bytes = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", bytes).then(function (buf) {
      return Array.prototype.map
        .call(new Uint8Array(buf), function (b) {
          return ("0" + b.toString(16)).slice(-2);
        })
        .join("");
    });
  }

  function wireChecker(root) {
    var input = root.querySelector("[data-seat-input]");
    var button = root.querySelector("[data-seat-go]");
    var result = root.querySelector("[data-seat-result]");
    if (!input || !button || !result) return;

    function show(kind, text) {
      result.className = "seat-result " + kind;
      result.textContent = text;
    }

    function check() {
      var addr = (input.value || "").trim().toLowerCase();
      if (!/^0x[0-9a-f]{40}$/.test(addr)) {
        show("bad", "Paste a full wallet address, starting 0x and 42 characters long.");
        return;
      }
      if (!data.published) {
        show("wait", "Seat lists publish soon. Your address format reads clean. Check again once lists go live, ahead of mint day, 13 December 2026.");
        return;
      }
      if (!window.crypto || !crypto.subtle) {
        show("bad", "Hashing needs a secure page context. Open agentlabs.fun over HTTPS and try again.");
        return;
      }
      button.disabled = true;
      show("wait", "Checking seat lists…");
      sha256Hex(addr)
        .then(function (hash) {
          if (data.gtd.indexOf(hash) !== -1) {
            show("gtd", "GTD seat confirmed. Free mint, 13 December 2026, 14:00 to 14:30 UTC on OpenSea.");
          } else if (data.wl.indexOf(hash) !== -1) {
            show("wl", "Whitelist seat confirmed. Mint at $0.30, 13 December 2026, 14:30 to 15:00 UTC on OpenSea.");
          } else {
            show("none", "No GTD or whitelist seat found for this address. Public mint opens 13 December 2026 at 15:00 UTC, $0.90, max 5 per wallet.");
          }
        })
        .catch(function () {
          show("bad", "Check failed locally. Refresh and try again.");
        })
        .then(function () {
          button.disabled = false;
        });
    }

    button.addEventListener("click", check);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") check();
    });
  }

  var roots = document.querySelectorAll("[data-seat-checker]");
  Array.prototype.forEach.call(roots, wireChecker);

  /* Countdown toward GTD opening: 13 Dec 2026, 14:00 UTC. */
  var target = Date.UTC(2026, 11, 13, 14, 0, 0);
  var cells = document.querySelectorAll("[data-cultures-countdown]");
  if (!cells.length) return;

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function tick() {
    var diff = target - Date.now();
    var text;
    if (diff <= 0) {
      text = "Mint window open · see schedule";
    } else {
      var s = Math.floor(diff / 1000);
      var d = Math.floor(s / 86400);
      var h = Math.floor((s % 86400) / 3600);
      var m = Math.floor((s % 3600) / 60);
      var sec = s % 60;
      text =
        (d > 0 ? d + "d " : "") + pad(h) + ":" + pad(m) + ":" + pad(sec) + " to GTD";
    }
    Array.prototype.forEach.call(cells, function (el) {
      el.textContent = text;
    });
  }

  tick();
  setInterval(tick, 1000);
})();
