/* Vue : fiche détaillée d'un établissement (#/etablissement/:id) */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.property = {
  title: (params) => (GA.q.property(params.id) || { name: "Établissement" }).name,
  heroPage: true,
  render(params) {
    const p = GA.q.property(params.id);
    if (!p) return GA.views.notfound.render();
    const c = GA.components;
    const others = GA.data.properties.filter((o) => o.id !== p.id && (o.type === p.type || o.city === p.city)).slice(0, 3);
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`;
    const policyRows = [
      ["Arrivée", p.policies.checkin], ["Départ", p.policies.checkout], ["Annulation", p.policies.cancellation],
      ["Enfants", p.policies.children], ["Animaux", p.policies.pets], ["Paiement", p.policies.payment]
    ];

    return `
      <section class="property-hero">
        <img src="${GA.img(p.cover, 2000)}" alt="${p.name}">
        <div class="container property-hero-content">
          <nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="#/">Accueil</a> / <a href="#/etablissements">Nos adresses</a> / <span>${p.name}</span></nav>
          <span class="eyebrow">${GA.q.typeLabel(p.type)} · ${p.city}</span>
          <h1>${p.name}</h1>
          <p>${p.tagline}</p>
          <div class="property-hero-meta">${c.stars(p.stars)} ${c.rating(p)}</div>
        </div>
      </section>

      <nav class="subnav" aria-label="Sections de la fiche"><div class="container">
        <a href="#presentation" data-scroll>Présentation</a>
        <a href="#chambres" data-scroll>Chambres</a>
        <a href="#equipements" data-scroll>Équipements</a>
        <a href="#galerie" data-scroll>Galerie</a>
        <a href="#infos" data-scroll>Infos pratiques</a>
        <a href="#avis" data-scroll>Avis</a>
      </div></nav>

      <div class="container property-layout">
        <div class="property-main">
          <section id="presentation" class="property-section">
            <h2>Présentation</h2>
            ${p.description.map((d) => `<p>${d}</p>`).join("")}
            <ul class="highlight-list">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
          </section>

          <section id="chambres" class="property-section">
            <h2>Chambres &amp; tarifs</h2>
            <div class="room-list">
              ${p.rooms.map((r) => `
                <article class="room-row">
                  <img src="${GA.img(r.image, 700)}" alt="${r.name}" loading="lazy">
                  <div class="room-row-body">
                    <h3>${r.name}</h3>
                    <div class="room-meta"><span>${r.size} m²</span><span>${r.guests} pers.</span><span>${r.bed}</span><span>Vue ${r.view.toLowerCase()}</span></div>
                    <p>${r.description}</p>
                    <ul class="feature-tags">${r.features.map((f) => `<li>${f}</li>`).join("")}</ul>
                  </div>
                  <div class="room-row-price">
                    <span class="price">${GA.money(r.price)}<small> / nuit</small></span>
                    <a href="#/contact?etablissement=${p.id}&chambre=${r.id}" class="btn btn-small">Réserver</a>
                  </div>
                </article>`).join("")}
            </div>
            ${p.privatisation ? `
            <article class="privatise" id="privatiser">
              <div class="privatise-body">
                <span class="eyebrow">Pour une famille ou un groupe</span>
                <h3>Privatiser toute la maison</h3>
                <p>${p.privatisation.text}</p>
                <ul class="check-list">${p.privatisation.includes.map((i) => `<li>${i}</li>`).join("")}</ul>
              </div>
              <div class="privatise-price">
                <span class="price">${GA.money(p.privatisation.price)}<small> / nuit</small></span>
                <span class="privatise-min">Jusqu'à ${p.privatisation.guests} pers. · ${p.privatisation.minNights} nuits minimum</span>
                <a href="#/contact?etablissement=${p.id}&chambre=maison" class="btn">Privatiser la maison</a>
              </div>
            </article>` : ""}
          </section>

          <section id="equipements" class="property-section">
            <h2>Équipements &amp; services</h2>
            <ul class="amenities">
              ${p.amenities.map((a) => `<li><span aria-hidden="true">${GA.amenityIcons[a] || "✓"}</span>${a}</li>`).join("")}
            </ul>
          </section>

          <section id="galerie" class="property-section">
            <h2>Galerie</h2>
            <div class="property-gallery">
              ${p.gallery.map((g, i) => `<button class="gallery-thumb" data-index="${i}" aria-label="Agrandir la photo ${i + 1}"><img src="${GA.img(g, 600)}" alt="${p.name}, photo ${i + 1}" loading="lazy"></button>`).join("")}
            </div>
          </section>

          <section id="infos" class="property-section">
            <h2>Infos pratiques</h2>
            <div class="info-grid">
              <dl class="info-table">${policyRows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
              <div>
                <h3 class="small-title">À proximité</h3>
                <ul class="nearby">${p.nearby.map((n) => `<li><span>${n.name}</span><span>${n.distance}</span></li>`).join("")}</ul>
                <h3 class="small-title">Adresse</h3>
                <p>${p.address}</p>
                <a class="link-arrow" href="${mapUrl}" target="_blank" rel="noopener">Voir sur la carte →</a>
              </div>
            </div>
          </section>

          <section id="avis" class="property-section">
            <div class="reviews-head">
              <h2>Avis des hôtes</h2>
              <div class="score"><strong>${p.rating.toFixed(1)}</strong><span>${p.reviewsCount} avis vérifiés</span></div>
            </div>
            <div class="reviews-grid">${p.reviews.map(c.review).join("")}</div>
          </section>
        </div>

        <aside class="booking-card" aria-label="Réserver">
          <span class="booking-label">À partir de</span>
          <span class="price">${GA.money(GA.q.priceFrom(p))} <small>/ nuit</small></span>
          <ul class="booking-facts">
            <li>${p.rooms.length} type${p.rooms.length > 1 ? "s" : ""} de chambre</li>
            <li>${p.policies.cancellation}</li>
            <li>Réponse sous 24 h</li>
          </ul>
          <a href="#/contact?etablissement=${p.id}" class="btn btn-block">Demander une réservation</a>
          ${p.privatisation ? `<a href="#/contact?etablissement=${p.id}&chambre=maison" class="btn btn-outline btn-block">Privatiser la maison · ${GA.money(p.privatisation.price)}</a>` : ""}
          <a href="tel:+261340000000" class="btn btn-outline btn-block">Appeler</a>
        </aside>
      </div>

      ${others.length ? `
      <section class="section section-alt"><div class="container">
        <div class="section-head reveal"><span class="eyebrow">À découvrir aussi</span><h2>D'autres adresses de la collection</h2></div>
        <div class="grid-3">${others.map(c.propertyCard).join("")}</div>
      </div></section>` : ""}

      ${c.lightboxMarkup()}`;
  },

  mount(root, params) {
    const p = GA.q.property(params.id);
    if (!p) return;

    const lb = GA.lightbox(root, () => p.gallery.map((id, i) => ({ id, caption: `${p.name} · photo ${i + 1} / ${p.gallery.length}` })));
    root.querySelectorAll(".gallery-thumb").forEach((b) => b.addEventListener("click", () => lb.open(+b.dataset.index)));

    // Les liens de la sous-navigation défilent sans changer de route
    root.querySelectorAll("[data-scroll]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = root.querySelector(a.getAttribute("href"));
      const offset = 140 + (document.getElementById("demoBanner") && !document.body.classList.contains("demo-closed") ? 40 : 0);
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    }));

    return lb.destroy;
  }
};
