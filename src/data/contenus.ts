import { getCollection } from 'astro:content';

const parOrdre = <T extends { data: { ordre: number } }>(a: T, b: T) => a.data.ordre - b.data.ordre;

export const toutesLesPhotos = async () => (await getCollection('photos')).sort(parOrdre);
export const toutesLesVideos = async () => (await getCollection('videos')).sort(parOrdre);
