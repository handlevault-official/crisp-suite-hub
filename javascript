(function () {
  var box = document.getElementById("hvInteractiveLobbyScene");
  if (!box) return;

  var img = box.querySelector("img");
  var menu = document.getElementById("lobbyHiddenMenu");
  var readout = document.getElementById("lobbyReadoutBox");
  var hideBtn = document.getElementById("lobbyHideBtn");
  var btns = box.querySelectorAll("[data-lobby-spot]");
  var textEl = document.getElementById("lobbySceneText");
  var actionEl = document.getElementById("lobbySceneAction");
  var lowerHub = document.getElementById("hvLowerHub");

  var spots = {
    shelf: { msg: "<strong>Lobby Shelf:</strong> Put items into your Bag and equip one before opening a room.", label: "Go to Store & Bag ↓", href: "#rpgFrontStore" },
    desk: { msg: "<strong>Front Desk:</strong> Check free daily runs, 00:00 Asia/Manila reset, or Ko-fi member access ($2–$199).", label: "Go to Front Desk ↓", href: "#pkDesk" },
    rooms: { msg: "<strong>Room Doors:</strong> Open a study room with your timer, checklist, notes, save, and export.", label: "Pick & Open Room ↓", href: "#pkDesk" },
    sesame: { msg: "<strong>Sesame's Corner:</strong> Open 24/7; Saturday–Sunday (Asia/Manila) developer rest & auto-filter mode runs with gray cat Sesame.", label: "View Desk Status ↓", href: "#study" }
  };

  function revealLowerHub() {
    if (lowerHub) lowerHub.hidden = false;
  }

  function togglePanel(forceShow) {
    var show = typeof forceShow === "boolean" ? forceShow : menu.hidden;
    menu.hidden = !show;
    readout.hidden = !show;
    if (show) revealLowerHub();
  }

  if (img) {
    img.addEventListener("click", function () {
      togglePanel(true);
    });
    img.addEventListener("error", function () {
      revealLowerHub();
    });
  }

  if (hideBtn) {
    hideBtn.addEventListener("click", function () {
      togglePanel(false);
    });
  }

  btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var info = spots[btn.dataset.lobbySpot];
      if (!info) return;
      btns.forEach(function (b) { b.classList.toggle("is-selected", b === btn); });
      textEl.innerHTML = info.msg;
      actionEl.textContent = info.label;
      actionEl.setAttribute("href", info.href);
      revealLowerHub();
    });
  });
})();
