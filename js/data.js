/* Données du site : établissements, chambres, avis.
   Pour ajouter un hôtel ou une maison d'hôtes, copiez un bloc de "properties" et adaptez-le.
   Les vues lisent uniquement ce fichier : aucun autre changement n'est nécessaire. */
window.GA = window.GA || {};

/* Prix en ariary (Ar), saisis sans espaces : 425000 s'affiche « 425 000 Ar ». */
GA.money = (n) => Math.round(n).toLocaleString("fr-FR").replace(/[\u202f\u00a0\s]/g, "\u00a0") + "\u00a0Ar";

GA.img = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

GA.amenityIcons = {
  "Wi-Fi gratuit": "📶", "Piscine": "🏊", "Piscine à débordement": "🏊", "Spa": "💆", "Restaurant": "🍽️",
  "Bar": "🍸", "Parking gratuit": "🅿️", "Navette aéroport": "🚐", "Climatisation": "❄️", "Salle de sport": "🏋️",
  "Jardin": "🌿", "Plage privée": "🏖️", "Room service": "🛎️", "Salle de réunion": "💼", "Cheminée": "🔥",
  "Petit-déjeuner inclus": "🥐", "Table d'hôtes": "🍲", "Kayaks": "🛶", "Plongée": "🤿", "Randonnées guidées": "🥾",
  "Coffre-fort": "🔒", "Animaux acceptés": "🐾", "Terrasse": "☀️", "Bibliothèque": "📚", "Vélos": "🚲",
  "Espace enfants": "🧸", "Blanchisserie": "👕", "Réception 24h/24": "🕛"
};

GA.data = {
  destinations: [
    { name: "Antananarivo", image: "1551882547-ff40c63fe5fa", text: "La capitale et ses collines" },
    { name: "Nosy Be", image: "1519046904884-53103b34b206", text: "Plages et lagons turquoise" },
    { name: "Antsirabe", image: "1464822759023-fed622ff2c3b", text: "Lacs et hauts plateaux" },
    { name: "Sainte-Marie", image: "1507525428034-b723cf961d3e", text: "L'île aux baleines" },
    { name: "Andasibe", image: "1449844908441-8829872d2607", text: "Forêt tropicale et lémuriens" }
  ],

  properties: [
    {
      id: "grand-a-hotel-spa",
      type: "hotel",
      name: "Grand A Hôtel & Spa",
      tagline: "Notre adresse historique, un jardin tropical au cœur de la ville",
      city: "Antananarivo", region: "Analamanga",
      address: "12 chemin des Jacarandas, Ivandry, Antananarivo",
      stars: 5, rating: 4.9, reviewsCount: 312,
      cover: "1566073771259-6a8506099945",
      gallery: ["1566073771259-6a8506099945", "1551882547-ff40c63fe5fa", "1414235077428-338989a2e8c0", "1544161515-4ab6ce6db874", "1520250497591-112f2f40a3f4", "1571896349842-33c89424de2d"],
      description: [
        "Ouvert en 2012, le Grand A Hôtel & Spa est l'adresse fondatrice de la collection. Ses douze chambres s'organisent autour d'un jardin de deux hectares planté de jacarandas, de frangipaniers et d'un potager qui fournit le restaurant.",
        "Le spa propose massages aux huiles essentielles locales, hammam et soins du visage. Le soir, la terrasse du restaurant L'Orangerie sert une cuisine de saison qui marie produits malgaches et techniques françaises.",
        "À dix minutes du centre et vingt-cinq de l'aéroport, c'est le point de départ idéal pour découvrir la capitale ou faire étape avant un circuit."
      ],
      highlights: ["Jardin de 2 ha avec piscine chauffée", "Spa de 400 m² avec hammam", "Restaurant L'Orangerie, cuisine de saison", "Navette aéroport offerte"],
      amenities: ["Wi-Fi gratuit", "Piscine", "Spa", "Restaurant", "Bar", "Parking gratuit", "Navette aéroport", "Climatisation", "Salle de sport", "Jardin", "Room service", "Salle de réunion", "Réception 24h/24", "Blanchisserie"],
      rooms: [
        { id: "chambre-jardin", name: "Chambre Jardin", size: 24, guests: 2, bed: "Lit queen size", view: "Jardin", price: 425000, image: "1590490360182-c33d57733427",
          description: "Une chambre lumineuse ouverte sur le jardin tropical, idéale pour un séjour au calme.",
          features: ["Terrasse privée", "Douche à l'italienne", "Machine à café", "Climatisation"] },
        { id: "chambre-deluxe", name: "Chambre Deluxe", size: 30, guests: 2, bed: "Lit king size", view: "Piscine", price: 550000, image: "1611892440504-42a792e24d32",
          description: "Matières naturelles, literie haut de gamme et coin bureau pour les voyageurs d'affaires.",
          features: ["Bureau", "Baignoire et douche", "Minibar", "Peignoirs et chaussons"] },
        { id: "chambre-famille", name: "Chambre Famille", size: 40, guests: 4, bed: "1 lit double + 2 simples", view: "Jardin", price: 675000, image: "1631049307264-da0ec9d70304",
          description: "Deux espaces communicants pour partager le séjour tout en gardant chacun son intimité.",
          features: ["2 espaces communicants", "Lit bébé sur demande", "Console de jeux", "Réfrigérateur"] },
        { id: "suite-prestige", name: "Suite Prestige", size: 48, guests: 3, bed: "Lit king size", view: "Jardin et piscine", price: 800000, image: "1582719478250-c89cae4dc85b",
          description: "Salon privé, baignoire îlot et terrasse avec vue : notre suite la plus raffinée.",
          features: ["Salon séparé", "Baignoire îlot", "Accès spa illimité", "Champagne à l'arrivée"] }
      ],
      policies: { checkin: "À partir de 14 h", checkout: "Jusqu'à 12 h", cancellation: "Annulation gratuite jusqu'à 72 h avant l'arrivée", children: "Bienvenus, lit bébé gratuit", pets: "Non acceptés", payment: "Carte bancaire, espèces, Mobile Money" },
      nearby: [
        { name: "Lac Anosy", distance: "4 km" }, { name: "Palais de la Reine (Rova)", distance: "7 km" },
        { name: "Marché d'Analakely", distance: "5 km" }, { name: "Aéroport d'Ivato", distance: "13 km" }
      ],
      reviews: [
        { author: "Claire et Thomas", origin: "Lyon", rating: 5, date: "Octobre 2026", text: "Un accueil d'une rare gentillesse et une chambre magnifique. Le spa vaut à lui seul le détour." },
        { author: "David K.", origin: "Nairobi", rating: 5, date: "Septembre 2026", text: "Idéal pour un séjour d'affaires : calme, connexion parfaite et service impeccable." },
        { author: "Hanta R.", origin: "Toamasina", rating: 4, date: "Août 2026", text: "Le jardin est superbe et le restaurant excellent. Seul bémol : on aurait aimé rester plus longtemps !" }
      ]
    },

    {
      id: "maison-des-jacarandas",
      type: "maison",
      name: "Maison des Jacarandas",
      tagline: "La maison d'hôtes de l'hôtel, intime et pleine de charme",
      city: "Antananarivo", region: "Analamanga",
      address: "14 chemin des Jacarandas, Ivandry, Antananarivo",
      stars: 0, rating: 4.8, reviewsCount: 148,
      cover: "1600585154340-be6161a56a0c",
      gallery: ["1600585154340-be6161a56a0c", "1504754524776-8f4f37790ca0", "1585320806297-9794b3e4eeae", "1615874959474-d609969a20ed", "1505693416388-ac5ce068fe85"],
      description: [
        "À deux pas de l'hôtel, cette demeure des années 1930 a été restaurée avec ses parquets d'origine et ses meubles chinés. Seulement trois chambres, pour une ambiance de maison de famille.",
        "Les hôtes partagent le salon, la bibliothèque et la grande table du dîner, préparé chaque soir avec les légumes du potager. Vous profitez aussi de la piscine et du spa du Grand A Hôtel voisin."
      ],
      highlights: ["Seulement 3 chambres", "Dîner d'hôtes avec les produits du potager", "Accès à la piscine et au spa de l'hôtel", "Ateliers cuisine le samedi"],
      amenities: ["Wi-Fi gratuit", "Petit-déjeuner inclus", "Table d'hôtes", "Jardin", "Parking gratuit", "Bibliothèque", "Piscine", "Spa", "Terrasse"],
      rooms: [
        { id: "chambre-bougainvillier", name: "Chambre Bougainvillier", size: 20, guests: 2, bed: "Lit double", view: "Cour fleurie", price: 325000, image: "1505693416388-ac5ce068fe85",
          description: "Une chambre au charme d'antan avec parquet, meubles chinés et salle d'eau en zellige.",
          features: ["Petit-déjeuner inclus", "Salle d'eau privée", "Ventilateur de plafond", "Bureau ancien"] },
        { id: "chambre-vanille", name: "Chambre Vanille", size: 18, guests: 2, bed: "Lit double", view: "Potager", price: 300000, image: "1522771739844-6a9f6d5f14af",
          description: "Douce et chaleureuse, elle donne sur le potager et reçoit le soleil du matin.",
          features: ["Petit-déjeuner inclus", "Salle d'eau privée", "Moustiquaire", "Thé et infusions"] },
        { id: "chambre-frangipanier", name: "Chambre Frangipanier", size: 26, guests: 3, bed: "Lit double + 1 simple", view: "Jardin", price: 375000, image: "1615874959474-d609969a20ed",
          description: "La plus grande chambre de la maison, avec un coin lecture et un balcon sur le jardin.",
          features: ["Petit-déjeuner inclus", "Balcon", "Coin lecture", "Baignoire"] }
      ],
      privatisation: { price: 950000, guests: 7, minNights: 2,
        text: "Les 3 chambres, le salon, la bibliothèque et le jardin rien que pour vous. Idéal pour une famille, une bande d'amis ou une petite fête.",
        includes: ["Les 3 chambres (7 personnes)", "Petit-déjeuner inclus pour tous", "Dîner d'hôtes privé sur demande", "Accès à la piscine et au spa de l'hôtel"] },
      policies: { checkin: "De 15 h à 20 h", checkout: "Jusqu'à 11 h", cancellation: "Annulation gratuite jusqu'à 7 jours avant l'arrivée", children: "Dès 6 ans", pets: "Non acceptés", payment: "Espèces, Mobile Money, carte à l'hôtel voisin" },
      nearby: [
        { name: "Grand A Hôtel & Spa", distance: "50 m" }, { name: "Lac Anosy", distance: "4 km" },
        { name: "Galerie d'art d'Ivandry", distance: "1 km" }, { name: "Aéroport d'Ivato", distance: "13 km" }
      ],
      reviews: [
        { author: "Mialy R.", origin: "Antananarivo", rating: 5, date: "Novembre 2026", text: "Un vrai cocon. Les petits-déjeuners sont un régal et le dîner d'hôtes, un moment inoubliable." },
        { author: "Pauline G.", origin: "Bruxelles", rating: 5, date: "Juillet 2026", text: "On se sent comme chez des amis. La chambre Frangipanier est un bijou." }
      ]
    },

    {
      id: "grand-a-oceane",
      type: "hotel",
      name: "Grand A Océane",
      tagline: "Pieds dans le sable, face au lagon de Nosy Be",
      city: "Nosy Be", region: "Diana",
      address: "Plage d'Andilana, Nosy Be",
      stars: 5, rating: 4.9, reviewsCount: 427,
      cover: "1540541338287-41700207dee6",
      gallery: ["1540541338287-41700207dee6", "1584132967334-10e028bd69f7", "1507525428034-b723cf961d3e", "1561501900-3701fa6a0864", "1602002418082-a4443e081dd1", "1519046904884-53103b34b206"],
      description: [
        "Posé sur la plus belle plage d'Andilana, le Grand A Océane réunit vingt chambres, bungalows et villas tournés vers l'océan Indien. Chaque soir, le soleil se couche juste en face de la piscine à débordement.",
        "Le centre nautique organise plongées, sorties en pirogue vers Nosy Tanikely et observation des baleines de juillet à septembre. Le restaurant Le Lagon cuisine la pêche du jour et les épices de l'île aux parfums.",
        "Un séjour pensé pour décrocher : pas de télévision dans les bungalows, mais des hamacs, des kayaks et une plage privée de 300 mètres."
      ],
      highlights: ["Plage privée de 300 m", "Piscine à débordement face au couchant", "Centre de plongée PADI", "Excursions vers Nosy Tanikely et Nosy Iranja"],
      amenities: ["Wi-Fi gratuit", "Piscine à débordement", "Plage privée", "Restaurant", "Bar", "Spa", "Plongée", "Kayaks", "Navette aéroport", "Climatisation", "Room service", "Espace enfants", "Réception 24h/24"],
      rooms: [
        { id: "chambre-vue-mer", name: "Chambre Vue Mer", size: 28, guests: 2, bed: "Lit king size", view: "Océan", price: 700000, image: "1501117716987-c8c394bb29df",
          description: "De grandes baies vitrées sur l'océan et un balcon pour les couchers de soleil.",
          features: ["Balcon vue mer", "Douche pluie", "Minibar", "Climatisation"] },
        { id: "bungalow-plage", name: "Bungalow Plage", size: 35, guests: 3, bed: "Lit king size + canapé-lit", view: "Plage", price: 950000, image: "1499793983690-e29da59ef1c2",
          description: "Un bungalow en bois et toit de raphia, à quelques pas du sable, avec hamac et douche extérieure.",
          features: ["Accès direct plage", "Douche extérieure", "Hamac", "Terrasse privée"] },
        { id: "suite-lagon", name: "Suite Lagon", size: 55, guests: 2, bed: "Lit king size", view: "Lagon panoramique", price: 1300000, image: "1602002418082-a4443e081dd1",
          description: "Une suite circulaire vitrée sur trois côtés, avec bain à remous et vue à 180° sur le lagon.",
          features: ["Vue à 180°", "Bain à remous", "Majordome", "Petit-déjeuner en suite"] },
        { id: "villa-piscine", name: "Villa Piscine", size: 120, guests: 6, bed: "3 chambres king size", view: "Océan", price: 2400000, image: "1613490493576-7fde63acd811",
          description: "Trois chambres, une piscine privée et une cuisine équipée : la liberté d'une maison avec les services d'un hôtel.",
          features: ["Piscine privée", "Cuisine équipée", "3 salles de bain", "Chef sur demande"] }
      ],
      policies: { checkin: "À partir de 14 h", checkout: "Jusqu'à 11 h", cancellation: "Annulation gratuite jusqu'à 14 jours avant l'arrivée", children: "Bienvenus, club enfants de 4 à 12 ans", pets: "Non acceptés", payment: "Carte bancaire, virement, espèces" },
      nearby: [
        { name: "Mont Passot", distance: "12 km" }, { name: "Réserve de Lokobe", distance: "28 km" },
        { name: "Hell-Ville", distance: "25 km" }, { name: "Aéroport de Fascene", distance: "30 km" }
      ],
      reviews: [
        { author: "Sophie et Marc", origin: "Paris", rating: 5, date: "Septembre 2026", text: "Nous avons vu des baleines depuis notre bungalow ! Un séjour de rêve, personnel aux petits soins." },
        { author: "Andry T.", origin: "Antananarivo", rating: 5, date: "Août 2026", text: "La Suite Lagon est spectaculaire. Le poisson grillé du restaurant, un délice." },
        { author: "Julia M.", origin: "Munich", rating: 4, date: "Juin 2026", text: "Plage magnifique et plongées superbes. La route depuis l'aéroport est un peu longue." }
      ]
    },

    {
      id: "lodge-des-hautes-terres",
      type: "hotel",
      name: "Lodge des Hautes Terres",
      tagline: "Un lodge de montagne entre lacs volcaniques et rizières",
      city: "Antsirabe", region: "Vakinankaratra",
      address: "Route du lac Tritriva, Antsirabe",
      stars: 4, rating: 4.7, reviewsCount: 196,
      cover: "1445019980597-93fa8acb246c",
      gallery: ["1445019980597-93fa8acb246c", "1596394516093-501ba68a0ba6", "1464822759023-fed622ff2c3b", "1506905925346-21bda4d32df4", "1578683010236-d716f9a3f461"],
      description: [
        "À 1 500 mètres d'altitude, le lodge domine les rizières en terrasses et les lacs volcaniques d'Antsirabe. Pierre, bois et grandes baies vitrées : chaque chambre a sa cheminée et sa vue sur les montagnes.",
        "Nos guides vous emmènent au lac Tritriva, aux sources thermales ou à la rencontre des artisans de la ville. Au retour, le restaurant sert une cuisine de terroir, foie gras local et vins des hauts plateaux."
      ],
      highlights: ["Vue panoramique sur les volcans", "Cheminée dans chaque chambre", "Randonnées et VTT guidés", "Bain nordique au coucher du soleil"],
      amenities: ["Wi-Fi gratuit", "Restaurant", "Bar", "Cheminée", "Randonnées guidées", "Vélos", "Parking gratuit", "Terrasse", "Spa", "Bibliothèque"],
      rooms: [
        { id: "chambre-panorama", name: "Chambre Panorama", size: 26, guests: 2, bed: "Lit queen size", view: "Montagnes", price: 475000, image: "1596394516093-501ba68a0ba6",
          description: "Une chambre en bois clair avec terrasse suspendue au-dessus de la vallée.",
          features: ["Terrasse panoramique", "Cheminée", "Couette en duvet", "Thé et café"] },
        { id: "chalet-famille", name: "Chalet Famille", size: 45, guests: 4, bed: "1 lit double + 2 simples", view: "Rizières", price: 700000, image: "1595576508898-0ad5c879a061",
          description: "Un chalet indépendant avec deux chambres, idéal pour les familles et les amis.",
          features: ["Chalet indépendant", "Cheminée", "Coin salon", "Jeux de société"] },
        { id: "suite-volcan", name: "Suite Volcan", size: 60, guests: 2, bed: "Lit king size", view: "Lac et volcans", price: 925000, image: "1578683010236-d716f9a3f461",
          description: "Une suite contemporaine vitrée, avec baignoire face au lac et salon au coin du feu.",
          features: ["Baignoire panoramique", "Salon avec cheminée", "Bain nordique privé", "Dîner en suite"] }
      ],
      policies: { checkin: "À partir de 14 h", checkout: "Jusqu'à 11 h", cancellation: "Annulation gratuite jusqu'à 72 h avant l'arrivée", children: "Bienvenus", pets: "Acceptés sur demande (75 000 Ar / nuit)", payment: "Carte bancaire, espèces, Mobile Money" },
      nearby: [
        { name: "Lac Tritriva", distance: "18 km" }, { name: "Lac Andraikiba", distance: "7 km" },
        { name: "Thermes d'Antsirabe", distance: "6 km" }, { name: "Centre-ville d'Antsirabe", distance: "5 km" }
      ],
      reviews: [
        { author: "Laurent B.", origin: "Genève", rating: 5, date: "Octobre 2026", text: "Le feu de cheminée après la randonnée au lac Tritriva : parfait. Vue incroyable au réveil." },
        { author: "Fanja A.", origin: "Fianarantsoa", rating: 4, date: "Mai 2026", text: "Très bel endroit, cuisine savoureuse. Prévoyez un pull, les nuits sont fraîches !" }
      ]
    },

    {
      id: "villa-ravinala",
      type: "maison",
      name: "Villa Ravinala",
      tagline: "Une maison d'hôtes créole sur l'île aux baleines",
      city: "Sainte-Marie", region: "Analanjirofo",
      address: "Baie d'Ambodifotatra, île Sainte-Marie",
      stars: 0, rating: 4.9, reviewsCount: 89,
      cover: "1563911302283-d2bc129e7570",
      gallery: ["1563911302283-d2bc129e7570", "1507525428034-b723cf961d3e", "1559599238-308793637427", "1512918728675-ed5a9ecdebfd", "1519046904884-53103b34b206"],
      description: [
        "Tenue par Hery et Anne depuis dix ans, la Villa Ravinala ne compte que trois chambres réparties autour d'une piscine et d'un jardin de ravinalas, l'arbre du voyageur.",
        "Le matin, petit-déjeuner de fruits tropicaux sur la varangue. L'après-midi, la plage est à deux minutes à pied. De juillet à septembre, les baleines à bosse croisent juste devant la baie."
      ],
      highlights: ["3 chambres seulement", "Plage à 2 minutes à pied", "Observation des baleines (juillet-septembre)", "Cuisine créole maison"],
      amenities: ["Wi-Fi gratuit", "Petit-déjeuner inclus", "Piscine", "Table d'hôtes", "Jardin", "Kayaks", "Vélos", "Terrasse"],
      rooms: [
        { id: "case-ravinala", name: "Case Ravinala", size: 22, guests: 2, bed: "Lit queen size", view: "Piscine", price: 350000, image: "1559599238-308793637427",
          description: "Une case élégante en bois tropical, avec varangue privée et vue sur la piscine.",
          features: ["Petit-déjeuner inclus", "Varangue privée", "Moustiquaire", "Ventilateur"] },
        { id: "chambre-lagon", name: "Chambre Lagon", size: 25, guests: 2, bed: "Lit king size", view: "Mer", price: 425000, image: "1512918728675-ed5a9ecdebfd",
          description: "À l'étage, une chambre claire qui offre une vue dégagée sur la baie.",
          features: ["Petit-déjeuner inclus", "Vue mer", "Climatisation", "Salle de bain en pierre"] },
        { id: "suite-varangue", name: "Suite Varangue", size: 38, guests: 4, bed: "1 lit king size + 2 simples", view: "Jardin", price: 550000, image: "1586023492125-27b2c045efd7",
          description: "Deux chambres et une grande varangue pour les familles en quête de calme.",
          features: ["Petit-déjeuner inclus", "2 chambres", "Grande varangue", "Kitchenette"] }
      ],
      privatisation: { price: 1250000, guests: 8, minNights: 3,
        text: "Toute la villa, sa piscine et son jardin de ravinalas pour votre groupe, avec Hery et Anne aux petits soins.",
        includes: ["Les 3 chambres et la suite (8 personnes)", "Petit-déjeuner inclus pour tous", "Piscine et jardin privatisés", "Sortie baleines privée sur demande (juillet-septembre)"] },
      policies: { checkin: "À partir de 13 h", checkout: "Jusqu'à 11 h", cancellation: "Annulation gratuite jusqu'à 10 jours avant l'arrivée", children: "Bienvenus", pets: "Non acceptés", payment: "Espèces, Mobile Money, virement" },
      nearby: [
        { name: "Île aux Nattes", distance: "9 km" }, { name: "Cimetière des pirates", distance: "3 km" },
        { name: "Ambodifotatra", distance: "1 km" }, { name: "Aéroport de Sainte-Marie", distance: "11 km" }
      ],
      reviews: [
        { author: "Émilie D.", origin: "La Réunion", rating: 5, date: "Août 2026", text: "Hery et Anne sont adorables. Nous avons vu une baleine et son petit depuis la plage !" },
        { author: "Tom H.", origin: "Londres", rating: 5, date: "Juillet 2026", text: "Petit paradis caché. Le carry de poisson d'Anne est le meilleur de l'île." }
      ]
    },

    {
      id: "refuge-andasibe",
      type: "maison",
      name: "Le Refuge d'Andasibe",
      tagline: "Une maison d'hôtes en lisière de forêt, au chant des indris",
      city: "Andasibe", region: "Alaotra-Mangoro",
      address: "Route du parc national, Andasibe",
      stars: 0, rating: 4.8, reviewsCount: 117,
      cover: "1587061949409-02df41d5e562",
      gallery: ["1587061949409-02df41d5e562", "1449844908441-8829872d2607", "1559508551-44bff1de756b", "1590073242678-70ee3fc28e8e", "1576354302919-96748cb8299e"],
      description: [
        "En lisière du parc national d'Andasibe-Mantadia, cette maison de bois accueille les amoureux de nature. Au réveil, c'est le chant des indris, le plus grand des lémuriens, qui résonne dans la vallée.",
        "Nos guides naturalistes organisent des visites de jour et de nuit pour observer caméléons, grenouilles et orchidées. Le soir, on se retrouve autour du poêle pour un dîner d'hôtes et le récit de la journée."
      ],
      highlights: ["À 500 m du parc national", "Guides naturalistes certifiés", "Visites nocturnes", "Dîner d'hôtes au coin du feu"],
      amenities: ["Wi-Fi gratuit", "Petit-déjeuner inclus", "Table d'hôtes", "Randonnées guidées", "Cheminée", "Parking gratuit", "Jardin", "Bibliothèque"],
      rooms: [
        { id: "chambre-canopee", name: "Chambre Canopée", size: 20, guests: 2, bed: "Lit double", view: "Forêt", price: 275000, image: "1576354302919-96748cb8299e",
          description: "Une chambre à l'étage, dans les arbres, avec grande fenêtre sur la forêt.",
          features: ["Petit-déjeuner inclus", "Vue forêt", "Couette en duvet", "Salle d'eau privée"] },
        { id: "cabane-indri", name: "Cabane Indri", size: 28, guests: 3, bed: "Lit double + 1 simple", view: "Vallée", price: 350000, image: "1590073242678-70ee3fc28e8e",
          description: "Une cabane indépendante dans le jardin, avec terrasse pour écouter la forêt.",
          features: ["Petit-déjeuner inclus", "Cabane indépendante", "Terrasse", "Poêle à bois"] }
      ],
      privatisation: { price: 600000, guests: 5, minNights: 2,
        text: "La maison et sa cabane rien que pour vous, au bord de la forêt. Parfait pour une famille ou un petit groupe de naturalistes.",
        includes: ["La chambre et la cabane (5 personnes)", "Petit-déjeuner inclus pour tous", "Guide naturaliste dédié sur demande", "Dîner au coin du feu"] },
      policies: { checkin: "À partir de 14 h", checkout: "Jusqu'à 10 h", cancellation: "Annulation gratuite jusqu'à 7 jours avant l'arrivée", children: "Bienvenus", pets: "Non acceptés (proximité du parc)", payment: "Espèces, Mobile Money" },
      nearby: [
        { name: "Parc national d'Andasibe", distance: "500 m" }, { name: "Réserve de Mitsinjo", distance: "2 km" },
        { name: "Parc de Mantadia", distance: "15 km" }, { name: "Antananarivo", distance: "140 km" }
      ],
      reviews: [
        { author: "Nathalie P.", origin: "Montréal", rating: 5, date: "Octobre 2026", text: "Réveillés par les indris, quelle émotion ! Guide passionné et cuisine familiale délicieuse." },
        { author: "Rado M.", origin: "Antananarivo", rating: 4, date: "Juin 2026", text: "Simple, authentique et chaleureux. La visite de nuit est à ne pas manquer." }
      ]
    }
  ]
};

/* Fonctions utilitaires sur les données */
GA.q = {
  property: (id) => GA.data.properties.find((p) => p.id === id),
  priceFrom: (p) => Math.min(...p.rooms.map((r) => r.price)),
  allRooms: () => GA.data.properties.flatMap((p) => p.rooms.map((r) => Object.assign({}, r, { property: p }))),
  typeLabel: (type) => (type === "maison" ? "Maison d'hôtes" : "Hôtel"),
  cities: () => [...new Set(GA.data.properties.map((p) => p.city))]
};
