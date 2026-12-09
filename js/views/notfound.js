/* Vue : page introuvable */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.views.notfound = {
  title: "Page introuvable",
  render() {
    return `
      <section class="notfound"><div class="container">
        <span class="eyebrow">Erreur 404</span>
        <h1>Cette page s'est égarée</h1>
        <p>Elle a peut-être pris quelques jours de vacances.</p>
        <a href="#/" class="btn">Retour à l'accueil</a>
      </div></section>`;
  }
};
