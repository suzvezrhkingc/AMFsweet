import { Product, Pack, Testimonial, GalleryItem, FaqItem, DeliveryZone } from '../types';

import heroImg from '../assets/images/hero_sweets_1787226704186.jpg';
import magnumImg from '../assets/images/magnum_cakes_1787226715831.jpg';
import cakePopsBoxImg from '../assets/images/cake_pops_box_1787226727168.jpg';
import buffetImg from '../assets/images/event_buffet_1787226739577.jpg';
import founderImg from '../assets/images/founder_portrait_1787226753482.jpg';

export const BRAND_INFO = {
  name: "AMF Sweet Pops",
  founder: "Alima Mballa Françoise",
  role: "Fondatrice & Cheffe Pâtissière Créative",
  city: "Yaoundé, Cameroun",
  tagline: "Surprises · Cadeaux · Buffets Desserts · Événements",
  subTagline: "L'art du gâteau d'exception sur bâtonnet : Cake Pops & Magnum Cakes artisanaux faits main avec amour et passion.",
  phone: "+237 698 943 107",
  rawPhone: "237698943107",
  email: "fmballa392@gmail.com",
  instagram: "@amfsweetpops",
  instagramUrl: "https://instagram.com/amfsweetpops",
  whatsappBaseUrl: "https://wa.me/237698943107",
  openingHours: "Lundi - Samedi : 08h30 - 19h00 (Dimanche sur commande spéciale)",
  baseDeliveryFee: 1000,
};

export const IMAGES = {
  hero: heroImg,
  magnum: magnumImg,
  cakePopsBox: cakePopsBoxImg,
  buffet: buffetImg,
  founder: founderImg,
};

export const FLAVORS = [
  { id: 'choc-intense', name: 'Chocolat Noir Intense Belge', desc: 'Moelleux pur cacao avec enrobage chocolat grand cru' },
  { id: 'vanille-bourbon', name: 'Vanille Bourbon de Madagascar', desc: 'Gâteau moelleux parfumé aux gousses de vanille naturelle' },
  { id: 'red-velvet', name: 'Red Velvet Velouté', desc: 'Biscuit rouge emblématique et cœur crémeux au cream cheese' },
  { id: 'coco-iles', name: 'Noix de Coco des Îles', desc: 'Saveur exotique subtile avec éclats de coco grillée' },
  { id: 'caramel-sale', name: 'Caramel Beurre Salé & Spéculoos', desc: 'Cœur coulant caramel artisanal et crumble croustillant' },
  { id: 'pistache-orient', name: 'Pistache & Fleur d\'Oranger', desc: 'Finesse de la pistache torréfiée et arôme délicat' },
  { id: 'framboise-choc', name: 'Chocolat Blanc & Framboise', desc: 'Alliance acidulée et douceur lactée irrésistible' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'cake-pops-prestige',
    name: 'Cake Pops Artisanaux',
    category: 'cakepops',
    priceRange: '500 - 2 000 FCFA / pièce',
    unitPrice: 750,
    minOrder: 6,
    badge: 'Incontournable',
    popular: true,
    description: 'Boules gourmandes de gâteau moelleux mélangées à une ganache soyeuse, enrobées de chocolat craquant et présentées sur bâtonnet orné.',
    image: cakePopsBoxImg,
    flavorsAvailable: ['Chocolat Noir', 'Vanille Bourbon', 'Red Velvet', 'Caramel Salé', 'Noix de Coco'],
    variants: [
      { name: 'Classique Délicat', description: 'Enrobage chocolat unicolore, billes de sucre, vermicelles assortis', price: 500 },
      { name: 'Thématique & Personnalisé', description: 'Couleurs de votre thème, prénom de l\'enfant, motifs modelés en pâte à sucre', price: 1000 },
      { name: 'Prestige & Dorure', description: 'Feuille d\'or 24k comestible, perles nacrées, fleurs modelées main', price: 1500 },
      { name: 'Haute Couture Mariage', description: 'Finitions dentelle en sucre, monogramme des mariés et ruban satin luxe', price: 2000 },
    ],
  },
  {
    id: 'magnum-cakes-signature',
    name: 'Magnum Cakes (Cakesicles)',
    category: 'magnumcakes',
    priceRange: '800 - 3 000 FCFA / pièce',
    unitPrice: 1200,
    minOrder: 4,
    badge: 'Tendance Star',
    popular: true,
    description: 'La version gâteau ultra-gourmande et stylée en format bâtonnet esquimau. Une coque en chocolat craquant garnie d\'un cœur génoise & ganache fondante.',
    image: magnumImg,
    flavorsAvailable: ['Chocolat Belge', 'Vanille Suprême', 'Red Velvet Fondant', 'Pistache Gourmande', 'Spéculoos'],
    variants: [
      { name: 'Classique Marbré', description: 'Glaçage chocolat miroir, marbrures bicolores et brisures croquantes', price: 800 },
      { name: 'Thématique Festif', description: 'Modelages thématiques 3D (Disney, super-héros, fleurs, jungle, etc.)', price: 1500 },
      { name: 'Prestige Gold & Floral', description: 'Poussière d\'or rose ou jaune, fleurs en sucre faites main, perles d\'argent', price: 2200 },
      { name: 'Édition Mariage & Luxe VIP', description: 'Design sculpté haute couture, lettrage or personnalisé, ruban soyeux', price: 3000 },
    ],
  },
  {
    id: 'signature-duo-box',
    name: 'Coffrets Mixtes Duo Gourmand',
    category: 'signature',
    priceRange: 'Dès 7 500 FCFA le coffret',
    unitPrice: 7500,
    minOrder: 1,
    badge: 'Cadeau Idéal',
    popular: false,
    description: 'L\'assortiment parfait combinant Cake Pops et Magnum Cakes harmonieusement coordonnés dans une boîte cadeau transparente avec ruban satin.',
    image: heroImg,
    flavorsAvailable: ['Toutes saveurs panachées au choix'],
    variants: [
      { name: 'Coffret Duo Découverte (4 Magnum + 4 Cake Pops)', description: 'Écrin élégant avec nœud et carte message offerte', price: 7500 },
      { name: 'Coffret Prestige Émotion (6 Magnum + 6 Cake Pops)', description: 'Personnalisation couleurs et dorures incluses', price: 12000 },
      { name: 'Coffret Royal Luxury (10 Magnum + 10 Cake Pops)', description: 'Grand coffret rigide avec ruban velours et dorure 24k', price: 20000 },
    ],
  },
];

export const PACKS: Pack[] = [
  // Packs Surprise
  {
    id: 'pack-surprise-mini',
    title: 'Pack Surprise Mini Douceur',
    category: 'surprise',
    pieces: '6 pièces',
    price: 5000,
    originalPrice: 6000,
    description: 'Idéal pour un geste d\'attention, une petite attention romantique ou un goûter d\'anniversaire intime.',
    includes: [
      '3 Cake Pops décorés avec finesse',
      '3 Magnum Cakes parfum au choix',
      'Boîte cadeau avec ruban satin rose ou doré',
      'Petite carte manuscrite offerte',
    ],
    recommendedFor: 'Petits cadeaux, déclarations, remerciements',
  },
  {
    id: 'pack-surprise-classic',
    title: 'Pack Surprise Classic Box',
    category: 'surprise',
    pieces: '12 pièces',
    price: 10000,
    originalPrice: 12500,
    badge: 'Le Plus Vendu',
    popular: true,
    description: 'Le coffret star pour célébrer un anniversaire, une promotion ou faire sensation auprès d\'un proche.',
    includes: [
      '6 Cake Pops thématiques personnalisés',
      '6 Magnum Cakes avec décorations texturées',
      'Choix de 2 saveurs gourmandes',
      'Coffret vitrine rubané avec étiquette personnalisée au prénom',
    ],
    recommendedFor: 'Anniversaires, Saint-Valentin, fête des mères, réussite',
  },
  {
    id: 'pack-surprise-deluxe',
    title: 'Pack Surprise Deluxe Gold',
    category: 'surprise',
    pieces: '24 pièces',
    price: 22000,
    originalPrice: 26000,
    description: 'Une véritable explosion de raffinement avec dorures comestibles et finitions joaillerie pour marquer les esprits.',
    includes: [
      '12 Cake Pops Prestige dorés à la feuille d\'or',
      '12 Magnum Cakes Haute Couture avec fleurs en sucre',
      'Choix jusqu\'à 3 saveurs',
      'Grand coffret rigide de luxe + sac cadeau premium AMF',
    ],
    recommendedFor: 'Demandes en mariage, grands anniversaires, fêtes privées',
  },

  // Packs Buffet Événementiel
  {
    id: 'pack-buffet-essentiel',
    title: 'Pack Buffet Essentiel',
    category: 'buffet',
    pieces: '30 pièces',
    price: 25000,
    originalPrice: 28000,
    description: 'Parfait pour compléter une table de fête ou un goûter d\'anniversaire d\'enfants.',
    includes: [
      '18 Cake Pops aux couleurs de votre thème',
      '12 Magnum Cakes assortis',
      'Bâtonnets avec mini nœuds satin',
      'Conseils de disposition pour Sweet Table',
    ],
    recommendedFor: 'Baptêmes, anniversaires 15-20 personnes',
  },
  {
    id: 'pack-buffet-standard',
    title: 'Pack Buffet Standard Fiesta',
    category: 'buffet',
    pieces: '60 pièces',
    price: 48000,
    originalPrice: 55000,
    badge: 'Recommandé Événements',
    popular: true,
    description: 'La formule équilibrée pour régaler tous vos invités avec une Sweet Table mémorable et photogénique.',
    includes: [
      '35 Cake Pops thématiques variés',
      '25 Magnum Cakes décorés aux couleurs de la fête',
      '3 parfums au choix',
      'Personnalisation complète au thème de l\'événement',
    ],
    recommendedFor: 'Baby Showers, Fêtes d\'anniversaire 30-40 invités',
  },
  {
    id: 'pack-buffet-premium',
    title: 'Pack Buffet Prestige Gala',
    category: 'buffet',
    pieces: '100 pièces',
    price: 78000,
    originalPrice: 90000,
    description: 'Une prestation spectaculaire pour vos grands moments : mariages traditionnels, dots, réceptions de gala.',
    includes: [
      '60 Cake Pops Prestige (dorures, perles et monogrammes)',
      '40 Magnum Cakes Haute Couture',
      '4 parfums raffinés panachés',
      'Présentoirs spécifiques fournis sous caution (sur demande à Yaoundé)',
    ],
    recommendedFor: 'Mariages, Dots, Grandes célébrations familiales',
  },
  {
    id: 'pack-buffet-grand-luxe',
    title: 'Pack Buffet Grand Luxe VIP',
    category: 'buffet',
    pieces: '150+ pièces',
    price: 115000,
    originalPrice: 135000,
    badge: 'Luxe Suprême',
    description: 'L\'expérience ultime signée Alima Mballa Françoise avec installation personnalisée sur site à Yaoundé.',
    includes: [
      '90 Cake Pops Joaillerie',
      '60 Magnum Cakes Sculptés d\'art',
      'Option installation de la Sweet Table sur place à Yaoundé',
      'Dégustation préalable des saveurs pour les futurs mariés',
    ],
    recommendedFor: 'Grands mariages, dîners d\'État, galas d\'entreprise',
  },

  // Pack Corporate
  {
    id: 'pack-corporate-business',
    title: 'Pack Corporate & Entreprises',
    category: 'corporate',
    pieces: 'Sur-mesure (dès 50 pcs)',
    price: 45000,
    badge: 'Marque & Logo',
    description: 'Renforcez l\'image de votre marque lors de séminaires, lancements de produits, inaugurations ou cadeaux de fin d\'année à Yaoundé.',
    includes: [
      'Impression alimentaire haute définition de votre logo d\'entreprise',
      'Couleurs de votre charte graphique respectées à 100%',
      'Emballages individuels scellés avec ruban corporatif',
      'Facturation professionnelle et livraison groupée sur site à Yaoundé',
    ],
    recommendedFor: 'Entreprises, agences événementielles, banques, institutions',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sweet Table Mariage Romantique',
    category: 'mariage',
    categoryLabel: 'Mariages',
    image: buffetImg,
    description: 'Buffet d\'exception avec 120 pièces en dégradé de rose poudré, blanc perle et touches d\'or 24k à Bastos, Yaoundé.',
  },
  {
    id: 'gal-2',
    title: 'Coffret Cadeau Deluxe Saint-Valentin',
    category: 'cadeaux',
    categoryLabel: 'Cadeaux & Coffrets',
    image: cakePopsBoxImg,
    description: '12 Cake Pops personnalisés avec cœurs en sucre et velours chocolat rouge intense.',
  },
  {
    id: 'gal-3',
    title: 'Magnum Cakes Haute Joaillerie',
    category: 'anniversaire',
    categoryLabel: 'Anniversaires',
    image: magnumImg,
    description: 'Cakesicles marbrés vanille bourbon & pistache avec perles nacrées et ruban or.',
  },
  {
    id: 'gal-4',
    title: 'Assortiment Signature AMF',
    category: 'babyshower',
    categoryLabel: 'Baby Showers',
    image: heroImg,
    description: 'Créations pastel pour une Baby Shower inoubliable au quartier Odza.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Sandrine Nkomo',
    location: 'Yaoundé, Bastos',
    occasion: 'Mariage civil (100 personnes)',
    rating: 5,
    comment: 'Alima a sublimé notre mariage avec sa Sweet Table de Cake Pops et Magnum Cakes ! Non seulement le visuel était digne d\'un défilé de mode, mais le goût était divin (le Red Velvet est à tomber). Tous nos invités ont pris des photos !',
    date: 'Il y a 2 semaines',
    avatarInitials: 'SN',
  },
  {
    id: 't-2',
    name: 'Dr. Patrick Manga',
    location: 'Yaoundé, Odza',
    occasion: 'Anniversaire surprise 30 ans',
    rating: 5,
    comment: 'J\'ai commandé le Pack Surprise Deluxe pour l\'anniversaire de ma fiancée. La livraison était parfaitement à l\'heure, le packaging avec le ruban satin magnifique. Elle était tellement émue. Merci AMF Sweet Pops pour ce professionnalisme rare à Yaoundé !',
    date: 'Il y a 1 mois',
    avatarInitials: 'PM',
  },
  {
    id: 't-3',
    name: 'Christelle Eyenga',
    location: 'Yaoundé, Omnisports',
    occasion: 'Baby Shower "Princesse"',
    rating: 5,
    comment: 'Les Cake Pops personnalisés pour la baby shower de ma sœur étaient juste parfaits. Très bonne tenue même avec la température ambiante, goût délicat et pas trop sucré. C\'est désormais mon adresse préférée à Yaoundé pour toutes mes réceptions.',
    date: 'Il y a 3 semaines',
    avatarInitials: 'CE',
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    name: 'Zone 1 : Centre & Quartiers Proches',
    sectors: ['Bastos', 'Centre Ville', 'Tsinga', 'Golf', 'Mvan', 'Omnisports', 'Nlongkak', 'Elig-Essono'],
    fee: 1000,
    estimatedTime: '30 - 45 min',
  },
  {
    name: 'Zone 2 : Sud & Est Yaoundé',
    sectors: ['Odza', 'Messamendongo', 'Ahala', 'Ekounou', 'Awae', 'Kondengui', 'Emombo', 'Nsam'],
    fee: 1500,
    estimatedTime: '45 - 60 min',
  },
  {
    name: 'Zone 3 : Ouest & Nord Yaoundé',
    sectors: ['Mendong', 'Biyem-Assi', 'Nsimeyong', 'Etoug-Ebe', 'Santa Barbara', 'Emana', 'Olembe', 'Minkoameyos'],
    fee: 2000,
    estimatedTime: '60 - 75 min',
  },
  {
    name: 'Périphérie & Retrait Atelier',
    sectors: ['Soa', 'Nkoabang', 'Mbankomo', 'Retrait Gratuit à l\'Atelier (sur RDV)'],
    fee: 3000,
    estimatedTime: 'Sur créneau convenu',
  },
];

export const FAQS: FaqItem[] = [
  {
    category: 'Commande & Délais',
    question: 'Combien de temps à l\'avance dois-je passer ma commande ?',
    answer: 'Pour les commandes classiques et coffrets surprises (6 à 24 pièces), nous vous conseillons de commander au moins 48 heures à l\'avance. Pour les grands événements (mariages, buffets de 50 pièces et plus), prévoyez 1 à 2 semaines pour garantir la disponibilité de notre atelier et la personnalisation de vos accessoires.',
  },
  {
    category: 'Conservation',
    question: 'Comment conserver les Cake Pops et Magnum Cakes à Yaoundé ?',
    answer: 'Nos créations sont conçues pour résister agréablement à la température ambiante climatisée grâce à notre enrobage chocolat grand cru. Vous pouvez les conserver 4 à 5 jours dans un endroit frais et sec (18-20°C) à l\'abri du soleil direct, ou jusqu\'à 7 jours au réfrigérateur dans leur boîte bien fermée. Sortez-les 20 minutes avant dégustation pour un moelleux optimal !',
  },
  {
    category: 'Paiement',
    question: 'Quels sont les modes de paiement acceptés ?',
    answer: 'Nous facilitons vos règlements à Yaoundé via Orange Money (OM), MTN Mobile Money (MoMo), virement bancaire, ou en espèces lors du retrait à l\'atelier. Un acompte de 50% valide définitivement votre réservation.',
  },
  {
    category: 'Personnalisation',
    question: 'Puis-je choisir des couleurs spécifiques ou mon propre thème ?',
    answer: 'Absolument ! C\'est notre spécialité. Vous pouvez nous envoyer vos inspirations, photos de décoration, faire-part de mariage ou logos d\'entreprise sur WhatsApp. Cheffe Alima adaptera les teintes, les dorures et les motifs avec exactitude.',
  },
  {
    category: 'Livraison',
    question: 'Comment se passe la livraison dans Yaoundé ?',
    answer: 'Nos livreurs dédiés transportent vos douceurs dans des boîtes rigides sécurisées et sacs isothermes adaptés pour garantir que chaque création arrive intacte et impeccable. La livraison commence dès 1 000 FCFA selon votre quartier.',
  },
];

/** Helper to generate WhatsApp order message URL */
export function createWhatsAppOrderLink(params: {
  productName?: string;
  quantity?: number | string;
  flavor?: string;
  date?: string;
  customNote?: string;
  zone?: string;
}): string {
  const parts = ['Bonjour AMF Sweet Pops ✨'];
  parts.push("J'aimerais commander des créations gourmandes :");
  
  if (params.productName) {
    parts.push(`• Création/Pack : ${params.productName}`);
  }
  if (params.quantity) {
    parts.push(`• Quantité : ${params.quantity}`);
  }
  if (params.flavor) {
    parts.push(`• Saveur(s) souhaitée(s) : ${params.flavor}`);
  }
  if (params.date) {
    parts.push(`• Date souhaitée : ${params.date}`);
  }
  if (params.zone) {
    parts.push(`• Quartier / Livraison : ${params.zone}`);
  }
  if (params.customNote) {
    parts.push(`• Détails / Thème : ${params.customNote}`);
  }
  
  parts.push("\nPouvez-vous me confirmer la disponibilité et le montant total ? Merci !");
  
  const text = encodeURIComponent(parts.join('\n'));
  return `${BRAND_INFO.whatsappBaseUrl}?text=${text}`;
}
