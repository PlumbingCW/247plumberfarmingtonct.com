/* Farmington 24/7 Plumbing - main.js */
(function () {
  "use strict";
  var BP = 768;
  var ham = document.querySelector(".hamburger");
  var drawer = document.querySelector(".mob-drawer");
  var overlay = document.querySelector(".mob-overlay");
  var closeBtn = document.querySelector(".drawer-close");
  var root = document.documentElement;

  function openDrawer() {
    if (!drawer) return;
    drawer.hidden = false;
    overlay.classList.add("visible");
    ham.setAttribute("aria-expanded", "true");
    root.style.overflow = "hidden";
    var first = drawer.querySelector("a");
    if (first) first.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.hidden = true;
    overlay.classList.remove("visible");
    ham.setAttribute("aria-expanded", "false");
    root.style.overflow = "";
  }
  if (ham && drawer && overlay) {
    ham.addEventListener("click", function () {
      if (drawer.hidden) { openDrawer(); } else { closeDrawer(); }
    });
    overlay.addEventListener("click", closeDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) { closeDrawer(); ham.focus(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > BP && !drawer.hidden) closeDrawer();
    });
  }

  var items = document.querySelectorAll(".faq-item");
  Array.prototype.forEach.call(items, function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-answer");
    if (!q || !a) return;
    q.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
      a.style.maxHeight = open ? a.scrollHeight + "px" : "";
    });
  });
})();
