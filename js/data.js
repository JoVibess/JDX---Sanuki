/* SANUKI — content data (real menu + reviews) */
window.SANUKI = (function () {
  const E = "CHF";

  const menu = [
    {
      id: "entrees",
      label: "Entrées",
      jp: "前菜",
      title: "Entrées & Tempura",
      meta: "À partager · cuisine traditionnelle",
      items: [
        { name: "Salade d'algues / Hiyashi Wakame", price: "6.90", desc: "Seafood salad — salade d'algues fraîches assaisonnées." },
        { name: "Salade de choux", price: "4.50", desc: "Cabbage salad — chou mariné maison." },
        { name: "Sanuki Kimchi", price: "6.90", desc: "Chou chinois mariné épicé." },
        { name: "Salade de Edamame", price: "7.90", desc: "Graines de haricots de soja cuites, fleur de sel." },
        { name: "Petite salade saumon avocat", price: "9.90", desc: "Salade saumon & avocat." },
        { name: "Tartare saumon avocat", price: "10.90", desc: "Salmon tartare.", jp: "サーモンタルタル" },
        { name: "Anguille grillée (6 pièces)", price: "17.90", desc: "Grilled eel — anguille grillée nappée de sauce." },
        { name: "Takoyaki", price: "12.00", desc: "Boulettes de pâte au blé fourrées au poulpe & légumes, sauce teriyaki." },
        { name: "Rouleaux de printemps légumes (4 pcs)", price: "8.00", desc: "Rouleaux de légumes enveloppés dans une pâte fine, frits." },
        { name: "Rouleaux de printemps poulet (4 pcs)", price: "8.00", desc: "Rouleaux au poulet & légumes frits." },
        { name: "Tempura crevettes (4 pcs)", price: "15.90", desc: "Crevettes panées frites.", jp: "えびの天ぷら" },
        { name: "Crevettes Tempura (6 pcs)", price: "18.90", desc: "Crevettes panées frites.", jp: "えびの天ぷら" },
        { name: "Légumes de saison tempura", price: "10.00", desc: "Légumes de saison enrobés de pâte, frits.", jp: "旬な野菜の天ぷら" },
        { name: "Assortiment de Tempura", price: "16.00", desc: "Légumes de saison tempura + 2 pièces de crevettes tempura.", jp: "天ぷら盛り合わせ" },
        { name: "Agedashi tofu", price: "9.90", desc: "Tofu frit, bouillon dashi." },
        { name: "Gyoza au poulet (6 pcs)", price: "11.90", desc: "Raviolis poêlés — poulet, peau de poulet, chou, oignons.", jp: "鶏肉の焼き餃子" },
        { name: "Gyoza aux légumes (6 pcs)", price: "11.90", desc: "Raviolis poêlés — chou, pois, carotte, radis blanc.", jp: "野菜の焼き餃子" },
        { name: "Poulet frit (4 pcs)", price: "10.90", desc: "Fried chicken.", jp: "唐揚げ" },
        { name: "Soupe Miso", price: "4.50", desc: "Algue, poireau, tofu." },
        { name: "Riz nature", price: "4.50" },
        { name: "Riz vinaigré", price: "4.90" },
      ],
    },
    {
      id: "udon",
      label: "Udon",
      jp: "うどん",
      title: "Udon",
      meta: "Pâtes épaisses · sautées ou en bouillon",
      note: "Tous nos udon — 23.90 CHF",
      items: [
        { name: "Udon sauté aux légumes", price: "23.90", desc: "Sautées aux poivrons rouge & vert + œuf au plat." },
        { name: "Udon sauté au bœuf", price: "23.90", desc: "Bœuf & poivrons + œuf au plat (jaune coulant)." },
        { name: "Udon sauté au bœuf pimenté", price: "23.90", desc: "Bœuf pimenté & poivrons + œuf au plat.", spicy: true },
        { name: "Udon bouillon de légumes", price: "23.90", desc: "Carottes, champignons noirs, ciboulette, pak choï, gyoza frit aux légumes." },
        { name: "Udon bouillon de poulet", price: "23.90", desc: "Poitrine de poulet + œuf mollet, safran, ciboulette, champignons noirs." },
        { name: "Tonkotsu udon", price: "23.90", desc: "Bouillon de porc, poitrine de porc cuisson lente, œuf mollet, bambou, ciboulette, algue.", jp: "豚骨うどん" },
        { name: "Miso udon", price: "23.90", desc: "Bouillon de porc + miso, germe de soja, œuf mollet, porc chashu, champignons noirs.", jp: "味噌うどん" },
        { name: "Tantanmen udon", price: "23.90", desc: "Bouillon de porc, porc haché sauté au piment, œuf mollet, ciboulette.", jp: "担担うどん", spicy: true },
        { name: "Udon porc & oignon", price: "23.90", desc: "Bouillon oignon & porc, oignons, porc, ciboulette.", jp: "肉うどん" },
      ],
    },
    {
      id: "ramen",
      label: "Ramen",
      jp: "ラーメン",
      title: "Ramen",
      meta: "Bouillons mijotés · nouilles maison",
      note: "Tous nos ramen — 21.90 CHF",
      items: [
        { name: "Ramen bouillon de légumes", price: "21.90", desc: "Carottes, champignons noirs, ciboulette, pak choï, gyoza frits aux légumes." },
        { name: "Ramen bouillon de poulet", price: "21.90", desc: "Poitrine de poulet, œuf mollet, bambou, ciboulette, champignons noirs.", jp: "雞白湯ラーメン" },
        { name: "Tonkotsu ramen", price: "21.90", desc: "Bouillon de porc, poitrine de porc cuisson lente, œuf mollet, bambou, algue, gingembre mariné.", jp: "豚骨ラーメン" },
        { name: "Miso ramen", price: "21.90", desc: "Bouillon de porc + miso, germe de soja, porc chashu, œuf mollet, ciboulette.", jp: "味噌ラーメン" },
        { name: "Tantanmen", price: "21.90", desc: "Bouillon de porc, porc haché sauté au piment, œuf mollet, ciboulette.", jp: "担担麺", spicy: true },
        { name: "Ramen porc & oignon", price: "21.90", desc: "Bouillon oignon & porc, oignons, porc." },
        { name: "Ramen épicé", price: "21.90", desc: "Spicy ramen (très piquant) — bouillon de porc, piment rouge, chashu, œuf mollet, ciboulette.", jp: "辛いラーメン", spicy: true },
      ],
    },
    {
      id: "poke",
      label: "Poke Bowl",
      jp: "ポケ丼",
      title: "Poke Bowl",
      meta: "Bol de riz vinaigré, soupe & salade incluses",
      items: [
        { name: "Poke P1", price: "19.90", desc: "Soupe, salade + tartare saumon avocat, edamame, ananas, radis, noix de cajou sur riz vinaigré." },
        { name: "Poke P2", price: "20.90", desc: "Soupe, salade + tartare thon avocat, edamame, ananas, radis, noix de cajou sur riz vinaigré." },
        { name: "Poke P4", price: "19.90", desc: "Soupe, salade + poulet frit, avocat, edamame, ananas, radis, noix de cajou sur riz vinaigré." },
        { name: "Poke P5", price: "19.90", desc: "Soupe, salade + 2 tempura crevettes, avocat, edamame, ananas, radis, noix de cajou sur riz vinaigré." },
        { name: "Poke P6", price: "19.90", desc: "Soupe, salade + 3 raviolis frits, avocat, edamame, ananas, radis, noix de cajou sur riz vinaigré." },
      ],
    },
    {
      id: "menus",
      label: "Menus & Formules",
      jp: "定食",
      title: "Plat du jour & du soir",
      meta: "Assortiments composés par le chef",
      items: [
        { name: "Assortiment de Sanuki — Midi", price: "21.90", desc: "Du lundi au vendredi seulement, sauf jours fériés. Assortiment de nigiri, maki, inside-out + une soupe miso." },
        { name: "Assortiment de Sanuki — Soir", price: "29.90", desc: "Assortiment de nigiri, maki, inside-out + 1 soupe miso." },
        { name: "Assortiment de Sanuki 2 — Soir", price: "29.90", desc: "Assortiment de nigiri, maki, inside-out (plus de végétariens) + 1 soupe miso." },
      ],
    },
    {
      id: "enfants",
      label: "Enfants",
      jp: "お子様",
      title: "Menu enfant",
      meta: "Pour les moins de 10 ans",
      items: [
        { name: "Menu Enfant (−10 ans)", price: "15.00", desc: "2 nigiri saumon + riz nature + 3 morceaux de poulet frit + un petit sirop (menthe, fraise, grenadine, pêche, citron)." },
        { name: "Cocktail de fruits 12cl", price: "3.50", desc: "Boisson pour enfant." },
        { name: "Sirop", price: "3.50", desc: "Grenadine, fraise, menthe, citron ou pêche — à préciser." },
        { name: "Tasse de lait 15cl", price: "3.50" },
      ],
    },
  ];

  const specialites = [
    { cat: "Ramen", name: "Tonkotsu Ramen", jp: "豚骨", price: "21.90", img: "assets/tonkotsu-ramen.webp" },
    { cat: "Entrée", name: "Assortiment Tempura", jp: "天ぷら", price: "16.00", img: "assets/tempura-crevettes.webp" },
    { cat: "Ramen", name: "Tantanmen", jp: "担担麺", price: "21.90", img: "assets/tantanmen.webp" },
    { cat: "Grill", name: "Poulet Teriyaki", jp: "照り焼き", price: "10.90", img: "assets/poulet-teriyaki.webp" },
  ];

  const reviews = [
    {
      name: "Sommaruga Samuel",
      initial: "S",
      ago: "il y a 22 jours",
      stars: 5,
      text: "Simply the best sushi in town! Sophie and Dany are the waiters and are very efficient and nice with the customers! I love this place!",
    },
    {
      name: "Emma P.",
      initial: "E",
      ago: "il y a 1 mois",
      stars: 5,
      text: "Super expérience dans ce restaurant, j'ai mangé un tonkotsu ramen et c'était délicieux. Le personnel est très gentil. Le cadre et l'ambiance sont super agréables, très calme, très chaleureux. Je recommande 😁",
    },
    {
      name: "吴睿",
      initial: "吴",
      ago: "il y a 1 mois",
      stars: 5,
      text: "Le ramen au bouillon de poulet était incroyablement parfumé ; les nouilles faites maison et le bouillon fraîchement préparé. Une excellente adresse — c'était complet à midi, réservation conseillée. J'y reviendrai !",
    },
    {
      name: "Lucky Atm",
      initial: "L",
      ago: "il y a 1 mois",
      stars: 4,
      text: "Très bon endroit. Les plats sont bons quoiqu'un peu chers. Une belle découverte de la cuisine japonaise au cœur de Genève.",
    },
  ];

  const ratings = [
    { label: "Service", value: 4.9 },
    { label: "Ambiance", value: 4.8 },
    { label: "Qualité / Prix", value: 4.5 },
    { label: "Cartes", value: 4.7 },
  ];

  // Actualité — contenu placeholder réaliste, facilement remplaçable
  const news = [
    {
      tag: "Nouveauté",
      date: "Juin 2026",
      img: "assets/tantanmen.webp",
      title: "Le Tantanmen rejoint la carte",
      body: "Notre bouillon de porc relevé au porc haché et piment, œuf mollet et ciboulette fraîche. Une nouveauté à découvrir dès maintenant en salle. [Texte à remplacer]",
    },
    {
      tag: "Événement",
      date: "Tous les vendredis",
      img: "assets/ambiance-table.webp",
      title: "Soirées Izakaya · 19h–23h",
      body: "Ambiance conviviale, petites assiettes à partager et boissons japonaises. Réservation conseillée pour les groupes. [Texte placeholder]",
    },
    {
      tag: "Offre",
      date: "Lun–Ven · midi",
      img: "assets/boisson.webp",
      title: "Le plat du jour à 21.90",
      body: "Assortiment de nigiri, maki et inside-out accompagné d'une soupe miso, du lundi au vendredi sauf jours fériés. [Lorem ipsum à remplacer]",
    },
  ];

  const hours = [
    { day: "Lundi – Vendredi", time: "11h30 – 14h30 · 18h00 – 22h30" },
    { day: "Samedi", time: "18h00 – 23h00" },
    { day: "Dimanche", time: "Fermé", closed: true },
  ];

  const info = {
    address1: "Rue du Conseil-Général 3",
    address2: "1205 Genève, Suisse",
    phoneDisplay: "+41 22 320 08 18",
    phoneRaw: "0041223200818",
    email: "contact@sanuki-geneve.ch",
  };

  return { menu, specialites, reviews, ratings, news, hours, info, E };
})();
