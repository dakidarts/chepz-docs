/* Buyer docs: lightbox gallery + mobile navigation. */
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var groups = {};
  document.querySelectorAll("[data-lightbox]").forEach(function (link) {
    var group = link.getAttribute("data-group") || "default";
    groups[group] = groups[group] || [];
    groups[group].push({ src: link.getAttribute("href"), caption: link.getAttribute("data-caption") || "" });
    var index = groups[group].length - 1;
    link.addEventListener("click", function (event) {
      event.preventDefault();
      openLightbox(group, index);
    });
  });

  var overlay = null;
  var state = { group: "default", index: 0 };

  function build() {
    overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Screenshot preview");
    overlay.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
      '<button class="lightbox-prev" type="button" aria-label="Previous">&#8592;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lightbox-next" type="button" aria-label="Next">&#8594;</button>';
    document.body.appendChild(overlay);
    overlay.querySelector(".lightbox-close").addEventListener("click", close);
    overlay.querySelector(".lightbox-prev").addEventListener("click", function () { step(-1); });
    overlay.querySelector(".lightbox-next").addEventListener("click", function () { step(1); });
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", function (event) {
      if (!overlay.classList.contains("open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
    });
  }

  function paint() {
    var items = groups[state.group] || [];
    var item = items[state.index];
    if (!item) return;
    overlay.querySelector("img").src = item.src;
    overlay.querySelector("img").alt = item.caption;
    overlay.querySelector("figcaption").textContent = item.caption + (items.length > 1 ? "  (" + (state.index + 1) + " / " + items.length + ")" : "");
    overlay.querySelector(".lightbox-prev").style.display = items.length > 1 ? "" : "none";
    overlay.querySelector(".lightbox-next").style.display = items.length > 1 ? "" : "none";
  }

  function openLightbox(group, index) {
    if (!overlay) build();
    state = { group: group, index: index };
    paint();
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  function step(direction) {
    var items = groups[state.group] || [];
    state.index = (state.index + direction + items.length) % items.length;
    paint();
  }
})();