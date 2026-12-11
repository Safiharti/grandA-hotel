/* Composants HTML réutilisés par plusieurs vues */
window.GA = window.GA || {};

GA.components = {
  stars(n) {
    return n ? `<span class="stars" aria-label="${n} étoiles">${"★".repeat(n)}</span>` : "";
  },

  rating(p) {
    return `<span class="rating"><strong>${p.rating.toFixed(1)}</strong> / 5 · ${p.reviewsCount} avis</span>`;
  },

  propertyCard(p) {
    return `
      <article class="property-card reveal">
        <a href="#/etablissement/${p.id}" class="property-card-media">
          <img src="${GA.img(p.cover, 900)}" alt="${p.name}" loading="lazy">
          <span class="badge">${GA.q.typeLabel(p.type)}</span>
        </a>
        <div class="property-card-body">
          <div class="property-card-top">
            <span class="location">📍 ${p.city}</span>
            ${GA.components.stars(p.stars)}
          </div>
          <h3><a href="#/etablissement/${p.id}">${p.name}</a></h3>
          <p>${p.tagline}</p>
          <div class="property-card-foot">
            <span class="price"><small>dès</small> ${GA.money(GA.q.priceFrom(p))} <small>/ nuit</small></span>
            <span class="rating-pill">★ ${p.rating.toFixed(1)}</span>
          </div>
          <a href="#/etablissement/${p.id}" class="btn btn-outline btn-block">Découvrir</a>
        </div>
      </article>`;
  },

  roomCard(room, property) {
    const p = property || room.property;
    return `
      <article class="room-card reveal">
        <div class="room-card-media">
          <img src="${GA.img(room.image, 900)}" alt="${room.name}" loading="lazy">
          <span class="badge">${GA.q.typeLabel(p.type)}</span>
        </div>
        <div class="room-card-body">
          <a class="room-property" href="#/etablissement/${p.id}">${p.name} · ${p.city}</a>
          <h3>${room.name}</h3>
          <div class="room-meta"><span>${room.size} m²</span><span>${room.guests} pers.</span><span>${room.bed}</span><span>Vue ${room.view.toLowerCase()}</span></div>
          <p>${room.description}</p>
          <ul class="feature-tags">${room.features.map((f) => `<li>${f}</li>`).join("")}</ul>
          <div class="room-card-foot">
            <span class="price">${GA.money(room.price)} <small>/ nuit</small></span>
            <a class="link-arrow" href="#/contact?etablissement=${p.id}&chambre=${room.id}">Réserver →</a>
          </div>
        </div>
      </article>`;
  },

  review(r) {
    return `
      <figure class="quote-card reveal">
        <div class="stars" aria-label="${r.rating} sur 5">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
        <blockquote>« ${r.text} »</blockquote>
        <cite>${r.author}, ${r.origin}${r.date ? ` · ${r.date}` : ""}${r.property ? `<br><a href="#/etablissement/${r.property.id}">${r.property.name}</a>` : ""}</cite>
      </figure>`;
  },

  emptyState(text) {
    return `<div class="empty-state"><div class="empty-icon">🔍</div><p>${text}</p><button class="btn btn-outline" data-reset>Réinitialiser les filtres</button></div>`;
  },

  ctaBand() {
    return `
      <section class="section"><div class="container">
        <div class="cta-band reveal">
          <img src="${GA.img("1542314831-068cd1dbfeeb", 1600)}" alt="" loading="lazy">
          <span class="eyebrow">Votre séjour</span>
          <h2>Offrez-vous une parenthèse</h2>
          <p>Envoyez-nous vos dates : nous vous répondons sous 24 h avec une proposition sur mesure.</p>
          <a href="#/contact" class="btn">Demander une réservation</a>
        </div>
      </div></section>`;
  },

  lightboxMarkup() {
    return `
      <div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo agrandie">
        <button class="lightbox-btn lightbox-close" aria-label="Fermer">✕</button>
        <button class="lightbox-btn lightbox-prev" aria-label="Photo précédente">‹</button>
        <figure><img src="" alt=""><figcaption class="lightbox-caption"></figcaption></figure>
        <button class="lightbox-btn lightbox-next" aria-label="Photo suivante">›</button>
      </div>`;
  }
};

/* Lightbox réutilisable : items = [{ id, caption }]. Renvoie { open, destroy }. */
GA.lightbox = function (root, getItems) {
  const box = root.querySelector(".lightbox");
  const img = box.querySelector("img");
  const cap = box.querySelector("figcaption");
  let current = 0;

  function open(i) {
    const items = getItems();
    current = (i + items.length) % items.length;
    img.src = GA.img(items[current].id, 1600);
    img.alt = items[current].caption;
    cap.textContent = items[current].caption;
    box.classList.add("is-open");
    box.querySelector(".lightbox-close").focus();
  }
  const close = () => box.classList.remove("is-open");

  box.querySelector(".lightbox-close").addEventListener("click", close);
  box.querySelector(".lightbox-prev").addEventListener("click", () => open(current - 1));
  box.querySelector(".lightbox-next").addEventListener("click", () => open(current + 1));
  box.addEventListener("click", (e) => { if (e.target === box) close(); });

  function onKey(e) {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") open(current + 1);
    if (e.key === "ArrowLeft") open(current - 1);
  }
  document.addEventListener("keydown", onKey);

  return { open, destroy: () => document.removeEventListener("keydown", onKey) };
};
