# RICO · Portfolio photo & drone

Site vitrine statique en deux univers : **Photo** (dossiers par lieu) et **FPV** (vidéos et vues de drone, en thème sombre), plus prestations, tarifs et demande de devis.

Construit avec [Astro](https://astro.build) : pas de base de données ni de back-office, les contenus sont des fichiers du dépôt.

## Prérequis

- [Node.js](https://nodejs.org) 22.23 ou plus récent

## Lancer le site en local

```sh
npm install      # une seule fois
npm run dev      # http://localhost:4321
```

`npm run build` produit le site final dans `dist/`, et `npm run preview` permet de le consulter.

## Ajouter du contenu

### Une photo

1. Déposer l'original dans `originaux/<lieu>/` (dossier non versionné).
2. Lancer `npm run photos`. Le script crée une copie allégée dans `src/content/photos/<lieu>/` : 2500 px au plus, sans métadonnées (le GPS compris).
3. Ajouter une ligne dans `src/content/photos.yaml` :

   ```yaml
   mon-id: { fichier: ./photos/<lieu>/dsc01234.jpg, titre: "Titre", lieu: "Lieu", categorie: Drone, une: true }
   ```

   Dans l'univers Photo, les photos d'un même `lieu` forment un dossier (`/photo/<lieu>`), créé automatiquement.
   Une photo `categorie: Drone` va à la place dans l'univers FPV (`/fpv`).
   `couverture: true` choisit la vignette du dossier. Sinon, c'est la première photo `une`, ou à défaut la première du lieu.
   `une: true` affiche aussi la photo sur l'accueil.
   L'ordre des lignes donne l'ordre d'affichage.

Le site génère lui-même les versions WebP adaptées au mobile et au bureau.

### Une vidéo YouTube

Ajouter une ligne dans `src/content/videos.yaml` :

```yaml
mon-id: { youtube: SqtQV5401hI, titre: "Titre", lieu: "Lieu" }
```

`youtube` est ce qui suit `youtu.be/` dans le lien de partage (une vidéo non répertoriée convient).
Les vidéos s'affichent dans l'univers FPV (`/fpv`). La première est mise à la une.
YouTube n'est chargé qu'au clic du visiteur.

### La vidéo de fond de l'accueil

```sh
npm run video -- "E:/chemin/video.mp4" 58 16   # début et durée en secondes
```

Cette vidéo sert de fond à la porte FPV de l'accueil. Le script crée `public/video/fond.mp4`, un extrait muet et compressé, et `public/video/fond.jpg`, l'image affichée pendant le chargement.

### Un nouvel onglet

Créer un fichier Markdown dans `src/pages/`, par exemple `src/pages/faq.md` :

```md
---
layout: ../layouts/Markdown.astro
title: FAQ
ordre: 7
---

Contenu de la page…
```

L'onglet apparaît dans le menu, à la position donnée par `ordre`.

## Organisation

| Emplacement | Contenu |
| --- | --- |
| `src/data/site.ts` | Nom, textes de l'accueil, textes des univers Photo et FPV |
| `src/data/lieux.ts` | Coordonnées affichées sous chaque dossier photo |
| `src/content/` | Photos, `photos.yaml`, `videos.yaml` |
| `src/pages/` | Une page par onglet |
| `src/components/`, `src/layouts/` | Menu, galerie, lecteur vidéo, mise en page |
| `src/styles/global.css` | Couleurs et typographie |
| `scripts/` | Préparation des photos et de la vidéo de fond |
| `public/` | Fichiers servis tels quels (vidéo de fond) |
