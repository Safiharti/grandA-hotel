/* Vue : présentation des maisons d'hôtes */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.guesthouse = {
  title: "Maisons d'hôtes",
  render() {
    const houses = GA.data.properties.filter((p) => p.type === "maison");
    const experiences = [
      { img: "1504754524776-8f4f37790ca0", title: "Petits-déjeuners maison", text: "Confitures, pain du jour et fruits du jardin, servis sur la varangue." },
      { img: "1585320806297-9794b3e4eeae", title: "Dîners d'hôtes", text: "Une grande table partagée et une cuisine familiale, préparée avec les produits locaux." },
      { img: "1449844908441-8829872d2607", title: "Des hôtes qui connaissent tout", text: "Bonnes adresses, guides de confiance, excursions : vos hôtes vous ouvrent leur région." }
    ];

    return `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">L'esprit maison</span>
        <h1>Nos maisons d'hôtes</h1>
        <p>${houses.length} demeures de caractère, deux à trois chambres chacune, pour voyager comme chez des amis.</p>
      </div></section>

      <section class="section"><div class="container grid-2">
        <div class="split-text reveal">
          <span class="eyebrow">Authentique</span>
          <h2>Comme chez des amis</h2>
          <p>Parquets anciens, cases créoles ou maison de bois en forêt : chaque maison d'hôtes a son caractère, mais toutes partagent la même chaleur. Peu de chambres, beaucoup d'attention.</p>
          <ul class="check-list">
            <li>Petit-déjeuner toujours inclus</li>
            <li>Dîner d'hôtes sur réservation</li>
            <li>Conseils et excursions avec vos hôtes</li>
            <li>Wi-Fi et parking gratuits</li>
            <li>Possibilité de privatiser toute la maison</li>
          </ul>
          <a href="#/etablissements?type=maison" class="btn">Voir les maisons d'hôtes</a>
        </div>
        <div class="split-media reveal">
          <img src="${GA.img("1600585154340-be6161a56a0c", 1000)}" alt="La Maison des Jacarandas" loading="lazy">
        </div>
      </div></section>

      <section class="section section-alt"><div class="container">
        <div class="section-head center reveal"><span class="eyebrow">À vivre</span><h2>Les petits plus</h2></div>
        <div class="grid-3">
          ${experiences.map((e) => `<article class="experience reveal"><img src="${GA.img(e.img, 800)}" alt="${e.title}" loading="lazy"><div><h3>${e.title}</h3><p>${e.text}</p></div></article>`).join("")}
        </div>
      </div></section>

      <section class="section"><div class="container">
        <div class="privatise privatise-wide reveal">
          <div class="privatise-body">
            <span class="eyebrow">En famille ou entre amis</span>
            <h3>La maison rien que pour vous</h3>
            <p>Chaque maison d'hôtes peut être privatisée : toutes les chambres, les espaces communs et le jardin sont réservés à votre groupe. Un tarif unique par nuit, petit-déjeuner compris.</p>
          </div>
          <ul class="privatise-houses">
            ${houses.filter((h) => h.privatisation).map((h) => `<li><a href="#/etablissement/${h.id}"><strong>${h.name}</strong><span>${h.privatisation.guests} pers. · ${GA.money(h.privatisation.price)} / nuit</span></a></li>`).join("")}
          </ul>
        </div>
      </div></section>

      <section class="section"><div class="container">
        <div class="section-head reveal"><span class="eyebrow">La sélection</span><h2>Choisissez votre maison</h2></div>
        <div class="grid-3">${houses.map(GA.components.propertyCard).join("")}</div>
      </div></section>`;
  }
};
