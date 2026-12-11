/* Vue : toutes les chambres de la collection, avec filtres */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.rooms = {
  title: "Chambres",
  render() {
    const rooms = GA.q.allRooms();
    return `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">Hébergement</span>
        <h1>Chambres, suites &amp; villas</h1>
        <p>${rooms.length} façons de séjourner, de la chambre d'hôtes à la villa avec piscine privée.</p>
      </div></section>
      <section class="section"><div class="container">
        <div class="toolbar">
          <div class="filters" role="group" aria-label="Type d'établissement">
            <button class="filter-btn is-active" data-type="all">Toutes</button>
            <button class="filter-btn" data-type="hotel">Hôtels</button>
            <button class="filter-btn" data-type="maison">Maisons d'hôtes</button>
          </div>
          <div class="toolbar-selects">
            <label class="select-wrap"><span>Destination</span>
              <select id="roomCity"><option value="">Toutes</option>${GA.q.cities().map((c) => `<option>${c}</option>`).join("")}</select>
            </label>
            <label class="select-wrap"><span>Voyageurs</span>
              <select id="roomGuests"><option value="1">1 et +</option><option value="2">2 et +</option><option value="3">3 et +</option><option value="4">4 et +</option><option value="6">6 et +</option></select>
            </label>
            <label class="select-wrap"><span>Budget max.</span>
              <select id="roomBudget"><option value="">Sans limite</option><option value="400000">400 000 Ar</option><option value="600000">600 000 Ar</option><option value="1000000">1 000 000 Ar</option></select>
            </label>
          </div>
        </div>
        <p class="results-count" id="roomsCount" aria-live="polite"></p>
        <div class="grid-3" id="roomsGrid"></div>
      </div></section>
      ${GA.components.ctaBand()}`;
  },

  mount(root) {
    const grid = root.querySelector("#roomsGrid");
    const count = root.querySelector("#roomsCount");
    const city = root.querySelector("#roomCity");
    const guests = root.querySelector("#roomGuests");
    const budget = root.querySelector("#roomBudget");
    const btns = root.querySelectorAll("[data-type]");
    let type = "all";

    function update() {
      const list = GA.q.allRooms()
        .filter((r) => (type === "all" || r.property.type === type)
          && (!city.value || r.property.city === city.value)
          && r.guests >= +guests.value
          && (!budget.value || r.price <= +budget.value))
        .sort((a, b) => a.price - b.price);
      count.textContent = `${list.length} chambre${list.length > 1 ? "s" : ""} · triées par prix`;
      grid.innerHTML = list.length ? list.map((r) => GA.components.roomCard(r)).join("") : GA.components.emptyState("Aucune chambre ne correspond. Essayez d'élargir vos critères.");
      const reset = grid.querySelector("[data-reset]");
      if (reset) reset.addEventListener("click", () => {
        type = "all"; city.value = ""; guests.value = "1"; budget.value = "";
        btns.forEach((b) => b.classList.toggle("is-active", b.dataset.type === "all")); update();
      });
      GA.app.observeReveal(grid);
    }

    btns.forEach((b) => b.addEventListener("click", () => {
      type = b.dataset.type;
      btns.forEach((x) => x.classList.toggle("is-active", x === b));
      update();
    }));
    [city, guests, budget].forEach((s) => s.addEventListener("change", update));
    update();
  }
};
