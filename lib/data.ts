export const PHONE = "02 33 45 67 xx";
export const EMAIL = "contact@lelegance-alencon.fr";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  planity: "https://www.planity.com/fr-FR/",
} as const;

export const NAV_LINKS = [
  { href: "#accueil", label: "Accueil" },
  { href: "#prestations", label: "Prestations" },
  { href: "#galerie", label: "Galerie" },
  { href: "#equipe", label: "Équipe" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
] as const;

export type PrestationCategory = "femme" | "homme" | "enfant" | "forfaits";

export interface Prestation {
  title: string;
  description: string;
  price: string;
  popular?: boolean;
}

export const PRESTATION_TABS: { id: PrestationCategory; label: string }[] = [
  { id: "femme", label: "Femme" },
  { id: "homme", label: "Homme" },
  { id: "enfant", label: "Enfant" },
  { id: "forfaits", label: "Forfaits" },
];

export const PRESTATIONS: Record<PrestationCategory, Prestation[]> = {
  femme: [
    { title: "Shampooing + coupe + brushing", description: "Diagnostic morphologie, coupe sur-mesure", price: "35€" },
    { title: "Coloration racines", description: "Retouche racines, produits professionnels", price: "55€" },
    { title: "Coloration complète", description: "Couleur intégrale + soin", price: "75€" },
    { title: "Balayage / mèches", description: "Balayage californien, contouring", price: "85€", popular: true },
    { title: "Patine", description: "Reflet, ton sur ton", price: "25€" },
    { title: "Brushing seul", description: "Mise en forme", price: "20€" },
    { title: "Soin profond", description: "Bain kératine, réparation", price: "25€" },
    { title: "Coiffure mariage", description: "Chignon / coiffure jour J + essai", price: "Dès 120€" },
  ],
  homme: [
    { title: "Coupe + coiffage", description: "Coupe classique ou tendance", price: "22€" },
    { title: "Coupe + barbe", description: "Taille barbe, contours", price: "30€" },
    { title: "Dégradé américain", description: "Skin fade, dégradé", price: "25€" },
  ],
  enfant: [
    { title: "Coupe -12 ans", description: "Coupe adaptée aux plus jeunes", price: "15€" },
  ],
  forfaits: [
    { title: "Relooking complet", description: "Diagnostic + coupe + couleur + soin", price: "120€", popular: true },
    { title: "Mariée", description: "Essai + jour J", price: "Dès 180€" },
  ],
};

export const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80",
    alt: "Intérieur du salon avec fauteuils et lumière chaude",
    caption: "Ambiance salon",
    className: "galerie__item--tall",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    alt: "Balayage lumineux avant/après",
    caption: "Balayage lumineux",
  },
  {
    src: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80",
    alt: "Coupe femme mi-long",
    caption: "Coupe femme",
  },
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
    alt: "Dégradé homme et barbe",
    caption: "Dégradé homme",
  },
  {
    src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&q=80",
    alt: "Miroirs et produits professionnels",
    caption: "Soin & brillance",
  },
  {
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80",
    alt: "Coiffure mariage chignon élégant",
    caption: "Coiffure mariage",
    className: "galerie__item--wide",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Camille",
    role: "Gérante & coloriste",
    specialty: "Balayages, patines, relooking",
    text: "Camille accompagne chaque cliente avec un diagnostic couleur précis et une approche très personnalisée.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    alt: "Camille, gérante et coloriste",
  },
  {
    name: "Julien",
    role: "Coiffeur-barbier",
    specialty: "Coupes homme, barbe, dégradés",
    text: "Julien maîtrise les coupes modernes, les contours nets et les dégradés impeccables.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    alt: "Julien, coiffeur-barbier",
  },
  {
    name: "Léa",
    role: "Coiffeuse",
    specialty: "Coupes femme, brushing, coiffures événement",
    text: "Léa apporte douceur et précision aux coupes, brushings et coiffures de cérémonie.",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&q=80",
    alt: "Léa, coiffeuse",
  },
];

export const REVIEWS = [
  {
    text: "« Accueil chaleureux, équipe à l'écoute et résultat au-delà de mes attentes. Je ne changerai pour rien au monde ! »",
    author: "— Marie L., cliente depuis 3 ans",
  },
  {
    text: "« Camille a su exactement ce que je voulais pour mon balayage. Salon super propre et ambiance zen. »",
    author: "— Sophie M.",
  },
  {
    text: "« Julien est le meilleur barbier d'Alençon. Dégradé impeccable à chaque fois. »",
    author: "— Thomas R.",
  },
];

export const SERVICE_OPTIONS = [
  "Coupe femme",
  "Coloration / Balayage",
  "Coupe homme / Barbe",
  "Coupe enfant",
  "Coiffure mariage",
  "Forfait relooking",
  "Autre",
];
