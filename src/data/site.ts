/**
 * Contenu du site — tout ce qui est éditable se trouve ici.
 * Les coordonnées, prix et textes marqués « À COMPLÉTER » sont des exemples
 * à remplacer par les vraies informations du restaurant.
 */

/** Devise du site : franc CFA (XAF). Formate un montant, ex. 6500 → « 6 500 FCFA ». */
export function formatFCFA(amount: number) {
  return `${amount.toLocaleString("fr-FR").replace(/[  ]/g, " ")} FCFA`;
}

export const restaurant = {
  name: "Day to Day — Bistro Américain",
  brand: "Day to Day",
  subtitle: "Bistro Américain",
  tagline: "Le bistro de quartier de Yassa : petits déjeuners, grillades, saveurs du pays et cocktails, sans chichis.",
  // À COMPLÉTER
  phone: "+237 656 52 75 89",
  phone2: "+237 673 79 43 92",
  email: "contact@daytodaymoreno.cm",
  address: "Yassa, face à l'Université La Perle, à 200 m du Carrefour Yassa, Douala",
  mapQuery: "Restaurant Day to Day bistro américain, Yassa, Douala, Cameroun",
  mapUrl: "https://share.google/sgcWgMk8uU71sQfsA",
  hoursShort: "Lun – Sam : 11h – 23h",
  hours: ["Lundi – Samedi : 11h00 – 23h00", "Dimanche : fermé"],
  socials: [
    { name: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { name: "TikTok", href: "https://tiktok.com/", icon: "tiktok" },
    { name: "WhatsApp", href: "https://wa.me/", icon: "whatsapp" },
  ],
} as const;

export const navItems = [
  { label: "À propos", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Spécialités", href: "#specials" },
  { label: "Événements", href: "#events" },
  { label: "Chefs", href: "#chefs" },
  { label: "Galerie", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  title: "Un bistro où l'on revient, jour après jour.",
  lead: "Day to Day, c'est l'esprit du bistro — une salle conviviale, une cuisine simple et généreuse, des prix doux — revisité à l'américaine, à Yassa.",
  points: [
    "Une carte pour toute la journée : petit déjeuner américain, poulet braisé, ndolè, brochettes et poissons grillés.",
    "Une ardoise du jour qui suit le marché et l'inspiration du chef : il y a toujours une bonne raison de repasser.",
    "Une adresse pour tous les moments : le petit déjeuner, le déjeuner sur le pouce, le cocktail après le travail, le dîner entre amis.",
  ],
  body: "À l'origine, le bistro, c'est l'adresse simple du quartier où l'on mange bien, sans chichis, à prix raisonnable. Nous en avons gardé l'essentiel — le fait maison, un service attentif mais détendu, des habitués qu'on accueille par leur prénom — et nous y avons ajouté la générosité américaine et les saveurs du pays.",
};

// À COMPLÉTER : chiffres affichés sous « Notre histoire »
export const stats = [
  { value: 6, suffix: "/7", label: "Jours d'ouverture" },
  { value: 60, suffix: "", label: "Couverts" },
  { value: 100, suffix: "%", label: "Fait maison" },
  { value: 12, suffix: "", label: "Producteurs locaux" },
];

export const whyUs = [
  {
    n: "01",
    title: "Fait maison, sans chichis",
    text: "Une cuisine franche et généreuse, préparée sur place chaque jour à partir de produits bruts. Pas de manières, juste du goût.",
  },
  {
    n: "02",
    title: "Comme à la maison",
    text: "Une salle conviviale, une équipe qui connaît ses habitués et un service détendu, qu'on vienne seul au comptoir ou en grande tablée.",
  },
  {
    n: "03",
    title: "L'ardoise du jour",
    text: "Au-delà de la carte, des suggestions qui changent au fil du marché. Day to Day porte bien son nom.",
  },
];

export const menuCategories = ["Tout", "Matin & salades", "Plats chauds", "Viandes & pâtes", "Grillades & mer", "Desserts", "Cocktails"] as const;

export type MenuCategory = Exclude<(typeof menuCategories)[number], "Tout">;
export type MenuItem = { name: string; price: number; img: string; desc?: string; badge?: string };

/** Carte officielle (PDF « Carte du Menu » et « Carte des Cocktails »). */
export const menu: { title: string; tagline: string; cat: MenuCategory; items: MenuItem[] }[] = [
  {
    title: "Petit déjeuner",
    tagline: "Bien commencer la journée",
    cat: "Matin & salades",
    items: [
      { name: "Petit déjeuner simple", price: 1500, img: "/images/carte/petit-dejeuner-simple.jpg", desc: "Omelette, boisson chaude, pain" },
      { name: "Continental", price: 2500, img: "/images/carte/petit-dejeuner-continental.jpg", desc: "Omelette, boisson chaude, croissant" },
      { name: "Américain", price: 4000, img: "/images/carte/petit-dejeuner-americain.jpg", desc: "Omelette, jus naturel, boisson chaude, croissant, pain, yaourt, fruit", badge: "Signature" },
    ],
  },
  {
    title: "Salades",
    tagline: "Fraîcheur du jardin",
    cat: "Matin & salades",
    items: [
      { name: "Salade mexicaine", price: 1500, img: "/images/carte/salade-mexicaine.jpg", desc: "Tomate, concombre, laitue, graines de sésame, thon" },
      { name: "Salade composée", price: 2000, img: "/images/carte/salade-composee.jpg", desc: "Avocat, carotte, maïs doux, tomate, laitue" },
      { name: "Salade crudités", price: 2500, img: "/images/carte/salade-crudites.jpg", desc: "Chou blanc, chou rouge, petits pois, maïs doux, œuf dur" },
    ],
  },
  {
    title: "Volailles",
    tagline: "Le poulet sous toutes ses formes",
    cat: "Plats chauds",
    items: [
      { name: "Poulet rôti", price: 3000, img: "/images/carte/poulet-roti.jpg", badge: "¼" },
      { name: "Poulet braisé", price: 3000, img: "/images/carte/poulet-braise.jpg", badge: "¼" },
      { name: "Poulet pané", price: 3500, img: "/images/carte/poulet-pane.jpg", badge: "¼" },
      { name: "Poulet entier", price: 10000, img: "/images/carte/poulet-entier.jpg" },
    ],
  },
  {
    title: "Spécialités",
    tagline: "Saveurs du pays",
    cat: "Plats chauds",
    items: [
      { name: "Ndolè poisson", price: 2000, img: "/images/carte/ndole-poisson.jpg" },
      { name: "Sauté de tripes", price: 2500, img: "/images/carte/saute-de-tripes.jpg" },
      { name: "Ndolè viande", price: 2500, img: "/images/carte/ndole-viande.jpg" },
      { name: "Rognons sautés", price: 3500, img: "/images/carte/rognons-sautes.jpg" },
    ],
  },
  {
    title: "Porc",
    tagline: "Rôti ou grillé",
    cat: "Viandes & pâtes",
    items: [
      { name: "Porc rôti", price: 2500, img: "/images/carte/porc-roti.jpg" },
      { name: "Porc grillé", price: 3500, img: "/images/carte/porc-grille.jpg" },
    ],
  },
  {
    title: "Bœuf",
    tagline: "Tendre et savoureux",
    cat: "Viandes & pâtes",
    items: [
      { name: "Sauté de bœuf", price: 3000, img: "/images/carte/saute-de-boeuf.jpg" },
      { name: "Steak grillé", price: 5000, img: "/images/carte/steak-grille.jpg" },
    ],
  },
  {
    title: "Pâtes",
    tagline: "À l'américaine",
    cat: "Viandes & pâtes",
    items: [
      { name: "Spaghetti bolognaise", price: 2500, img: "/images/carte/spaghetti-bolognaise.jpg" },
      { name: "Macaroni à la viande", price: 2500, img: "/images/carte/macaroni-viande.jpg" },
    ],
  },
  {
    title: "Brochettes",
    tagline: "Servies à l'assiette",
    cat: "Grillades & mer",
    items: [
      { name: "Brochettes de bœuf", price: 1500, img: "/images/carte/brochettes-boeuf.jpg", desc: "Le plat · 5 pièces" },
      { name: "Brochettes de porc", price: 2000, img: "/images/carte/brochettes-porc.jpg", desc: "Le plat · 5 pièces" },
      { name: "Brochettes de poulet", price: 2000, img: "/images/carte/brochettes-poulet.jpg", desc: "Le plat · 4 pièces" },
    ],
  },
  {
    title: "Fruits de mer",
    tagline: "Arrivage de la côte",
    cat: "Grillades & mer",
    items: [
      { name: "Maquereau", price: 3000, img: "/images/carte/maquereau.jpg" },
      { name: "Bar", price: 7000, img: "/images/carte/bar.jpg" },
      { name: "Sole", price: 8000, img: "/images/carte/sole.jpg" },
      { name: "Gambas", price: 10000, img: "/images/carte/gambas.jpg" },
    ],
  },
  {
    title: "Desserts",
    tagline: "Une douce fin",
    cat: "Desserts",
    items: [
      { name: "Yaourt", price: 1000, img: "/images/carte/yaourt.jpg", desc: "Onctueux et rafraîchissant" },
      { name: "Salade de fruits", price: 1500, img: "/images/carte/salade-de-fruits.jpg", desc: "Fruits frais de saison" },
      { name: "Bol de glace", price: 1500, img: "/images/carte/bol-de-glace.jpg", desc: "Boules de glace en coupe" },
    ],
  },
  {
    title: "Cocktails à la vodka",
    tagline: "Vifs et fruités",
    cat: "Cocktails",
    items: [
      { name: "Sex on the Beach", price: 3000, img: "/images/carte/sex-on-the-beach.jpg", desc: "Vodka, jus d'orange, jus de canneberge, liqueur de pêche, grenadine" },
      { name: "Blue Lagoon", price: 3000, img: "/images/carte/blue-lagoon.jpg", desc: "Vodka, curaçao bleu, jus de citron, limonade" },
      { name: "Cosmopolitan", price: 4000, img: "/images/carte/cosmopolitan.jpg", desc: "Vodka, triple sec, jus de canneberge, jus de citron vert" },
    ],
  },
  {
    title: "Cocktails au rhum",
    tagline: "L'esprit des îles",
    cat: "Cocktails",
    items: [
      { name: "Piña Colada", price: 3000, img: "/images/carte/pina-colada.jpg", desc: "Rhum blanc, lait de coco, jus d'ananas" },
      { name: "Mojito", price: 3000, img: "/images/carte/mojito.jpg", desc: "Rhum blanc, menthe fraîche, citron vert, sucre, eau gazeuse" },
      { name: "Mai Tai", price: 4000, img: "/images/carte/mai-tai.jpg", desc: "Rhum blanc, rhum ambré, triple sec, sirop d'orgeat, jus de citron vert" },
    ],
  },
  {
    title: "Tequila & mélanges",
    tagline: "Pour les nuits longues",
    cat: "Cocktails",
    items: [
      { name: "Margarita", price: 3000, img: "/images/carte/margarita.jpg", desc: "Tequila, triple sec, jus de citron vert, sel" },
      { name: "Tequila Sunrise", price: 3000, img: "/images/carte/tequila-sunrise.jpg", desc: "Tequila, jus d'orange, grenadine" },
      { name: "Long Island Iced Tea", price: 3000, img: "/images/carte/long-island.jpg", desc: "Vodka, gin, rhum, triple sec, jus de citron, coca" },
    ],
  },
  {
    title: "Cocktail sans alcool",
    tagline: "La douceur exotique",
    cat: "Cocktails",
    items: [
      { name: "Bora Bora", price: 3000, img: "/images/carte/bora-bora.jpg", desc: "Jus d'ananas, jus de fruit de la passion, grenadine, jus de citron" },
    ],
  },
];

export const specials = [
  {
    tab: "Petit déjeuner",
    title: "L'Américain",
    lead: "Omelette, jus naturel, boisson chaude, croissant, pain, yaourt et fruit.",
    price: 4000,
    img: "/images/carte/petit-dejeuner-americain.jpg",
  },
  {
    tab: "Volailles",
    title: "Poulet braisé",
    lead: "Le poulet sous toutes ses formes : rôti, pané ou, ici, braisé.",
    price: 3000,
    img: "/images/carte/poulet-braise.jpg",
  },
  {
    tab: "Saveurs du pays",
    title: "Ndolè viande",
    lead: "Le grand classique camerounais, aussi proposé au poisson.",
    price: 2500,
    img: "/images/carte/ndole-viande.jpg",
  },
  {
    tab: "Fruits de mer",
    title: "Gambas",
    lead: "L'arrivage de la côte, à savourer le soir.",
    price: 10000,
    img: "/images/carte/gambas.jpg",
  },
  {
    tab: "Cocktails",
    title: "Mojito",
    lead: "Rhum blanc, menthe fraîche, citron vert, sucre et eau gazeuse.",
    price: 3000,
    img: "/images/carte/mojito.jpg",
  },
];

export const events = [
  {
    title: "Anniversaires",
    price: `À partir de ${formatFCFA(20000)} / pers.`,
    lead: "Célébrez une nouvelle année entourée de vos proches, dans une ambiance festive et chaleureuse.",
    points: ["Menu personnalisé selon vos envies", "Gâteau d'anniversaire fait maison", "Décoration de table offerte"],
    body: "Nous prenons en charge l'organisation pour que vous n'ayez plus qu'à profiter du moment.",
    img: "/images/gallery/3.jpg",
  },
  {
    title: "Soirées privées",
    price: `À partir de ${formatFCFA(30000)} / pers.`,
    lead: "Privatisez tout ou partie du restaurant pour un dîner d'entreprise, une soirée entre amis ou une fête de famille.",
    points: ["Privatisation de salle jusqu'à 60 personnes", "Menu bistro sur mesure, à l'assiette ou à partager", "Accord mets et vins sur demande"],
    body: "Notre équipe vous accompagne de la conception du menu jusqu'au dernier café.",
    img: "/images/gallery/5.jpg",
  },
  {
    title: "Événements sur mesure",
    price: "Sur devis",
    lead: "Baptême, fiançailles, cocktail ou séminaire : nous adaptons notre cuisine à votre événement.",
    points: ["Formules cocktail, buffet ou service à table", "Service traiteur à l'extérieur", "Accompagnement personnalisé"],
    body: "Parlez-nous de votre projet, nous vous proposons une offre adaptée sous 48 h.",
    img: "/images/gallery/7.jpg",
  },
];

export const testimonials = [
  {
    name: "Marc D.",
    role: "Client fidèle",
    text: "Une adresse que je recommande les yeux fermés, avec un accueil toujours aussi chaleureux.",
    img: "/images/testimonials/1.jpg",
  },
  {
    name: "Sophie L.",
    role: "Dîner d'entreprise",
    text: "Nous avons privatisé la salle pour notre équipe : organisation parfaite, menu délicieux et service aux petits soins.",
    img: "/images/testimonials/2.jpg",
  },
  {
    name: "Julie M.",
    role: "Anniversaire",
    text: "Un anniversaire mémorable ! Le gâteau maison a fait l'unanimité et toute l'équipe a été adorable.",
    img: "/images/testimonials/3.jpg",
  },
];

export const gallery = [
  { src: "/images/lieu/bar-ecran.jpg", alt: "Le bar en marbre et l'écran géant pour les matchs" },
  { src: "/images/lieu/salon-arche.jpg", alt: "Le salon sous son plafond lumineux" },
  { src: "/images/lieu/coin-rotin.jpg", alt: "Fauteuils en rotin face à l'écran" },
  { src: "/images/lieu/bar-allonge.jpg", alt: "Le long comptoir du bar" },
  { src: "/images/lieu/salon-vitrine.jpg", alt: "Le salon côté vitrine" },
  { src: "/images/lieu/salle-panoramique.jpg", alt: "Vue d'ensemble de la salle et du bar" },
  { src: "/images/lieu/salle-etage.jpg", alt: "La salle à l'étage avec ses banquettes" },
  { src: "/images/lieu/salle-ecran.jpg", alt: "La salle, ses lumières et son grand écran" },
];

export const chefs = [
  { name: "Camille Durand", role: "Cheffe pâtissière", img: "/images/chefs/2.jpg" },
  { name: "Lucas Martin", role: "Second de cuisine", img: "/images/chefs/3.jpg" },
];

export const footerServices = ["Déjeuner & dîner", "Privatisation", "Anniversaires", "Traiteur", "Chef à domicile"];
