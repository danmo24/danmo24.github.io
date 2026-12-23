/* sparkroot.de: Suche (Pagefind), YouTube nach Klick, Teilen. Keine externen Skripte. */
(function () {
  "use strict";
  // --- Suche ---
  var overlay = document.getElementById("sr-search-overlay"), loaded = false;
  function openSearch() {
    if (!overlay) return;
    overlay.hidden = false;
    if (!loaded) {
      loaded = true;
      var css = document.createElement("link");
      css.rel = "stylesheet"; css.href = "/pagefind/pagefind-ui.css";
      document.head.appendChild(css);
      var s = document.createElement("script");
      s.src = "/pagefind/pagefind-ui.js";
      s.onload = function () {
        /* global PagefindUI */
        new PagefindUI({ element: "#sr-search", showSubResults: true, showImages: false, resetStyles: false });
        focusInput();
      };
      document.body.appendChild(s);
    } else { focusInput(); }
  }
  function focusInput() { setTimeout(function () { var i = overlay.querySelector("input"); if (i) i.focus(); }, 50); }
  function closeSearch() { if (overlay) overlay.hidden = true; }
  document.querySelectorAll("[data-sr-search]").forEach(function (b) { b.addEventListener("click", openSearch); });
  if (overlay) {
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSearch(); });
    overlay.querySelector(".sr-search-close").addEventListener("click", closeSearch);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSearch();
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName))) { e.preventDefault(); openSearch(); }
  });

  // --- YouTube erst nach Klick ---
  document.querySelectorAll("[data-sr-youtube]").forEach(function (fig) {
    var btn = fig.querySelector(".sr-youtube-consent");
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(fig.dataset.srYoutube) + "?autoplay=1";
      f.title = fig.dataset.srTitle || "YouTube-Video";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      btn.replaceWith(f);
    });
  });

  // --- Teilen ---
  document.querySelectorAll("[data-sr-share]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var data = { title: document.title, url: a.href };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(a.href).then(function () {
          var t = a.textContent; a.textContent = "Link kopiert"; setTimeout(function () { a.textContent = t; }, 2000);
        });
      }
    });
  });
})();
