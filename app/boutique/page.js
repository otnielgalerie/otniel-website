import { pageMeta } from '../../lib/site';
import Page from '../../components/pages/Boutique';

export const metadata = pageMeta('/boutique', "Boutique — œuvres d'art africain à acheter", "Achetez en ligne les œuvres d'Otniel Galerie : statues-lampes porteuses, masques muraux, lampes en wax, lampadaires et mobilier bogolan. Pièces uniques faites main à Abidjan, règlement par Mobile Money.");

export default function Route() {
  return <Page />;
}
