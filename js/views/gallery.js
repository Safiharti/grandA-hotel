/* Vue : galerie de toute la collection, filtrable par établissement, avec lightbox */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.gallery = {
  title: "Galerie",
  render() {
    return `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">En images</span>
        <h1>Galerie</h1>
        <p>Un aperçu de nos adresses, des lagons de Nosy Be à la forêt d'Andasibe. Cliquez sur une photo pour l'agrandir.</p>
      </div></section>
      <section class="section"><div class="container">
        <div class="filters" role="group" aria-label="Filtrer par établissement">
          <button class="filter-btn is-active" data-prop="all">Toutes</button>
          ${GA.data.properties.map((p) => `<button class="filter-btn" data-prop="${p.id}">${p.name}</button>`).join("")}
        </div>
        <div class="gallery" id="galleryGrid"></div>
      </div></section>
      ${GA.components.lightboxMarkup()}`;
  },

  mount(root) {
    const grid = root.querySelector("#galleryGrid");
    const btns = root.querySelectorAll("[data-prop]");
    let items = [];
    const lb = GA.lightbox(root, () => items);

    function show(filter) {
      items = GA.data.properties
        .filter((p) => filter === "all" || p.id === filter)
        .flatMap((p) => p.gallery.map((id) => ({ id, caption: `${p.name} · ${p.city}` })));
      grid.innerHTML = items.map((g, i) => `
        <button class="gallery-item reveal" data-index="${i}" aria-label="Agrandir : ${g.caption}">
          <img src="${GA.img(g.id, 800)}" alt="${g.caption}" loading="lazy"><span>${g.caption}</span>
        </button>`).join("");
      grid.querySelectorAll(".gallery-item").forEach((b) => b.addEventListener("click", () => lb.open(+b.dataset.index)));
      GA.app.observeReveal(grid);
    }

    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.classList.toggle("is-active", x === b));
      show(b.dataset.prop);
    }));
    show("all");
    return lb.destroy;
  }
};
