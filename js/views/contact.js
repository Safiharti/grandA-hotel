/* Vue : Contact et demande de réservation (validation côté client) */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.contact = {
  title: "Contact & réservation",
  render: function (params) {
    var selected = params.chambre || "";
    var options = '<option value="">Pas de préférence</option>' + GA.data.rooms.map(function (r) {
      return '<option value="' + r.id + '"' + (r.id === selected ? " selected" : "") + '>' + r.name + ' · ' + r.price + ' €</option>';
    }).join("");

    return (
      '<section class="page-hero"><div class="container">' +
        '<span class="eyebrow">Réservation</span>' +
        '<h1>Préparons votre séjour</h1>' +
        '<p>Indiquez vos dates et vos envies : nous revenons vers vous sous 24 h avec une proposition personnalisée.</p>' +
      '</div></section>' +
      '<section class="section"><div class="container contact-grid">' +
        '<div class="contact-card reveal">' +
          '<form class="form" id="bookingForm" novalidate>' +
            '<div class="form-row">' +
              GA.views.contact.field("name", "Nom complet", '<input id="name" name="name" type="text" autocomplete="name" required>') +
              GA.views.contact.field("email", "E-mail", '<input id="email" name="email" type="email" autocomplete="email" required>') +
            '</div>' +
            '<div class="form-row">' +
              GA.views.contact.field("arrival", "Arrivée", '<input id="arrival" name="arrival" type="date" required>') +
              GA.views.contact.field("departure", "Départ", '<input id="departure" name="departure" type="date" required>') +
            '</div>' +
            '<div class="form-row">' +
              GA.views.contact.field("room", "Chambre", '<select id="room" name="room">' + options + '</select>') +
              GA.views.contact.field("guests", "Voyageurs", '<select id="guests" name="guests"><option>1</option><option selected>2</option><option>3</option><option>4</option></select>') +
            '</div>' +
            GA.views.contact.field("message", "Message (facultatif)", '<textarea id="message" name="message" rows="4" placeholder="Occasion particulière, horaire d\'arrivée…"></textarea>') +
            '<button type="submit" class="btn">Envoyer ma demande</button>' +
            '<div class="form-success" id="formSuccess" role="status"></div>' +
          '</form>' +
        '</div>' +
        '<aside class="contact-info reveal">' +
          '<div class="info-item"><div class="info-icon">📍</div><div><strong>Adresse</strong><p>12 chemin des Jacarandas</p></div></div>' +
          '<div class="info-item"><div class="info-icon">📞</div><div><strong>Téléphone</strong><p><a href="tel:+261340000000">+261 34 00 000 00</a></p></div></div>' +
          '<div class="info-item"><div class="info-icon">✉️</div><div><strong>E-mail</strong><p><a href="mailto:bonjour@grand-a.example">bonjour@grand-a.example</a></p></div></div>' +
          '<div class="info-item"><div class="info-icon">🕒</div><div><strong>Accueil</strong><p>Tous les jours, 7 h – 22 h</p></div></div>' +
          '<div class="map-placeholder"><img src="' + GA.img("1520250497591-112f2f40a3f4", 900) + '" alt="Vue sur le domaine" loading="lazy"></div>' +
        '</aside>' +
      '</div></section>'
    );
  },

  field: function (id, label, control) {
    return '<div class="field" data-field="' + id + '"><label for="' + id + '">' + label + '</label>' + control + '<span class="field-error"></span></div>';
  },

  mount: function (root) {
    var form = root.querySelector("#bookingForm");
    var success = root.querySelector("#formSuccess");
    var today = new Date().toISOString().split("T")[0];
    form.arrival.min = today;
    form.departure.min = today;
    form.arrival.addEventListener("change", function () { form.departure.min = form.arrival.value || today; });

    function setError(name, msg) {
      var f = form.querySelector('[data-field="' + name + '"]');
      f.classList.toggle("has-error", !!msg);
      f.querySelector(".field-error").textContent = msg || "";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var v = {
        name: form.name.value.trim(), email: form.email.value.trim(),
        arrival: form.arrival.value, departure: form.departure.value
      };

      setError("name", v.name.length < 2 ? "Merci d'indiquer votre nom." : ""); if (v.name.length < 2) ok = false;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email);
      setError("email", emailOk ? "" : "Adresse e-mail invalide."); if (!emailOk) ok = false;
      setError("arrival", v.arrival ? "" : "Choisissez une date."); if (!v.arrival) ok = false;
      var depOk = v.departure && v.departure > v.arrival;
      setError("departure", depOk ? "" : "Le départ doit suivre l'arrivée."); if (!depOk) ok = false;

      if (!ok) { form.querySelector(".has-error input").focus(); return; }

      // Démo : aucune donnée n'est envoyée. Branchez ici Formspree, EmailJS ou votre back-end.
      var nights = Math.round((new Date(v.departure) - new Date(v.arrival)) / 86400000);
      success.textContent = "Merci " + v.name.split(" ")[0] + " ! Votre demande pour " + nights + " nuit" + (nights > 1 ? "s" : "") + " a bien été reçue. Nous vous répondons sous 24 h.";
      success.classList.add("is-visible");
      form.reset();
    });
  }
};
