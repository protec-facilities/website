(function () {
  var toggle = document.getElementById("menu-toggle");
  var panel = document.getElementById("nav-mobile");
  if (toggle && panel) {
    function setOpen(open) {
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      setOpen(!panel.classList.contains("is-open"));
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  var frame = document.getElementById("offerte-frame");
  var fallback = document.getElementById("offerte-fallback");
  if (frame) {
    var allowed = { hauswartung: 1, reinigung: 1, garten: 1, maler: 1 };
    var params = new URLSearchParams(window.location.search);
    var service = params.get("dienstleistung");
    var src = "https://protec-facilities.github.io/offertenformular/offertenformular-protec.html";
    if (service && allowed[service]) {
      src += "?dienstleistung=" + encodeURIComponent(service);
    }
    frame.src = src;
    if (fallback) fallback.href = src;
  }
})();
