import { pageMeta } from '../../lib/site';
import Page from '../../components/pages/Contact';

export const metadata = pageMeta('/contact', 'Contact et rendez-vous', "Contactez Otniel Galerie à Abidjan : achat d'une œuvre, commande sur mesure ou visite sur rendez-vous. Téléphone et WhatsApp +225 05 84 86 32 13.");

export default function Route() {
  return <Page />;
}
