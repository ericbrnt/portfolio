import { getCollection, type CollectionEntry } from 'astro:content';

const parOrdre = <T extends { data: { ordre: number } }>(a: T, b: T) => a.data.ordre - b.data.ordre;

export const toutesLesPhotos = async () => (await getCollection('photos')).sort(parOrdre);
export const toutesLesVideos = async () => (await getCollection('videos')).sort(parOrdre);
export const photosDrone = async () => (await toutesLesPhotos()).filter((p) => p.data.categorie === 'Drone');

// « Corée du Sud » -> « coree-du-sud »
export const versSlug = (texte: string) =>
  texte.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export interface Album {
  lieu: string;
  slug: string;
  photos: CollectionEntry<'photos'>[];
  couverture: CollectionEntry<'photos'>;
}

// Univers Photo : un album par lieu, dans l'ordre de photos.yaml (photos « Drone » exclues).
// Couverture : la photo marquée « couverture: true », sinon la première « une: true », sinon la première.
export const tousLesAlbums = async (): Promise<Album[]> => {
  const parLieu = new Map<string, CollectionEntry<'photos'>[]>();
  for (const photo of (await toutesLesPhotos()).filter((p) => p.data.categorie === 'Photo')) {
    parLieu.set(photo.data.lieu, [...(parLieu.get(photo.data.lieu) ?? []), photo]);
  }
  return [...parLieu].map(([lieu, photos]) => ({
    lieu,
    slug: versSlug(lieu),
    photos,
    couverture: photos.find((p) => p.data.couverture) ?? photos.find((p) => p.data.une) ?? photos[0],
  }));
};
