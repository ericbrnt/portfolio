// Allège les photos avant de les ajouter au site.
//   originaux/<lieu>/photo.jpg  ->  src/content/photos/<lieu>/photo.jpg
// 2500 px maximum, sans métadonnées (dont le GPS). Les photos déjà traitées sont ignorées.
import { access, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source = 'originaux';
const cible = 'src/content/photos';
const fichiers = (await readdir(source, { recursive: true })).filter((f) => /\.(jpe?g|png|tiff?)$/i.test(f));
let ajoutees = 0;

for (const fichier of fichiers) {
  const relatif = fichier.replaceAll('\\', '/').replace(/\.\w+$/, '').toLowerCase().replace(/\s+/g, '-');
  const sortie = `${cible}/${relatif}.jpg`;
  if (await access(sortie).then(() => true, () => false)) continue;
  await mkdir(path.dirname(sortie), { recursive: true });
  await sharp(path.join(source, fichier))
    .rotate()
    .resize(2500, 2500, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(sortie);
  ajoutees++;
  console.log(sortie);
}
console.log(`${ajoutees} photo(s) ajoutée(s).`);
