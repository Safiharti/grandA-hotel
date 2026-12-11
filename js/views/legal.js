/* Vues : mentions légales et politique de confidentialité.
   Site de démonstration : remplacez les champs entre crochets par les vraies informations
   de l'établissement avant toute mise en ligne pour un client. */
window.GA = window.GA || {};
GA.views = GA.views || {};

GA.legal = {
  wa: "https://wa.me/261341155392",
  page(eyebrow, title, intro, updated, body) {
    return `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">${eyebrow}</span>
        <h1>${title}</h1>
        <p>${intro}</p>
      </div></section>
      <section class="section"><div class="container legal">
        <p class="legal-updated">Dernière mise à jour : ${updated}</p>
        <div class="legal-notice"><strong>Site de démonstration.</strong> Grand A Hôtels &amp; Maisons d'hôtes est une collection fictive : aucun séjour ne peut être réservé et aucune donnée saisie n'est envoyée.</div>
        ${body}
        <nav class="legal-links" aria-label="Pages légales">
          <a href="#/mentions-legales">Mentions légales</a>
          <a href="#/confidentialite">Politique de confidentialité</a>
        </nav>
      </div></section>`;
  }
};

GA.views.legal = {
  title: "Mentions légales",
  render() {
    const wa = GA.legal.wa;
    return GA.legal.page("Informations légales", "Mentions légales",
      "Qui édite ce site, qui l'héberge, et à quelles conditions vous pouvez l'utiliser.",
      "décembre 2026", `
        <h2>Éditeur du site</h2>
        <p>Ce site est un projet de démonstration conçu et édité par <strong>Grand A</strong>, créateur de sites web professionnels à Madagascar.</p>
        <ul>
          <li>Contact : <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a> ou <a href="tel:+261341155392">+261 34 11 553 92</a></li>
          <li>Responsable de la publication : Grand A</li>
        </ul>
        <p>Pour un établissement réel, cette section indique : raison sociale, forme juridique, adresse du siège, numéros NIF, STAT et RCS, téléphone, e-mail et nom du responsable de la publication.</p>

        <h2>Hébergement</h2>
        <p>[Nom de l'hébergeur], [adresse], [site web de l'hébergeur]. À compléter lors de la mise en ligne.</p>

        <h2>Contenus fictifs</h2>
        <p>Les établissements, chambres, prix, avis clients, numéros de téléphone et adresses e-mail présentés (hors coordonnées de Grand A) sont inventés pour illustrer le savoir-faire de Grand A. Toute ressemblance avec un établissement existant serait fortuite.</p>

        <h2>Propriété intellectuelle</h2>
        <p>La structure, le design, les textes et le code du site appartiennent à Grand A. Toute reproduction sans autorisation est interdite.</p>
        <p>Les photographies proviennent d'<a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> et sont utilisées selon la licence Unsplash. Elles illustrent l'ambiance des lieux et ne représentent pas les établissements fictifs du site.</p>

        <h2>Responsabilité</h2>
        <p>Les informations du site sont données à titre indicatif. Grand A ne peut être tenu responsable d'une décision prise sur la base de ce contenu de démonstration, ni du contenu des sites externes vers lesquels il renvoie.</p>

        <h2>Droit applicable</h2>
        <p>Le présent site et ses mentions sont soumis au droit malgache.</p>`);
  }
};

GA.views.privacy = {
  title: "Politique de confidentialité",
  render() {
    const wa = GA.legal.wa;
    return GA.legal.page("Vos données", "Politique de confidentialité",
      "Quelles informations ce site traite, pourquoi, et comment exercer vos droits.",
      "décembre 2026", `
        <h2>Responsable du traitement</h2>
        <p>Grand A, joignable par <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a> ou au <a href="tel:+261341155392">+261 34 11 553 92</a>. Le traitement suit la loi malgache n° 2014-038 du 9 janvier 2015 sur la protection des données à caractère personnel.</p>

        <h2>Données collectées</h2>
        <p>Le formulaire de réservation demande votre nom, votre e-mail, l'établissement et la chambre souhaités, vos dates, le nombre de voyageurs et un message facultatif.</p>
        <p><strong>Sur ce site de démonstration, rien n'est envoyé ni enregistré</strong> : les informations restent dans votre navigateur et disparaissent dès que vous quittez la page.</p>

        <h2>Utilisation sur un site réel</h2>
        <p>Pour un établissement réel, ces données serviraient uniquement à répondre à votre demande et à organiser votre séjour. Elles ne seraient jamais vendues. Elles seraient conservées le temps de traiter la demande, puis jusqu'à 3 ans après le dernier contact.</p>

        <h2>Cookies et stockage</h2>
        <p>Le site n'utilise ni cookie publicitaire ni outil de mesure d'audience. Il garde seulement en mémoire, le temps de votre visite, le fait que vous avez fermé le bandeau de démonstration (stockage de session du navigateur).</p>

        <h2>Services tiers</h2>
        <p>Pour afficher le site, votre navigateur charge des polices depuis Google Fonts et des photos depuis Unsplash. Ces services reçoivent alors votre adresse IP, comme pour toute page web. Les liens WhatsApp ouvrent l'application WhatsApp, soumise à sa propre politique de confidentialité.</p>

        <h2>Vos droits</h2>
        <p>Vous pouvez demander l'accès à vos données, leur rectification, leur suppression ou vous opposer à leur traitement en écrivant à Grand A par <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>. Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la Commission Malagasy de l'Informatique et des Libertés (CMIL).</p>`);
  }
};
