import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { load } from 'js-yaml';

// Lit un fichier YAML et garde l'ordre des lignes dans "ordre".
const yamlOrdonne = (chemin: string) =>
  file(chemin, {
    parser: (texte) =>
      Object.entries(load(texte) as Record<string, object>).map(([cle, ligne], ordre) => ({ ...ligne, id: cle, ordre })),
  });

const photos = defineCollection({
  loader: yamlOrdonne('src/content/photos.yaml'),
  schema: ({ image }) =>
    z.object({
      ordre: z.number(),
      fichier: image(),
      titre: z.string(),
      lieu: z.string(),
      categorie: z.enum(['Photo', 'Drone']).default('Photo'),
      une: z.boolean().default(false), // true : affichée sur l'accueil
      couverture: z.boolean().default(false), // true : vignette de l'album du lieu
    }),
});

const videos = defineCollection({
  loader: yamlOrdonne('src/content/videos.yaml'),
  schema: z.object({
    ordre: z.number(),
    youtube: z.string(),
    titre: z.string(),
    lieu: z.string(),
    categorie: z.enum(['Photo', 'Drone']).default('Drone'),
  }),
});

export const collections = { photos, videos };
