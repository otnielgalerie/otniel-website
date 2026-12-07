import { pageMeta } from '../../lib/site';
import Page from '../../components/pages/Photographie';

export const metadata = pageMeta('/photographie', "Photographie — tirages d'art", "Bientôt chez Otniel Galerie : portraits, scènes de vie et paysages d'Abidjan en tirages d'art signés, et séances photo artistiques.");

export default function Route() {
  return <Page />;
}
