/* ============================================================
   CONFIG — LE FOURNIL DU PRINTEMPS
   👉 SEUL FICHIER À ÉDITER : coordonnées, prix, photos.
   Une valeur vide ("") s'affiche « à renseigner » sur le site.
   ============================================================ */
const I = f => "media/images/" + f + ".webp";
const P = f => "media/pizzas/" + f + ".webp";

/* Pizzas — img = visuel détouré (visuels d'illustration) */
const PIZZAS = [
  { n:"Savoyarde", p:"10,50€", d:"Crème fraîche, fromage, pommes de terre, lardons, oignons, reblochon", cat:"Nos spécialités", img:P("poulet-pdt") },
  { n:"Tartiflette", p:"10,50€", d:"Crème fraîche, reblochon, pommes de terre, lardons, oignons", cat:"Nos spécialités", img:P("savoyarde") },
  { n:"Raclette", p:"10,50€", d:"Crème fraîche, fromage à raclette, pommes de terre, lardons", cat:"Nos spécialités" },
  { n:"Fromage", p:"6€", d:"Sauce tomate, fromage", cat:"Pizzas sauce tomate", img:P("fromage") },
  { n:"Anchois", p:"6€", d:"Sauce tomate, fromage, anchois, olives", cat:"Pizzas sauce tomate" },
  { n:"Poivrons", p:"7€", d:"Sauce tomate, fromage, poivrons", cat:"Pizzas sauce tomate" },
  { n:"Napolitaine", p:"8€", d:"Sauce tomate, fromage, anchois, câpres, olives", cat:"Pizzas sauce tomate" },
  { n:"Champignons", p:"8,50€", d:"Sauce tomate, fromage, champignons", cat:"Pizzas sauce tomate" },
  { n:"Margarita", p:"8,50€", d:"Sauce tomate, mozzarella, basilic", cat:"Pizzas sauce tomate", img:P("margarita") },
  { n:"Fromage de chèvre", p:"8,50€", d:"Sauce tomate, fromage, fromage de chèvre", cat:"Pizzas sauce tomate" },
  { n:"Thon", p:"9€", d:"Sauce tomate, fromage, thon, olives", cat:"Pizzas sauce tomate", img:P("thon") },
  { n:"Jambon", p:"9€", d:"Sauce tomate, fromage, jambon", cat:"Pizzas sauce tomate" },
  { n:"Poulet", p:"9€", d:"Sauce tomate, fromage, poulet", cat:"Pizzas sauce tomate" },
  { n:"Végétarienne", p:"9€", d:"Sauce tomate, fromage, poivrons, champignons, oignons, olives", cat:"Pizzas sauce tomate" },
  { n:"Kebab", p:"9€", d:"Sauce tomate, fromage, viande de kebab, oignons", cat:"Pizzas sauce tomate" },
  { n:"Orientale", p:"9€", d:"Sauce tomate, fromage, merguez", cat:"Pizzas sauce tomate", img:P("orientale") },
  { n:"3 fromages", p:"9,50€", d:"Sauce tomate, mozzarella, chèvre, emmental", cat:"Pizzas sauce tomate", img:P("3fromages") },
  { n:"Jambon champignons", p:"10€", d:"Sauce tomate, fromage, jambon, champignons", cat:"Pizzas sauce tomate" },
  { n:"Arménienne", p:"10€", d:"Sauce tomate, fromage, viande hachée, poivrons", cat:"Pizzas sauce tomate" },
  { n:"Royale", p:"10€", d:"Sauce tomate, fromage, jambon, champignons, olives", cat:"Pizzas sauce tomate" },
  { n:"Mexicaine", p:"10€", d:"Sauce tomate, fromage, viande hachée, poivrons, oignons, piment", cat:"Pizzas sauce tomate", img:P("mexicaine") },
  { n:"Lardons", p:"10,50€", d:"Sauce tomate, fromage, lardons", cat:"Pizzas sauce tomate" },
  { n:"Fromage crémière", p:"7€", d:"Crème fraîche, fromage", cat:"Pizzas crème fraîche" },
  { n:"Poulet curry", p:"9,50€", d:"Crème fraîche, fromage, poulet, curry", cat:"Pizzas crème fraîche", img:P("curry") },
  { n:"4 fromages", p:"10€", d:"Crème fraîche, mozzarella, chèvre, emmental, bleu", cat:"Pizzas crème fraîche", img:P("4fromages") },
  { n:"Royale", s:"crème fraîche", p:"10€", d:"Crème fraîche, fromage, jambon, champignons, olives", cat:"Pizzas crème fraîche" },
  { n:"Chèvre miel", p:"11€", d:"Crème fraîche, fromage, fromage de chèvre, miel", cat:"Pizzas crème fraîche", img:P("chevre-miel") },
  { n:"Saumon / Norvégienne", p:"11€", d:"Crème fraîche, fromage, saumon fumé, citron", cat:"Pizzas crème fraîche", img:P("norvegienne") },
];
const pz = n => PIZZAS.find(x => x.n === n);

window.SITE = {
  /* ---- Coordonnées (à compléter) ---- */
  tel: "", telHref: "",          // ex. "04 00 00 00 00" / "+33400000000"
  email: "",
  adresse: "",                   // ex. "12 rue Exemple, 13000 Ville"
  mapsQuery: "",                 // même adresse, pour la carte
  horaires: "",                  // ex. "Du lundi au samedi, 6h – 20h"
  facebook: "", instagram: "", avis: "",
  formAction: "",                // Formspree/Brevo (vide = ouvre le client mail)

  /* ---- Bannières ---- */
  hero: {
    accueil:     { img: I("facade") },   // vidéo possible : { video:"media/video/hero.mp4", img:... }
    boulangerie: { img: I("viennoiseries") },
    pizzas:      { img: I("vitrine-large") },
    sales:       { img: I("g-fricasses") },
    maison:      { img: I("facade") },
    contact:     { img: I("g-facade-nuit") },
    creations:   { img: I("vitrine-large") },
    accueilStory:{ img: I("facade") },
  },

  /* ---- Carrousel accueil ---- */
  accueilCreations: [
    { src:pz("Mexicaine").img,    cut:1, titre:"Pizza Mexicaine",   desc:"Pizza · 10€" },
    { src:I("g-croissants"),             titre:"Viennoiseries",     desc:"Dès 1€" },
    { src:pz("Saumon / Norvégienne").img, cut:1, titre:"Pizza Norvégienne", desc:"Pizza · 11€" },
    { src:I("g-fricasses"),              titre:"Sandwichs & fricassés", desc:"Sandwich 5€ · Fricassé 3€" },
    { src:pz("Chèvre miel").img,  cut:1, titre:"Pizza Chèvre miel", desc:"Pizza · 11€" },
    { src:I("g-makroud"),                titre:"Makroud & douceurs", desc:"Dès 0,70€" },
    { src:pz("4 fromages").img,   cut:1, titre:"Pizza 4 fromages",  desc:"Pizza · 10€" },
    { src:pz("Poulet curry").img, cut:1, titre:"Pizza Poulet curry", desc:"Pizza · 9,50€" },
  ],

  /* ---- Galerie « La vitrine » ---- */
  vitrine: [
    ...PIZZAS.filter(p=>p.img).map(p=>({ src:p.img, cut:1, titre:"Pizza "+p.n, desc:p.p, cat:"Pizzas" })),
    { src:I("g-croissants"), titre:"Viennoiseries", desc:"Croissants, pains au chocolat…", cat:"Vitrines" },
    { src:I("g-fricasses"), titre:"Fricassés & sandwichs", desc:"Snacks salés", cat:"Vitrines" },
    { src:I("g-sandwichs"), titre:"Sandwichs", desc:"Sur baguette, avec crudités", cat:"Vitrines" },
    { src:I("g-patisseries-orientales"), titre:"Pâtisseries", desc:"Gâteaux & douceurs", cat:"Vitrines" },
    { src:I("g-makroud"), titre:"Makroud", desc:"Grand & petit", cat:"Vitrines" },
    { src:I("g-vitrine-sucree"), titre:"Vitrine sucrée", desc:"", cat:"Vitrines" },
    { src:I("g-comptoir"), titre:"Le comptoir", desc:"", cat:"Boutique" },
    { src:I("facade"), titre:"La façade", desc:"", cat:"Boutique" },
    { src:I("g-facade-nuit"), titre:"Le soir", desc:"", cat:"Boutique" },
    { src:I("g-cafe"), titre:"Café & boissons", desc:"", cat:"Boutique" },
    { src:I("g-frigos"), titre:"Boissons fraîches", desc:"", cat:"Boutique" },
  ],
  vitrinePlaceholders: 0,

  boulangerieGallery: [
    { src:I("g-croissants"), titre:"Viennoiseries", desc:"Croissant · pain au chocolat dès 1€" },
    { src:I("g-comptoir"), titre:"Le comptoir", desc:"" },
    { src:I("g-patisseries-orientales"), titre:"Gâteaux", desc:"Dès 0,70€" },
  ],
  boulangerieGalleryPlaceholders: 0,

  /* ---- Offres ---- */
  promos: [ { t:"3 pizzas au choix (fromage ou anchois)", p:"15€" }, { t:"Part de pizza fromage", p:"1,50€" } ],
  pizzas: PIZZAS,

  sandwichsList: ["Thon","Poulet","Kebab","Suédois","Fromage"], sandwichsPrix: "5€",
  matin: [ { n:"Café", p:"1,50€" } ],
  snacks:  [{n:"Mini-pizza",p:"2,50€"},{n:"Fricassé",p:"3€"},{n:"Msemmen",p:"2€"},{n:"Mhadjeb",p:"3€"},{n:"Tajine",p:"3€"}],
  salades: [{n:"Salade thon",p:"6€"},{n:"Salade poulet",p:"6€"},{n:"Salade fromage",s:"salade, roquette, chèvre",p:"6€"}],
  viennoiseries: [{n:"Croissant · Pain au chocolat",p:"1€"},{n:"Pain aux raisins",p:"1,30€"},{n:"Chausson aux pommes",p:"1,50€"},{n:"Beignet · Donuts",p:"1,80€"}],
  plats: [{n:"Couscous poulet",p:"9€"},{n:"Couscous bœuf",p:"11€"},{n:"Pâtes poulet",p:"8€"},{n:"Pâtes sauce tomate, viande hachée",p:"8€"}],
  gateaux: [{n:"Gâteaux pâtisserie",p:"3€"},{n:"Tiramisu",p:"3€"},{n:"Tarte au Daim",p:"3€"},{n:"Grand makroud",p:"2€"},{n:"Petit makroud",p:"0,70€"},{n:"Mini-gâteaux",s:"la pièce",p:""}],
  boissons: [
    {n:"Mugo Mugo · Pago",p:"2,50€"},
    {n:"Cannette",p:"1,50€"},
    {n:"Capri-Sun",p:"1€"},
    {n:"Eau",p:"1€"},
    {n:"Bouteille 50 cl · S. Pellegrino",p:"2€"},
    {n:"Powerade",p:"2,50€"},
    {n:"Red Bull",p:"2,50€"},
    {n:"Coca · Coca cherry · Coca zéro · Fanta · Lipton",s:"bouteille 1,5 L",p:"2,50€"},
    {n:"Oasis",s:"bouteille 2 L",p:"3,50€"},
    {n:"Jus de fruit",p:"3€"}],

  /* ---- La maison ---- */
  maison: [ { src:I("g-croissants") }, { src:I("g-fricasses") }, { src:I("facade") } ],
};
