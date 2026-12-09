/* Vue : liste des établissements avec filtres (type, destination, tri) */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.properties = {
  title: "Nos adresses",
  render(params) {
    const cities = GA.q.cities();
    const type = ["hotel", "maison"].includes(params.type) ? params.type : "all";
    return `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">La collection</span>
        <h1>Nos adresses</h1>
        <p>${GA.data.properties.length} hôtels et maisons d'hôtes, choisis pour leur caractère et leur accueil.</p>
      </div></section>
      <section class="section"><div class="container">
        <div class="toolbar">
          <div class="filters" role="group" aria-label="Type d'établissement">
            <button class="filter-btn ${type === "all" ? "is-active" : ""}" data-type="all">Tous</button>
            <button class="filter-btn ${type === "hotel" ? "is-active" : ""}" data-type="hotel">Hôtels</button>
            <button class="filter-btn ${type === "maison" ? "is-active" : ""}" data-type="maison">Maisons d'hôtes</button>
          </div>
          <div class="toolbar-selects">
            <label class="select-wrap"><span>Destination</span>
              <select id="cityFilter">
                <option value="">Toutes</option>
                ${cities.map((c) => `<option ${c === params.ville ? "selected" : ""}>${c}</option>`).join("")}
              </select>
            </label>
            <label class="select-wrap"><span>Trier par</span>
              <select id="sortFilter">
                <option value="reco">Recommandés</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="rating">Meilleures notes</option>
              </select>
            </label>
          </div>
        </div>
        <p class="results-count" id="resultsCount" aria-live="polite"></p>
        <div class="grid-3" id="propertiesGrid"></div>
      </div></section>
      ${GA.components.ctaBand()}`;
  },

  mount(root, params) {
    const grid = root.querySelector("#propertiesGrid");
    const count = root.querySelector("#resultsCount");
    const city = root.querySelector("#cityFilter");
    const sort = root.querySelector("#sortFilter");
    const typeBtns = root.querySelectorAll("[data-type]");
    let type = ["hotel", "maison"].includes(params.type) ? params.type : "all";

    function update() {
      let list = GA.data.properties.filter((p) => (type === "all" || p.type === type) && (!city.value || p.city === city.value));
      if (sort.value === "price-asc") list.sort((a, b) => GA.q.priceFrom(a) - GA.q.priceFrom(b));
      if (sort.value === "price-desc") list.sort((a, b) => GA.q.priceFrom(b) - GA.q.priceFrom(a));
      if (sort.value === "rating") list.sort((a, b) => b.rating - a.rating);

      count.textContent = `${list.length} établissement${list.length > 1 ? "s" : ""}`;
      grid.innerHTML = list.length
        ? list.map(GA.components.propertyCard).join("")
        : GA.components.emptyState("Aucun établissement ne correspond à ces critères.");
      const reset = grid.querySelector("[data-reset]");
      if (reset) reset.addEventListener("click", () => { type = "all"; city.value = ""; setActive(); update(); });
      GA.app.observeReveal(grid);
    }
    function setActive() { typeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.type === type)); }

    typeBtns.forEach((b) => b.addEventListener("click", () => { type = b.dataset.type; setActive(); update(); }));
    city.addEventListener("change", update);
    sort.addEventListener("change", update);
    update();
  }
};
