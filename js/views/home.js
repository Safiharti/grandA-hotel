/* Vue : Accueil */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.home = {
  title: "Accueil",
  heroPage: true, // en-tête transparent au-dessus du visuel
  render() {
    const { properties, destinations } = GA.data;
    const c = GA.components;
    const reviews = properties
      .flatMap((p) => p.reviews.filter((r) => r.rating === 5).slice(0, 1).map((r) => Object.assign({}, r, { property: p })))
      .slice(0, 3);
    const roomCount = GA.q.allRooms().length;

    return `
      <section class="hero">
        <div class="hero-bg"><img src="${GA.img("1566073771259-6a8506099945", 2000)}" alt="La piscine du Grand A Hôtel au crépuscule"></div>
        <div class="container"><div class="hero-content">
          <span class="eyebrow">Hôtels &amp; Maisons d'hôtes</span>
          <h1>Six adresses,<br>une même <em>façon de recevoir</em></h1>
          <p>De la capitale aux plages de Nosy Be, des volcans d'Antsirabe à la forêt d'Andasibe : choisissez le séjour qui vous ressemble.</p>
          <div class="hero-actions">
            <a href="#/etablissements" class="btn">Voir nos adresses</a>
            <a href="#/contact" class="btn btn-ghost-light">Demander une réservation</a>
          </div>
        </div></div>
      </section>

      <section class="section-tight section-alt"><div class="container">
        <div class="highlights">
          <div class="highlight reveal"><strong>${properties.length}</strong><span>établissements</span></div>
          <div class="highlight reveal"><strong>${roomCount}</strong><span>chambres, suites et villas</span></div>
          <div class="highlight reveal"><strong>${destinations.length}</strong><span>destinations</span></div>
          <div class="highlight reveal"><strong>4,8/5</strong><span>note moyenne de nos hôtes</span></div>
        </div>
      </div></section>

      <section class="section"><div class="container">
        <div class="section-head-row reveal">
          <div class="section-head">
            <span class="eyebrow">La collection</span>
            <h2>Nos hôtels et maisons d'hôtes</h2>
            <p>Grands hôtels pour se faire choyer, maisons d'hôtes pour vivre comme un habitant.</p>
          </div>
          <a href="#/etablissements" class="link-arrow">Toutes les adresses →</a>
        </div>
        <div class="grid-3">${properties.map(c.propertyCard).join("")}</div>
      </div></section>

      <section class="section section-alt"><div class="container">
        <div class="section-head center reveal">
          <span class="eyebrow">Destinations</span>
          <h2>Où partir ?</h2>
        </div>
        <div class="destinations">
          ${destinations.map((d) => {
            const count = properties.filter((p) => p.city === d.name).length;
            return `
              <a class="destination reveal" href="#/etablissements?ville=${encodeURIComponent(d.name)}">
                <img src="${GA.img(d.image, 700)}" alt="${d.name}" loading="lazy">
                <span class="destination-text"><strong>${d.name}</strong>${d.text} · ${count} adresse${count > 1 ? "s" : ""}</span>
              </a>`;
          }).join("")}
        </div>
      </div></section>

      <section class="section"><div class="container grid-2">
        <div class="split-media reveal">
          <img src="${GA.img("1551882547-ff40c63fe5fa", 1000)}" alt="Façade du Grand A Hôtel" loading="lazy">
          <div class="floating-card"><strong>2012</strong><span>Ouverture de notre première adresse</span></div>
        </div>
        <div class="split-text reveal">
          <span class="eyebrow">Notre histoire</span>
          <h2>Recevoir comme à la maison, avec l'exigence d'un hôtel</h2>
          <p>Tout a commencé avec un jardin de jacarandas à Antananarivo. Depuis, chaque nouvelle adresse suit les mêmes principes : des lieux à taille humaine, des artisans locaux, une cuisine de saison et des équipes qui connaissent leur région par cœur.</p>
          <ul class="check-list">
            <li>Réservation directe au meilleur prix</li>
            <li>Réponse sous 24 h, en français, malgache et anglais</li>
            <li>Transferts et circuits organisés entre nos adresses</li>
          </ul>
          <a href="#/maisons-d-hotes" class="link-arrow">Découvrir nos maisons d'hôtes →</a>
        </div>
      </div></section>

      <section class="section section-alt"><div class="container">
        <div class="section-head center reveal"><span class="eyebrow">Avis</span><h2>Ils ont séjourné chez nous</h2></div>
        <div class="grid-3">${reviews.map(c.review).join("")}</div>
      </div></section>

      ${c.ctaBand()}`;
  }
};
