/* Données du site : chambres, galerie, témoignages.
   Modifiez ce fichier pour changer le contenu sans toucher aux vues. */
window.GA = window.GA || {};

GA.img = function (id, w) {
  return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 1200) + "&q=75";
};

GA.data = {
  rooms: [
    {
      id: "chambre-jardin", type: "hotel", name: "Chambre Jardin",
      description: "Une chambre lumineuse ouverte sur le jardin tropical, idéale pour un séjour au calme.",
      size: 24, guests: 2, bed: "Lit queen size", price: 85, image: "1590490360182-c33d57733427"
    },
    {
      id: "suite-prestige", type: "hotel", name: "Suite Prestige",
      description: "Salon privé, baignoire îlot et terrasse avec vue : notre adresse la plus raffinée.",
      size: 48, guests: 3, bed: "Lit king size", price: 160, image: "1582719478250-c89cae4dc85b"
    },
    {
      id: "chambre-deluxe", type: "hotel", name: "Chambre Deluxe",
      description: "Matières naturelles, literie haut de gamme et coin bureau pour les voyageurs d'affaires.",
      size: 30, guests: 2, bed: "Lit king size", price: 110, image: "1611892440504-42a792e24d32"
    },
    {
      id: "chambre-famille", type: "hotel", name: "Chambre Famille",
      description: "Deux espaces communicants pour partager le séjour tout en gardant chacun son intimité.",
      size: 40, guests: 4, bed: "1 lit double + 2 simples", price: 135, image: "1631049307264-da0ec9d70304"
    },
    {
      id: "chambre-bougainvillier", type: "maison", name: "Chambre Bougainvillier",
      description: "Dans la maison d'hôtes, une chambre au charme d'antan avec parquet et meubles chinés.",
      size: 20, guests: 2, bed: "Lit double", price: 65, image: "1505693416388-ac5ce068fe85"
    },
    {
      id: "chambre-vanille", type: "maison", name: "Chambre Vanille",
      description: "Douce et chaleureuse, elle donne sur le potager. Petit-déjeuner maison inclus.",
      size: 18, guests: 2, bed: "Lit double", price: 60, image: "1522771739844-6a9f6d5f14af"
    }
  ],

  gallery: [
    { id: "1566073771259-6a8506099945", caption: "La piscine au coucher du soleil" },
    { id: "1618773928121-c32242e63f39", caption: "Suite Prestige" },
    { id: "1414235077428-338989a2e8c0", caption: "Le restaurant" },
    { id: "1600585154340-be6161a56a0c", caption: "La maison d'hôtes" },
    { id: "1544161515-4ab6ce6db874", caption: "Soins et massages" },
    { id: "1504754524776-8f4f37790ca0", caption: "Petit-déjeuner maison" },
    { id: "1520250497591-112f2f40a3f4", caption: "Le jardin et la piscine" },
    { id: "1571896349842-33c89424de2d", caption: "L'entrée de l'hôtel" },
    { id: "1585320806297-9794b3e4eeae", caption: "Le jardin" }
  ],

  testimonials: [
    { text: "Un accueil d'une rare gentillesse et une chambre magnifique. On reviendra, c'est certain.", author: "Claire et Thomas, Lyon" },
    { text: "La maison d'hôtes est un vrai cocon. Les petits-déjeuners sont un régal.", author: "Mialy R., Antananarivo" },
    { text: "Idéal pour un séjour d'affaires : calme, connexion parfaite et service impeccable.", author: "David K., Nairobi" }
  ]
};
