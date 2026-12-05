# Otniel Galerie — site web et boutique

Site de la galerie d'art Otniel Galerie (Abidjan), réalisé par **ZEMA Technologies**.

- **Next.js 15** (pages publiques + espace administrateur sur `/admin`)
- **Supabase** : œuvres, commandes, messages, rendez-vous, actualités, photos
- **Vercel** : hébergement

## Pages
| Adresse | Contenu |
| --- | --- |
| `/` | Accueil, carrousel 3D des œuvres, actualités |
| `/boutique` | Boutique (prix et statuts gérés depuis l'admin) |
| `/panier` | Sélection et envoi de la commande |
| `/artiste`, `/photographie`, `/actualites`, `/contact` | Pages de la galerie |
| `/admin` | Espace administrateur (connexion Supabase) |

## Mise en route
1. **Supabase** : ouvrir *SQL Editor*, coller `supabase/schema.sql`, remplacer `ADRESSE_EMAIL_ADMIN` par l'e-mail de l'administrateur, puis *Run*.
2. **Compte admin** : *Authentication › Users › Add user* avec ce même e-mail et un mot de passe.
3. **URL du site** : *Authentication › URL Configuration* : mettre l'adresse du site (ex. `https://otniel-website.vercel.app`) dans *Site URL* et `https://…/admin` dans *Redirect URLs* (pour « mot de passe oublié »).
4. **Vercel** : importer ce dépôt (l'adresse Supabase et la clé publique sont dans `lib/config.js`).

## Développement
```bash
npm install
cp .env.example .env.local
npm run dev
```

Les pages publiques sont générées à partir des maquettes du dossier `design/` :
`npm run convert` régénère `components/pages/` après modification d'une maquette.
