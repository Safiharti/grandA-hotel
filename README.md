# Grand A · Hôtels & Maisons d'hôtes (site de démonstration)

Site vitrine en HTML, CSS et JavaScript pur, sans framework ni outil de build.
Une collection fictive de 6 établissements (3 hôtels, 3 maisons d'hôtes) et 19 chambres.

## Arborescence

```
grand-a-hotel/
├── index.html              Page unique (structure, en-tête, menu, pied de page)
├── README.md
├── assets/
│   ├── favicon.svg         Icône de l'onglet
│   └── logo.svg            Logo affiché dans l'en-tête
├── css/
│   ├── variables.css       Couleurs, polices, espacements
│   ├── base.css            Réinitialisation et typographie
│   ├── layout.css          Conteneur, en-tête, menu, pied de page
│   ├── components.css      Boutons, cartes, filtres, formulaires, lightbox
│   └── pages.css           Styles propres à chaque page (dont la fiche établissement)
└── js/
    ├── data.js             TOUT le contenu : établissements, chambres, avis, destinations
    ├── components.js       Morceaux de HTML réutilisables + lightbox
    ├── router.js           Routeur SPA (#/page et #/etablissement/:id)
    ├── app.js              Démarrage, routes, menu mobile, animations
    └── views/
        ├── home.js         Accueil
        ├── properties.js   Nos adresses (filtres type, destination, tri)
        ├── property.js     Fiche détaillée d'un établissement
        ├── rooms.js        Toutes les chambres (filtres type, destination, voyageurs, budget)
        ├── guesthouse.js   Maisons d'hôtes
        ├── gallery.js      Galerie filtrable + lightbox
        ├── contact.js      Formulaire de réservation avec estimation du prix
        └── notfound.js     Page 404
```

## Pages

| Adresse | Page |
| --- | --- |
| `#/` | Accueil |
| `#/etablissements` | Nos adresses (accepte `?type=hotel`, `?type=maison`, `?ville=Nosy Be`) |
| `#/etablissement/grand-a-oceane` | Fiche détaillée (un identifiant par établissement) |
| `#/chambres` | Toutes les chambres |
| `#/maisons-d-hotes` | Maisons d'hôtes |
| `#/galerie` | Galerie |
| `#/contact` | Réservation (accepte `?etablissement=…&chambre=…`) |

## Installer l'arborescence en une commande

1. Téléchargez `creer_site.py` dans un dossier vide.
2. Lancez : `python creer_site.py` (ou `python3 creer_site.py`).
3. Le dossier `grand-a-hotel/` est créé avec tous les fichiers ci-dessus.

Python 3 suffit, aucune dépendance. Attention : les fichiers déjà présents dans `grand-a-hotel/` sont écrasés.

## Lancer le site

Double-cliquez sur `index.html`, ou lancez un petit serveur local :
`npx serve .` ou `python -m http.server`.
Une connexion internet est nécessaire pour les photos (Unsplash) et les polices (Google Fonts).

## Mettre en ligne

Glissez le dossier sur Netlify Drop, ou poussez-le sur GitHub Pages / Vercel.
Le routeur utilise le `#`, donc aucune configuration serveur n'est nécessaire.

## Ajouter un hôtel ou une maison d'hôtes

Tout se passe dans `js/data.js` : copiez un bloc de `properties`, changez son `id` (unique, sans espace ni accent)
et son contenu. Il apparaît automatiquement dans l'accueil, la liste, les filtres, la galerie, le formulaire
et le pied de page. Les photos sont des identifiants Unsplash : remplacez-les par vos propres images si besoin
(`cover: "…"` attend un identifiant, ou adaptez `GA.img` dans `data.js` pour pointer vers `assets/`).

## Privatiser une maison d'hôtes

Chaque maison d'hôtes peut être louée en entier. Dans `js/data.js`, le bloc `privatisation` d'une maison définit
le prix par nuit (`price`), la capacité (`guests`), le nombre minimum de nuits (`minNights`), le texte et la liste des inclus.
Supprimez ce bloc pour retirer l'option, ou ajoutez-le à n'importe quel établissement pour la proposer.
Le formulaire propose alors « Toute la maison » dans la liste des chambres (lien direct : `#/contact?etablissement=…&chambre=maison`).

## Formulaire

Le formulaire est en mode démo (rien n'est envoyé) : branchez Formspree ou EmailJS dans `js/views/contact.js`.
