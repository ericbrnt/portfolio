// Géométrie de l'emblème RICO : un diaphragme à six lames dans un cercle.
// Tout est calculé dans un repère de -50 à 50, centré sur 0.

const R = 46; // rayon du cercle extérieur
const r = 15; // rayon de l'hexagone central
const LAMES = 6;

type Point = [number, number];
const f = (n: number) => n.toFixed(2);

export function cheminsDiaphragme(): string[] {
  const sommets: Point[] = Array.from({ length: LAMES }, (_, k) => {
    const a = ((-90 + (360 / LAMES) * k) * Math.PI) / 180;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  return sommets.map((v, k) => {
    const w = sommets[(k + 1) % LAMES];
    // Direction du côté v -> w, prolongée au-delà de w jusqu'au cercle.
    const lg = Math.hypot(w[0] - v[0], w[1] - v[1]);
    const d: Point = [(w[0] - v[0]) / lg, (w[1] - v[1]) / lg];
    const b = w[0] * d[0] + w[1] * d[1];
    const t = -b + Math.sqrt(b * b - (w[0] ** 2 + w[1] ** 2 - R * R));
    const fin: Point = [w[0] + t * d[0], w[1] + t * d[1]];
    // Lame légèrement incurvée : point de contrôle décalé vers l'extérieur.
    const n: Point = [d[1], -d[0]];
    const c: Point = [w[0] + d[0] * t * 0.5 + n[0] * t * 0.16, w[1] + d[1] * t * 0.5 + n[1] * t * 0.16];
    return `M${f(v[0])} ${f(v[1])}L${f(w[0])} ${f(w[1])}Q${f(c[0])} ${f(c[1])} ${f(fin[0])} ${f(fin[1])}`;
  });
}

export const RAYON_CERCLE = R;

// Emblème complet en SVG autonome (icône d'onglet).
export function svgEmbleme(couleur: string, trait: number): string {
  const lames = cheminsDiaphragme().map((d) => `<path d="${d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100" fill="none" stroke="${couleur}" stroke-width="${trait}" stroke-linecap="round" stroke-linejoin="round"><circle r="${R}"/>${lames}</svg>`;
}
