import { pageMeta } from '../../lib/site';
import Page from '../../components/pages/Artiste';

export const metadata = pageMeta('/artiste', "L'artiste Sadia Guy Otniel", 'Découvrez Sadia Guy Otniel, artiste plasticien ivoirien : son parcours, son atelier à Abidjan et sa façon de transformer kente, wax et fibres naturelles en sculptures et luminaires.');

export default function Route() {
  return <Page />;
}
