document.addEventListener("DOMContentLoaded", function () {
  var MOBILE = 1140;

  // ---------- Mobile nav toggle ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // ---------- Dropdowns (tap to open on mobile) ----------
  var dropItems = document.querySelectorAll(".nav-item.has-children");
  dropItems.forEach(function (item) {
    var trigger = item.querySelector(":scope > a");
    if (!trigger) return;
    trigger.addEventListener("click", function (e) {
      if (window.innerWidth <= MOBILE) {
        if (!item.classList.contains("is-open")) {
          e.preventDefault();
          dropItems.forEach(function (o) {
            if (o !== item) o.classList.remove("is-open");
          });
          item.classList.add("is-open");
        }
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (window.innerWidth > MOBILE) return;
    if (!e.target.closest(".main-nav")) {
      dropItems.forEach(function (o) { o.classList.remove("is-open"); });
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  });

  // ---------- FAQ accordion ----------
  var triggers = document.querySelectorAll(".accordion-trigger");
  triggers.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) {
        panel.style.maxHeight = expanded ? null : panel.scrollHeight + "px";
      }
    });
  });

  if (window.location.hash) {
    var target = document.querySelector(window.location.hash);
    if (target && target.classList.contains("accordion-panel")) {
      var b = document.querySelector('[aria-controls="' + target.id + '"]');
      if (b) b.click();
    }
  }
});

// Service area map: on phones, start the scrollable map centered on the metro
document.querySelectorAll('.map-scroll').forEach(function (el) {
  el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
});
