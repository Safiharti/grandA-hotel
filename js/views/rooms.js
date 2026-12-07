/* Vue : Chambres, avec filtre Hôtel / Maison d'hôtes */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.rooms = {
  title: "Chambres",
  render: function () {
    return (
      '<section class="page-hero"><div class="container">' +
        '<span class="eyebrow">Hébergement</span>' +
        '<h1>Chambres &amp; suites</h1>' +
        '<p>Six univers, un même soin du détail. Tous nos tarifs incluent le petit-déjeuner et l\'accès à la piscine.</p>' +
      '</div></section>' +
      '<section class="section"><div class="container">' +
        '<div class="filters" role="group" aria-label="Filtrer les chambres">' +
          '<button class="filter-btn is-active" data-filter="all">Toutes</button>' +
          '<button class="filter-btn" data-filter="hotel">Hôtel</button>' +
          '<button class="filter-btn" data-filter="maison">Maison d\'hôtes</button>' +
        '</div>' +
        '<div class="grid-3" id="roomsGrid"></div>' +
      '</div></section>' +
      GA.components.ctaBand()
    );
  },

  // Appelé après l'insertion du HTML dans la page
  mount: function (root) {
    var grid = root.querySelector("#roomsGrid");
    var buttons = root.querySelectorAll(".filter-btn");

    function show(filter) {
      var list = GA.data.rooms.filter(function (r) { return filter === "all" || r.type === filter; });
      grid.innerHTML = list.map(GA.components.roomCard).join("");
      GA.app.observeReveal(grid);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        show(btn.getAttribute("data-filter"));
      });
    });

    show("all");
  }
};
