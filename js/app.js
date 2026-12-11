/* Démarrage de l'application : routes, en-tête, menu mobile, animations */
window.GA = window.GA || {};

GA.app = (function () {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  let observer = null;
  let isHeroPage = false;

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
    const els = (scope || document).querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach((el) => observer.observe(el));
  }

  function onRouteChange(path) {
    const app = document.getElementById("app");
    // En-tête transparent seulement si la page commence par un grand visuel
    isHeroPage = !!app.querySelector(".hero, .property-hero");
    closeMenu();
    window.scrollTo(0, 0);
    updateHeader();
    observeReveal(app);

    nav.querySelectorAll("[data-link]").forEach((a) => {
      const link = a.getAttribute("data-link");
      const active = link === path || (link === "/etablissements" && path.indexOf("/etablissement/") === 0);
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();
    document.getElementById("footerProperties").innerHTML = GA.data.properties
      .map((p) => `<a href="#/etablissement/${p.id}">${p.name}</a>`).join("<br>");

    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    window.addEventListener("scroll", updateHeader, { passive: true });

    GA.router
      .add("/", GA.views.home)
      .add("/etablissements", GA.views.properties)
      .add("/etablissement/:id", GA.views.property)
      .add("/chambres", GA.views.rooms)
      .add("/maisons-d-hotes", GA.views.guesthouse)
      .add("/maison-d-hotes", GA.views.guesthouse) // ancien lien conservé
      .add("/galerie", GA.views.gallery)
      .add("/contact", GA.views.contact)
      .add("/mentions-legales", GA.views.legal)
      .add("/confidentialite", GA.views.privacy)
      .start();
  }

  return { init, observeReveal, onRouteChange };
})();

GA.app.init();
