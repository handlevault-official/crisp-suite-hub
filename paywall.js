/* HandleVault paywall: add <script src="paywall.js"></script> inside <body> of each gate */
(function () {
  // ===== EDIT THESE =====
  var CODES = ["CHANGE-ME-2026"];                       // your unlock code(s)
  var KOFI_URL = "https://ko-fi.com/handlevaultofficial"; // where buyers get the code
  var TITLE = "Unlock this letter \uD83D\uDC8C";
  // ======================

  var KEY = "unlocked:" + location.pathname;
  try { if (localStorage.getItem(KEY) === "1") return; } catch (e) {}

  var wrap = document.createElement("div");
  wrap.style.cssText = "position:fixed;inset:0;background:#0b0d14;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;text-align:center;z-index:99999;font-family:system-ui,sans-serif";
  wrap.innerHTML =
    '<h2 style="margin:0">' + TITLE + '</h2>' +
    '<a href="' + KOFI_URL + '" target="_blank" rel="noopener noreferrer" style="padding:12px 18px;border-radius:10px;background:#22c55e;color:#052e16;font-weight:700;text-decoration:none">\u2615 Get your code on Ko-fi</a>' +
    '<input id="hv-code" placeholder="Enter your code" autocomplete="off" style="padding:10px;border-radius:8px;border:1px solid #262c3d;background:#131722;color:#fff;font-size:16px">' +
    '<button id="hv-unlock" type="button" style="padding:10px 16px;border-radius:8px;font-weight:600;cursor:pointer">Unlock</button>' +
    '<small id="hv-msg" style="color:#f87171"></small>';

  function mount() {
    document.body.appendChild(wrap);
    document.documentElement.style.overflow = "hidden";
    function tryUnlock() {
      var v = document.getElementById("hv-code").value.trim();
      if (CODES.indexOf(v) !== -1) {
        try { localStorage.setItem(KEY, "1"); } catch (e) {}
        wrap.remove();
        document.documentElement.style.overflow = "";
      } else {
        document.getElementById("hv-msg").textContent = "Wrong code";
      }
    }
    document.getElementById("hv-unlock").onclick = tryUnlock;
    document.getElementById("hv-code").addEventListener("keydown", function (e) { if (e.key === "Enter") tryUnlock(); });
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
