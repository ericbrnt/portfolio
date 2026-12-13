// Icône d'onglet générée à partir de l'emblème (servie en /favicon.svg).
import { svgEmbleme } from '../data/logo';

export const GET = () =>
  new Response(svgEmbleme('#263438', 6), { headers: { 'Content-Type': 'image/svg+xml' } });
