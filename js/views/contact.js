/* Vue : contact et demande de réservation (validation côté client) */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.contact = {
  title: "Contact & réservation",
  field(id, label, control) {
    return `<div class="field" data-field="${id}"><label for="${id}">${label}</label>${control}<span class="field-error"></span></div>`;
  },

  render(params) {
    const f = GA.views.contact.field;
    const propertyOptions = `<option value="">Choisir un établissement</option>` +
      GA.data.properties.map((p) => `<option value="${p.id}" ${p.id === params.etablissement ? "selected" : ""}>${p.name} · ${p.city}</option>`).join("");

    return `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">Réservation</span>
        <h1>Préparons votre séjour</h1>
        <p>Indiquez l'adresse, vos dates et vos envies : nous revenons vers vous sous 24 h avec une proposition personnalisée.</p>
      </div></section>
      <section class="section"><div class="container contact-grid">
        <div class="contact-card reveal">
          <form class="form" id="bookingForm" novalidate>
            <div class="form-row">
              ${f("name", "Nom complet", `<input id="name" name="name" type="text" autocomplete="name" required>`)}
              ${f("email", "E-mail", `<input id="email" name="email" type="email" autocomplete="email" required>`)}
            </div>
            <div class="form-row">
              ${f("property", "Établissement", `<select id="property" name="property">${propertyOptions}</select>`)}
              ${f("room", "Chambre", `<select id="room" name="room"></select>`)}
            </div>
            <div class="form-row">
              ${f("arrival", "Arrivée", `<input id="arrival" name="arrival" type="date" required>`)}
              ${f("departure", "Départ", `<input id="departure" name="departure" type="date" required>`)}
            </div>
            ${f("guests", "Voyageurs", `<select id="guests" name="guests"></select>`)}
            <div class="estimate" id="estimate" aria-live="polite"></div>
            ${f("message", "Message (facultatif)", `<textarea id="message" name="message" rows="4" placeholder="Occasion particulière, horaire d'arrivée, transfert…"></textarea>`)}
            <p class="form-note">Vos informations servent uniquement à répondre à votre demande. Voir notre <a href="#/confidentialite">politique de confidentialité</a>.</p>
            <button type="submit" class="btn">Envoyer ma demande</button>
            <div class="form-success" id="formSuccess" role="status"></div>
          </form>
        </div>
        <aside class="contact-info reveal">
          <div class="info-item"><div class="info-icon">📞</div><div><strong>Centrale de réservation</strong><p><a href="tel:+261340000000">+261 34 00 000 00</a></p></div></div>
          <div class="info-item"><div class="info-icon">✉️</div><div><strong>E-mail</strong><p><a href="mailto:bonjour@grand-a.example">bonjour@grand-a.example</a></p></div></div>
          <div class="info-item"><div class="info-icon">🕒</div><div><strong>Horaires</strong><p>Tous les jours, 7 h – 22 h</p></div></div>
          <div class="info-item"><div class="info-icon">🗺️</div><div><strong>Circuits sur mesure</strong><p>Combinez plusieurs adresses : nous organisons les transferts entre elles.</p></div></div>
          <div class="map-placeholder"><img src="${GA.img("1520250497591-112f2f40a3f4", 900)}" alt="Le jardin du Grand A Hôtel" loading="lazy"></div>
        </aside>
      </div></section>`;
  },

  mount(root, params) {
    const form = root.querySelector("#bookingForm");
    const success = root.querySelector("#formSuccess");
    const estimate = root.querySelector("#estimate");
    const today = new Date().toISOString().split("T")[0];
    form.arrival.min = today;
    form.departure.min = today;

    function fillRooms(selectedRoom) {
      const p = GA.q.property(form.property.value);
      form.room.disabled = !p;
      form.room.innerHTML = p
        ? `<option value="">Pas de préférence</option>` + p.rooms.map((r) => `<option value="${r.id}" ${r.id === selectedRoom ? "selected" : ""}>${r.name} · ${GA.money(r.price)} (${r.guests} pers.)</option>`).join("") +
          (p.privatisation ? `<option value="maison" ${selectedRoom === "maison" ? "selected" : ""}>Toute la maison (privatisation) · ${GA.money(p.privatisation.price)} (${p.privatisation.guests} pers.)</option>` : "")
        : `<option value="">Choisissez d'abord un établissement</option>`;
      fillGuests();
    }

    // Le choix "Toute la maison" correspond à une privatisation
    function selection() {
      const p = GA.q.property(form.property.value);
      if (!p || !form.room.value) return null;
      if (form.room.value === "maison" && p.privatisation) {
        return { name: "toute la maison", price: p.privatisation.price, guests: p.privatisation.guests, minNights: p.privatisation.minNights, whole: true };
      }
      const r = p.rooms.find((x) => x.id === form.room.value);
      return r ? { name: r.name, price: r.price, guests: r.guests, minNights: 1, whole: false } : null;
    }

    // Le nombre de voyageurs proposé dépend de la chambre (ou de la maison) choisie
    function fillGuests() {
      const s = selection();
      const max = s ? s.guests : 6;
      const current = +form.guests.value || 2;
      form.guests.innerHTML = Array.from({ length: max }, (_, i) => i + 1)
        .map((n) => `<option ${n === Math.min(current, max) ? "selected" : ""}>${n}</option>`).join("");
      updateEstimate();
    }

    function nights() {
      const a = form.arrival.value, d = form.departure.value;
      return a && d && d > a ? Math.round((new Date(d) - new Date(a)) / 86400000) : 0;
    }

    function updateEstimate() {
      const s = selection();
      const n = nights();
      if (s && s.whole && n && n < s.minNights) {
        estimate.innerHTML = `La privatisation se réserve pour <strong>${s.minNights} nuits minimum</strong>.`;
        estimate.classList.add("is-visible");
      } else if (s && n) {
        estimate.innerHTML = `Estimation${s.whole ? " pour toute la maison" : ""} : <strong>${n} nuit${n > 1 ? "s" : ""} × ${GA.money(s.price)} = ${GA.money(n * s.price)}</strong>`;
        estimate.classList.add("is-visible");
      } else if (s && s.whole) {
        estimate.innerHTML = `Privatisation : <strong>${GA.money(s.price)} / nuit</strong>, jusqu'à ${s.guests} personnes, ${s.minNights} nuits minimum.`;
        estimate.classList.add("is-visible");
      } else {
        estimate.classList.remove("is-visible");
      }
    }

    function setError(name, msg) {
      const f = form.querySelector(`[data-field="${name}"]`);
      f.classList.toggle("has-error", !!msg);
      f.querySelector(".field-error").textContent = msg || "";
      return !msg;
    }

    form.property.addEventListener("change", () => fillRooms());
    form.room.addEventListener("change", fillGuests);
    form.arrival.addEventListener("change", () => { form.departure.min = form.arrival.value || today; updateEstimate(); });
    form.departure.addEventListener("change", updateEstimate);
    fillRooms(params.chambre);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const ok = [
        setError("name", name.length < 2 ? "Merci d'indiquer votre nom." : ""),
        setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()) ? "" : "Adresse e-mail invalide."),
        setError("property", form.property.value ? "" : "Choisissez un établissement."),
        setError("arrival", form.arrival.value ? "" : "Choisissez une date."),
        setError("departure", !nights() ? "Le départ doit suivre l'arrivée."
          : (selection() && selection().whole && nights() < selection().minNights) ? `La privatisation demande ${selection().minNights} nuits minimum.` : "")
      ].every(Boolean);

      if (!ok) { form.querySelector(".has-error input, .has-error select").focus(); return; }

      // Démo : aucune donnée n'est envoyée. Branchez ici Formspree, EmailJS ou votre back-end.
      const p = GA.q.property(form.property.value);
      const n = nights();
      const s = selection();
      const what = s && s.whole ? `la privatisation de ${p.name}` : `votre séjour à ${p.name}`;
      success.textContent = `Merci ${name.split(" ")[0]} ! Votre demande pour ${what} (${n} nuit${n > 1 ? "s" : ""}) a bien été reçue. Nous vous répondons sous 24 h.`;
      success.classList.add("is-visible");
      form.reset();
      fillRooms();
    });
  }
};
