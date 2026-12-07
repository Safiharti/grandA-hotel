/* Composants HTML réutilisés par plusieurs vues */
window.GA = window.GA || {};

GA.components = {
  roomCard: function (room) {
    var label = room.type === "maison" ? "Maison d'hôtes" : "Hôtel";
    return (
      '<article class="room-card reveal">' +
        '<div class="room-card-media">' +
          '<img src="' + GA.img(room.image, 900) + '" alt="' + room.name + '" loading="lazy">' +
          '<span class="badge">' + label + '</span>' +
        '</div>' +
        '<div class="room-card-body">' +
          '<h3>' + room.name + '</h3>' +
          '<div class="room-meta"><span>' + room.size + ' m²</span><span>' + room.guests + ' pers.</span><span>' + room.bed + '</span></div>' +
          '<p>' + room.description + '</p>' +
          '<div class="room-card-foot">' +
            '<span class="price">' + room.price + ' € <small>/ nuit</small></span>' +
            '<a class="link-arrow" href="#/contact?chambre=' + room.id + '">Réserver →</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  },

  testimonial: function (t) {
    return (
      '<figure class="quote-card reveal">' +
        '<div class="stars" aria-label="5 étoiles">★★★★★</div>' +
        '<blockquote>« ' + t.text + ' »</blockquote>' +
        '<cite>' + t.author + '</cite>' +
      '</figure>'
    );
  },

  ctaBand: function () {
    return (
      '<section class="section"><div class="container">' +
        '<div class="cta-band reveal">' +
          '<img src="' + GA.img("1542314831-068cd1dbfeeb", 1600) + '" alt="" loading="lazy">' +
          '<span class="eyebrow">Votre séjour</span>' +
          '<h2>Offrez-vous une parenthèse</h2>' +
          '<p>Envoyez-nous vos dates : nous vous répondons sous 24 h avec une proposition sur mesure.</p>' +
          '<a href="#/contact" class="btn">Demander une réservation</a>' +
        '</div>' +
      '</div></section>'
    );
  }
};
