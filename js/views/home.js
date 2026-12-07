/* Vue : Accueil */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.home = {
  title: "Accueil",
  heroPage: true, // en-tête transparent au-dessus du visuel
  render: function () {
    var d = GA.data, c = GA.components;
    var featured = d.rooms.filter(function (r) { return r.type === "hotel"; }).slice(0, 3);

    return (
      '<section class="hero">' +
        '<div class="hero-bg"><img src="' + GA.img("1566073771259-6a8506099945", 2000) + '" alt="La piscine de l\'hôtel Grand A au crépuscule"></div>' +
        '<div class="container"><div class="hero-content">' +
          '<span class="eyebrow">Hôtel &amp; Maison d\'hôtes</span>' +
          '<h1>Le calme d\'un <em>jardin</em>,<br>le confort d\'un grand hôtel</h1>' +
          '<p>Douze chambres et une maison d\'hôtes nichées dans la verdure, pour des séjours où l\'on prend enfin le temps.</p>' +
          '<div class="hero-actions">' +
            '<a href="#/chambres" class="btn">Découvrir les chambres</a>' +
            '<a href="#/maison-d-hotes" class="btn btn-ghost-light">La maison d\'hôtes</a>' +
          '</div>' +
        '</div></div>' +
      '</section>' +

      '<section class="section section-alt"><div class="container">' +
        '<div class="highlights">' +
          '<div class="highlight reveal"><div class="highlight-icon">🌿</div><strong>Jardin de 2 ha</strong><span>Piscine et coins détente</span></div>' +
          '<div class="highlight reveal"><div class="highlight-icon">🍽️</div><strong>Table de saison</strong><span>Produits du potager</span></div>' +
          '<div class="highlight reveal"><div class="highlight-icon">💆</div><strong>Spa &amp; soins</strong><span>Sur réservation</span></div>' +
          '<div class="highlight reveal"><div class="highlight-icon">🚐</div><strong>Navette offerte</strong><span>Depuis l\'aéroport</span></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container grid-2">' +
        '<div class="split-media reveal">' +
          '<img src="' + GA.img("1551882547-ff40c63fe5fa", 1000) + '" alt="Façade de l\'hôtel" loading="lazy">' +
          '<div class="floating-card"><strong>4,9/5</strong><span>Note moyenne de nos hôtes</span></div>' +
        '</div>' +
        '<div class="split-text reveal">' +
          '<span class="eyebrow">Notre maison</span>' +
          '<h2>Une adresse pensée comme un refuge</h2>' +
          '<p>Grand A est né d\'une envie simple : recevoir comme à la maison, avec l\'exigence d\'un hôtel. Chaque chambre a été dessinée avec des artisans locaux et des matières naturelles.</p>' +
          '<p>À quelques pas, notre maison d\'hôtes offre une ambiance plus intime, pour ceux qui aiment les séjours authentiques.</p>' +
          '<a href="#/maison-d-hotes" class="link-arrow">En savoir plus →</a>' +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        '<div class="section-head center reveal">' +
          '<span class="eyebrow">Hébergement</span>' +
          '<h2>Nos chambres</h2>' +
          '<p>Du cocon pour deux à la suite familiale, trouvez l\'espace qui vous ressemble.</p>' +
        '</div>' +
        '<div class="grid-3">' + featured.map(c.roomCard).join("") + '</div>' +
        '<p style="text-align:center;margin-top:40px"><a href="#/chambres" class="btn btn-outline">Voir toutes les chambres</a></p>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="section-head center reveal"><span class="eyebrow">Avis</span><h2>Ils ont séjourné chez nous</h2></div>' +
        '<div class="grid-3">' + d.testimonials.map(c.testimonial).join("") + '</div>' +
      '</div></section>' +

      c.ctaBand()
    );
  }
};
