// Informations générales du site : à modifier ici uniquement.
export const site = {
  nom: 'RICO',
  signature: 'Photo · FPV',
  accroche: 'Photographie de voyage et vols FPV',
  manifeste:
    'Deux regards, un même goût pour la lumière et la géométrie : la photographie de voyage, au sol, et le vol FPV, au ras des paysages.',
  // Image de la porte « Photo » de l'accueil (son nom dans photos.yaml).
  photoPorte: 'vo-soleil',
};

// Les deux univers du site.
export const univers = {
  photo: {
    nom: 'Photo',
    href: '/photo',
    devise: 'Voyage · Rue · Architecture',
    texte: 'Des images composées à hauteur d’homme, de Hong Kong aux lochs écossais.',
  },
  fpv: {
    nom: 'FPV',
    href: '/fpv',
    devise: 'Vols immersifs · Drone',
    texte: 'Des plans en mouvement, au ras des canaux, des falaises et des jardins.',
  },
} as const;

export type Univers = keyof typeof univers;
