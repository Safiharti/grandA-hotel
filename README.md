# Grand A · Hôtel & Maison d'hôtes (site de démonstration)

Site vitrine en HTML, CSS et JavaScript pur, sans framework ni outil de build.

## Arborescence

```
grand-a-hotel/
├── index.html            Page unique (structure, en-tête, pied de page)
├── README.md
├── creer_site.py         (optionnel) recrée toute l'arborescence
├── assets/
│   └── favicon.svg
├── css/
│   ├── variables.css     Couleurs, polices, espacements
│   ├── base.css          Réinitialisation et typographie
│   ├── layout.css        Conteneur, en-tête, menu, pied de page
│   ├── components.css    Boutons, cartes, formulaires, lightbox
│   └── pages.css         Styles propres à chaque page
└── js/
    ├── data.js           Contenu : chambres, galerie, avis
    ├── components.js     Morceaux de HTML réutilisables
    ├── router.js         Routeur SPA (#/page)
    ├── app.js            Démarrage, menu mobile, animations
    └── views/
        ├── home.js       Accueil
        ├── rooms.js      Chambres (avec filtre)
        ├── guesthouse.js Maison d'hôtes
        ├── gallery.js    Galerie + lightbox
        ├── contact.js    Formulaire de réservation
        └── notfound.js   Page 404
```

## Installer l'arborescence en une commande

1. Téléchargez `creer_site.py` dans un dossier vide.
2. Lancez : `python creer_site.py` (ou `python3 creer_site.py`).
3. Le dossier `grand-a-hotel/` est créé avec tous les fichiers ci-dessus, `index.html` compris.

Python 3 suffit, aucune dépendance. Les fichiers déjà présents sont écrasés.

## Lancer le site

Double-cliquez sur `index.html`, ou lancez un petit serveur local :
`npx serve .` ou `python -m http.server`.

## Mettre en ligne

Glissez le dossier sur Netlify Drop, ou poussez-le sur GitHub Pages / Vercel.
Le routeur utilise le `#`, donc aucune configuration serveur n'est nécessaire.

## Modifier le contenu

Les chambres, photos et avis sont dans `js/data.js`.
Le formulaire est en mode démo : branchez Formspree ou EmailJS dans `js/views/contact.js`.
