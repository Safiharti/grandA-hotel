/* Vue : Galerie avec lightbox (clavier : ← → Échap) */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.gallery = {
  title: "Galerie",
  render: function () {
    return (
      '<section class="page-hero"><div class="container">' +
        '<span class="eyebrow">En images</span>' +
        '<h1>Galerie</h1>' +
        '<p>Un aperçu des lieux, de la piscine au potager. Cliquez sur une photo pour l\'agrandir.</p>' +
      '</div></section>' +
      '<section class="section"><div class="container">' +
        '<div class="gallery">' +
          GA.data.gallery.map(function (g, i) {
            return '<button class="gallery-item reveal" data-index="' + i + '" aria-label="Agrandir : ' + g.caption + '">' +
              '<img src="' + GA.img(g.id, 800) + '" alt="' + g.caption + '" loading="lazy"><span>' + g.caption + '</span></button>';
          }).join("") +
        '</div>' +
      '</div></section>' +
      '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo agrandie">' +
        '<button class="lightbox-btn lightbox-close" aria-label="Fermer">✕</button>' +
        '<button class="lightbox-btn lightbox-prev" aria-label="Photo précédente">‹</button>' +
        '<figure><img src="" alt=""><figcaption class="lightbox-caption"></figcaption></figure>' +
        '<button class="lightbox-btn lightbox-next" aria-label="Photo suivante">›</button>' +
      '</div>'
    );
  },

  mount: function (root) {
    var items = GA.data.gallery;
    var box = root.querySelector("#lightbox");
    var img = box.querySelector("img");
    var cap = box.querySelector("figcaption");
    var current = 0;

    function open(i) {
      current = (i + items.length) % items.length;
      img.src = GA.img(items[current].id, 1600);
      img.alt = items[current].caption;
      cap.textContent = items[current].caption;
      box.classList.add("is-open");
      box.querySelector(".lightbox-close").focus();
    }
    function close() { box.classList.remove("is-open"); }

    root.querySelectorAll(".gallery-item").forEach(function (btn) {
      btn.addEventListener("click", function () { open(+btn.getAttribute("data-index")); });
    });
    box.querySelector(".lightbox-close").addEventListener("click", close);
    box.querySelector(".lightbox-prev").addEventListener("click", function () { open(current - 1); });
    box.querySelector(".lightbox-next").addEventListener("click", function () { open(current + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });

    function onKey(e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") open(current + 1);
      if (e.key === "ArrowLeft") open(current - 1);
    }
    document.addEventListener("keydown", onKey);

    // Nettoyage quand on quitte la page
    return function () { document.removeEventListener("keydown", onKey); };
  }
};
