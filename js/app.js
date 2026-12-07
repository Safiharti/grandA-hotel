/* Démarrage de l'application : routes, en-tête, menu mobile, animations */
window.GA = window.GA || {};

GA.app = (function () {
  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  var observer = null;
  var isHeroPage = false;

  function updateHeader() {
    header.classList.toggle("is-solid", window.scrollY > 40);
    header.classList.toggle("is-light-page", !isHeroPage);
  }

  function closeMenu() {
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function observeReveal(scope) {
    var els = (scope || document).querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach(function (el) { observer.observe(el); });
  }

  function onRouteChange(path, view) {
    isHeroPage = !!view.heroPage;
    closeMenu();
    window.scrollTo(0, 0);
    updateHeader();
    observeReveal(document.getElementById("app"));

    nav.querySelectorAll("[data-link]").forEach(function (a) {
      var active = a.getAttribute("data-link") === path;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();

    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    window.addEventListener("scroll", updateHeader, { passive: true });

    GA.router
      .add("/", GA.views.home)
      .add("/chambres", GA.views.rooms)
      .add("/maison-d-hotes", GA.views.guesthouse)
      .add("/galerie", GA.views.gallery)
      .add("/contact", GA.views.contact)
      .start();
  }

  return { init: init, observeReveal: observeReveal, onRouteChange: onRouteChange };
})();

GA.app.init();
