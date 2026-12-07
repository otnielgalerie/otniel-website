import { pageMeta } from '../../lib/site';
import Page from '../../components/pages/Actualites';

export const metadata = pageMeta('/actualites', 'Actualités de la galerie', "Nouvelles œuvres, expositions et coulisses de l'atelier : toute l'actualité d'Otniel Galerie à Abidjan.");

export default function Route() {
  return <Page />;
}
