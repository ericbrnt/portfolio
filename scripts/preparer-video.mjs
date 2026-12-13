// Prépare la vidéo de fond de l'accueil : extrait court, muet, compressé.
//   npm run video -- "<fichier source>" [début en s] [durée en s]
// Résultat : public/video/fond.mp4 et fond.jpg (image affichée pendant le chargement)
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import ffmpeg from 'ffmpeg-static';

const [source, debut = '0', duree = '15'] = process.argv.slice(2);
if (!source) {
  console.error('Usage : npm run video -- "<fichier source>" [début en s] [durée en s]');
  process.exit(1);
}
const sortie = 'public/video/fond.mp4';
mkdirSync('public/video', { recursive: true });
execFileSync(ffmpeg, [
  '-v', 'error', '-y',
  '-ss', debut, '-t', duree, '-i', source,
  '-an', // sans son
  '-vf', "scale='min(1280,iw)':-2,fps=25",
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '32', '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart', // lecture avant la fin du téléchargement
  '-map_metadata', '-1',
  sortie,
], { stdio: 'inherit' });
execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', sortie, '-frames:v', '1', '-q:v', '4', 'public/video/fond.jpg']);
console.log(`${sortie} : ${(statSync(sortie).size / 1e6).toFixed(1)} Mo`);
