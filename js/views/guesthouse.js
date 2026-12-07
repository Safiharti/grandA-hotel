/* Vue : Maison d'hôtes */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.guesthouse = {
  title: "Maison d'hôtes",
  render: function () {
    var rooms = GA.data.rooms.filter(function (r) { return r.type === "maison"; });
    var experiences = [
      { img: "1504754524776-8f4f37790ca0", title: "Petit-déjeuner maison", text: "Confitures, pain du jour et fruits du jardin, servis sur la véranda." },
      { img: "1585320806297-9794b3e4eeae", title: "Ateliers au potager", text: "Cueillez vos herbes et apprenez quelques recettes avec notre cheffe." },
      { img: "1544161515-4ab6ce6db874", title: "Moments bien-être", text: "Massages aux huiles locales, à réserver la veille auprès de l'accueil." }
    ];

    return (
      '<section class="page-hero"><div class="container">' +
        '<span class="eyebrow">L\'esprit maison</span>' +
        '<h1>La maison d\'hôtes</h1>' +
        '<p>Une demeure de caractère à deux pas de l\'hôtel, avec seulement deux chambres pour une atmosphère intime et familiale.</p>' +
      '</div></section>' +

      '<section class="section"><div class="container grid-2">' +
        '<div class="split-text reveal">' +
          '<span class="eyebrow">Authentique</span>' +
          '<h2>Comme chez des amis</h2>' +
          '<p>Parquets anciens, meubles chinés et grande table partagée : ici, on se retrouve le soir autour d\'un dîner préparé avec les produits du jardin.</p>' +
          '<ul class="check-list">' +
            '<li>Petit-déjeuner inclus</li>' +
            '<li>Accès à la piscine et au spa de l\'hôtel</li>' +
            '<li>Dîner d\'hôtes sur réservation</li>' +
            '<li>Wi-Fi et parking gratuits</li>' +
          '</ul>' +
          '<a href="#/contact" class="btn">Réserver une chambre</a>' +
        '</div>' +
        '<div class="split-media reveal">' +
          '<img src="' + GA.img("1600585154340-be6161a56a0c", 1000) + '" alt="La maison d\'hôtes" loading="lazy">' +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        '<div class="section-head center reveal"><span class="eyebrow">À vivre</span><h2>Les petits plus</h2></div>' +
        '<div class="grid-3">' +
          experiences.map(function (e) {
            return '<article class="experience reveal"><img src="' + GA.img(e.img, 800) + '" alt="' + e.title + '" loading="lazy"><div><h3>' + e.title + '</h3><p>' + e.text + '</p></div></article>';
          }).join("") +
        '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="section-head reveal"><span class="eyebrow">Hébergement</span><h2>Les chambres de la maison</h2></div>' +
        '<div class="grid-3">' + rooms.map(GA.components.roomCard).join("") + '</div>' +
      '</div></section>'
    );
  }
};
