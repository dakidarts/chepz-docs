/* Chepz buyer documentation: theme toggle, navigation, gallery filter and lightbox. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- theme */
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function paintThemeToggles() {
    var theme = currentTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("chepz-docs-theme", next); } catch (e) {}
      paintThemeToggles();
    });
  });
  paintThemeToggles();

  /* ----------------------------------------------------------- nav / skip */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });
    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("open")) return;
      if (!nav.contains(event.target) && event.target !== toggle && !toggle.contains(event.target)) closeNav();
    });
  }

  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a[href]").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === page) link.setAttribute("aria-current", "page");
    else if (link.getAttribute("aria-current") === "page") link.removeAttribute("aria-current");
  });

  document.querySelectorAll('main').forEach(function (main) {
    if (!main.id) main.id = "main";
  });

  /* -------------------------------------------------------- gallery filter */
  var gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    var items = Array.prototype.slice.call(gallery.querySelectorAll(".gallery-item"));
    var groups = Array.prototype.slice.call(gallery.querySelectorAll("[data-gallery-section]"));
    var search = document.querySelector("[data-gallery-search]");
    var chips = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-filter]"));
    var count = document.querySelector("[data-gallery-count]");
    var empty = document.querySelector("[data-gallery-empty]");
    var activeGroup = "all";

    function applyFilter() {
      var needle = (search && search.value || "").trim().toLowerCase();
      var shown = 0;
      items.forEach(function (item) {
        var text = ((item.getAttribute("data-caption") || "") + " " + item.textContent).toLowerCase();
        var inGroup = activeGroup === "all" || item.getAttribute("data-group") === activeGroup;
        var match = inGroup && (!needle || text.indexOf(needle) !== -1);
        item.hidden = !match;
        if (match) shown += 1;
      });
      groups.forEach(function (section) {
        var hasVisible = !!section.querySelector(".gallery-item:not([hidden])");
        section.hidden = !hasVisible;
      });
      if (count) {
        count.textContent = shown === items.length
          ? items.length + " screenshots"
          : "Showing " + shown + " of " + items.length;
      }
      if (empty) empty.hidden = shown !== 0;
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeGroup = chip.getAttribute("data-gallery-filter") || "all";
        chips.forEach(function (other) {
          var active = other === chip;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        applyFilter();
      });
    });
    if (search) search.addEventListener("input", applyFilter);
    applyFilter();
  }

  /* -------------------------------------------------------------- lightbox */
  var lightboxGroups = {};
  var allTriggers = [];
  document.querySelectorAll("[data-lightbox]").forEach(function (link) {
    var group = link.getAttribute("data-group") || "default";
    lightboxGroups[group] = lightboxGroups[group] || [];
    lightboxGroups[group].push({
      src: link.getAttribute("href"),
      caption: link.getAttribute("data-caption") || "",
      trigger: link,
    });
    var index = lightboxGroups[group].length - 1;
    allTriggers.push(link);
    link.addEventListener("click", function (event) {
      event.preventDefault();
      openLightbox(group, index);
    });
  });

  var overlay = null;
  var state = { group: "default", index: 0, lastFocus: null };

  function build() {
    overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Screenshot preview");
    overlay.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="Close preview">&times;</button>' +
      '<button class="lightbox-prev" type="button" aria-label="Previous screenshot">&#8592;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lightbox-next" type="button" aria-label="Next screenshot">&#8594;</button>';
    document.body.appendChild(overlay);
    overlay.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    overlay.querySelector(".lightbox-prev").addEventListener("click", function () { step(-1); });
    overlay.querySelector(".lightbox-next").addEventListener("click", function () { step(1); });
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (!overlay.classList.contains("open")) return;
      if (event.key === "Escape") { event.preventDefault(); closeLightbox(); }
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
      if (event.key === "Tab") {
        var focusable = overlay.querySelectorAll("button");
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }

  function paint() {
    var items = lightboxGroups[state.group] || [];
    var item = items[state.index];
    if (!item) return;
    var img = overlay.querySelector("img");
    img.src = item.src;
    img.alt = item.caption;
    overlay.querySelector("figcaption").textContent = item.caption + (items.length > 1 ? "  (" + (state.index + 1) + " / " + items.length + ")" : "");
    var hasMultiple = items.length > 1;
    overlay.querySelector(".lightbox-prev").style.display = hasMultiple ? "" : "none";
    overlay.querySelector(".lightbox-next").style.display = hasMultiple ? "" : "none";
  }

  function openLightbox(group, index) {
    if (!overlay) build();
    state = { group: group, index: index, lastFocus: document.activeElement };
    paint();
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    overlay.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    if (!overlay) return;
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    if (state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
  }

  function step(direction) {
    var items = lightboxGroups[state.group] || [];
    if (!items.length) return;
    state.index = (state.index + direction + items.length) % items.length;
    paint();
  }

})();
