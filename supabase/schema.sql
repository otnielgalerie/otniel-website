-- =====================================================================
-- Otniel Galerie — schéma de la base Supabase
-- À coller UNE SEULE FOIS dans Supabase › SQL Editor › New query › Run.
-- Le script peut être relancé sans danger (il ne recrée que ce qui manque).
-- =====================================================================

-- 1. Administrateurs ----------------------------------------------------
create table if not exists public.admins (
  email text primary key,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- 2. Œuvres --------------------------------------------------------------
create table if not exists public.oeuvres (
  id text primary key,
  nom text not null,
  categorie text not null default 'lamp' check (categorie in ('lamp','sculpt','mask','fig','floor','meuble')),
  categorie_label text,
  badge text default 'Pièce unique',
  prix integer check (prix is null or prix >= 0),
  dimensions text,
  description text,
  image_url text,
  statut text not null default 'disponible' check (statut in ('disponible','reservee','vendue')),
  visible boolean not null default true,
  accueil boolean not null default false,
  piece_maitresse boolean not null default false,
  ordre integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Commandes ---------------------------------------------------------
create table if not exists public.commandes (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null default ('OG-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(md5(random()::text), 1, 4))),
  client_nom text not null check (char_length(client_nom) between 2 and 120),
  client_tel text not null check (char_length(client_tel) between 6 and 30),
  client_email text check (client_email is null or char_length(client_email) <= 160),
  commune text check (commune is null or char_length(commune) <= 80),
  adresse text check (adresse is null or char_length(adresse) <= 300),
  livraison text not null default 'home' check (livraison in ('home','pickup')),
  paiement text check (paiement is null or char_length(paiement) <= 40),
  articles jsonb not null default '[]'::jsonb,
  total_connu integer not null default 0,
  note text check (note is null or char_length(note) <= 1000),
  statut text not null default 'nouvelle' check (statut in ('nouvelle','payee','prep','livree','annulee')),
  created_at timestamptz not null default now()
);

-- 4. Messages du formulaire de contact --------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(nom) between 2 and 120),
  tel text not null check (char_length(tel) between 6 and 30),
  email text check (email is null or char_length(email) <= 160),
  objet text check (objet is null or char_length(objet) <= 80),
  message text not null check (char_length(message) between 1 and 4000),
  lu boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Rendez-vous (saisis par l'administrateur) -------------------------
create table if not exists public.rendez_vous (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  tel text,
  date_rdv date not null,
  heure text,
  motif text,
  confirme boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Actualités --------------------------------------------------------
create table if not exists public.actualites (
  id uuid primary key default gen_random_uuid(),
  titre text not null,
  date_evenement date,
  texte text not null,
  image_url text,
  publie boolean not null default true,
  created_at timestamptz not null default now()
);

-- 7. Liste d'attente « Photographie » ---------------------------------
create table if not exists public.liste_attente_photo (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(nom) between 2 and 120),
  tel text not null check (char_length(tel) between 6 and 30),
  interet text check (interet is null or char_length(interet) <= 80),
  created_at timestamptz not null default now()
);

-- 8. Sécurité (Row Level Security) -------------------------------------
alter table public.admins enable row level security;
alter table public.oeuvres enable row level security;
alter table public.commandes enable row level security;
alter table public.messages enable row level security;
alter table public.rendez_vous enable row level security;
alter table public.actualites enable row level security;
alter table public.liste_attente_photo enable row level security;

drop policy if exists "admins: lecture admin" on public.admins;
create policy "admins: lecture admin" on public.admins for select using (public.is_admin());

drop policy if exists "oeuvres: lecture publique" on public.oeuvres;
create policy "oeuvres: lecture publique" on public.oeuvres for select using (visible or public.is_admin());
drop policy if exists "oeuvres: gestion admin" on public.oeuvres;
create policy "oeuvres: gestion admin" on public.oeuvres for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "actualites: lecture publique" on public.actualites;
create policy "actualites: lecture publique" on public.actualites for select using (publie or public.is_admin());
drop policy if exists "actualites: gestion admin" on public.actualites;
create policy "actualites: gestion admin" on public.actualites for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "commandes: creation publique" on public.commandes;
create policy "commandes: creation publique" on public.commandes for insert with check (statut = 'nouvelle');
drop policy if exists "commandes: gestion admin" on public.commandes;
create policy "commandes: gestion admin" on public.commandes for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "messages: creation publique" on public.messages;
create policy "messages: creation publique" on public.messages for insert with check (lu = false);
drop policy if exists "messages: gestion admin" on public.messages;
create policy "messages: gestion admin" on public.messages for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "attente: creation publique" on public.liste_attente_photo;
create policy "attente: creation publique" on public.liste_attente_photo for insert with check (true);
drop policy if exists "attente: gestion admin" on public.liste_attente_photo;
create policy "attente: gestion admin" on public.liste_attente_photo for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "rdv: gestion admin" on public.rendez_vous;
create policy "rdv: gestion admin" on public.rendez_vous for all using (public.is_admin()) with check (public.is_admin());

-- 9. Stockage des photos (bucket public « photos ») ---------------------
insert into storage.buckets (id, name, public) values ('photos', 'photos', true)
on conflict (id) do nothing;

drop policy if exists "photos: lecture publique" on storage.objects;
create policy "photos: lecture publique" on storage.objects for select using (bucket_id = 'photos');
drop policy if exists "photos: ajout admin" on storage.objects;
create policy "photos: ajout admin" on storage.objects for insert with check (bucket_id = 'photos' and public.is_admin());
drop policy if exists "photos: modif admin" on storage.objects;
create policy "photos: modif admin" on storage.objects for update using (bucket_id = 'photos' and public.is_admin());
drop policy if exists "photos: suppression admin" on storage.objects;
create policy "photos: suppression admin" on storage.objects for delete using (bucket_id = 'photos' and public.is_admin());

-- 10. Les 24 œuvres actuelles de la boutique ---------------------------
insert into public.oeuvres (id, nom, categorie, categorie_label, badge, prix, dimensions, description, image_url, accueil, piece_maitresse, ordre) values
('l1', 'Lampe Spirales', 'lamp', 'Lampe de table', 'Édition limitée', null, null, 'Des spirales noires sur un wax solaire : allumée, la lampe dessine ses volutes sur les murs.', '/img/0e3a31230c1c48673f7bdf76d942dfdd', false, false, 1),
('s1', 'Porteuse bogolan', 'sculpt', 'Statue-lampe', 'Pièce unique', 180000, 'Hauteur 1,75 m', 'Taille cerclée de corde, collier de cauris, panier porté à l’épaule : elle illumine la pièce comme elle porterait le marché.', '/img/fe0e50488964181a366a3cf79304283a', true, true, 2),
('m1', 'Grand masque aux cils de fibre', 'mask', 'Masque mural', 'Pièce unique', null, null, 'Un visage monumental aux yeux clos, souligné d’un seul cil de fibre : le calme d’une méditation, à l’échelle d’un mur.', '/img/b4e51087f319d666d425d7f71d062409', true, false, 3),
('l2', 'Lampe Gazette', 'lamp', 'Lampe de table', 'Édition limitée', null, null, 'Un tissu imprimé de gros titres et de colonnes : la lampe qui raconte des histoires.', '/img/f9590f07356281fbe78cac5b84ffad95', false, false, 4),
('s2', 'Porteuse aux deux paniers', 'sculpt', 'Statue-lampe', 'Pièce unique', null, null, 'Deux paniers déployés comme des ailes, une robe teinte à la main : la plus aérienne des porteuses.', '/img/e8ec621901da3f91cb28b83298dcf270', true, false, 5),
('m2', 'Masque aux signes blancs', 'mask', 'Masque mural', 'Pièce unique', 110000, '50 × 120 cm', 'Des signes blancs tracés d’un seul geste, des textures pointillées : un visage qui se lit comme une écriture.', '/img/d6810a9a1b3f7f08830bb7e76edccc3e', true, false, 6),
('f1', 'Trio des porteuses', 'fig', 'Figurines murales', 'Édition limitée', 120000, 'Longueur 1,03 m', 'Trois femmes, trois couleurs, une même marche. Un hommage aux porteuses qui font vivre les marchés.', '/img/8cbdfd22f4d7b98b4fa57cc1e5b08afe', true, true, 7),
('l3', 'Lampe Hibiscus', 'lamp', 'Lampe de table', 'Édition limitée', null, null, 'De grandes fleurs rouges et or qui s’embrasent à l’allumage.', '/img/64a72f7d65d7c528965f7f10c0d143a4', true, false, 8),
('s3', 'Porteuse kente au panier', 'sculpt', 'Statue-lampe', 'Pièce unique', null, null, 'Le kente aux couleurs vives drape une silhouette élancée ; le panier devient source de lumière.', '/img/643c5df7f5ccc637eea75c225cab07fa', true, false, 9),
('m3', 'Masque bleu fleuri', 'mask', 'Masque mural', 'Pièce unique', 110000, '55 × 120 cm', 'Un visage serein aux yeux clos, d’où éclosent feuilles et fleurs : la nature qui pousse dans le rêve.', '/img/7a499a64cb372919ac8d8506c1791736', true, true, 10),
('l4', 'Lampe Liane', 'lamp', 'Lampe de table', 'Édition limitée', null, null, 'Une liane qui grimpe sur un tissu doré : une lumière douce de fin d’après-midi.', '/img/3df0eaf2464d4b501345fd55da68adf1', false, false, 11),
('m4', 'Visage en aplats', 'mask', 'Relief mural', 'Pièce unique', 80000, '1,10 m × 80 cm', 'Le masque réinventé en aplats de couleurs franches : la tradition passée au filtre du design contemporain.', '/img/3bc0cc2f45f1c4c322d913975a6fbb06', true, false, 12),
('t1', 'Table basse Galet', 'meuble', 'Table basse', 'Sur commande', 30000, null, 'Une forme organique, polie comme un galet de lagune, habillée du pagne qui signe chaque pièce de l’atelier.', '/img/c7880ccad6a8b0c01df5be00be358485', false, false, 13),
('d1', 'Lampadaire Silhouette', 'floor', 'Lampadaire', 'Sur commande', null, null, 'Une femme drapée de suédine porte la lumière comme une couronne : sculpture le jour, lampadaire le soir.', '/img/9f8321c42d618a7218c9f6fcdf106014', true, true, 14),
('s4', 'Porteuse kente lumineuse', 'sculpt', 'Statue-lampe', 'Pièce unique', null, null, 'Posée près d’une fenêtre, elle réchauffe le salon d’une lumière dorée.', '/img/6e8f0c611f0f5cad548284120a2c01e3', false, false, 15),
('l5', 'Lampe Mosaïque', 'lamp', 'Lampe de table', 'Édition limitée', 15000, 'Hauteur 45 cm', 'Un wax aux motifs géométriques qui s’allume comme un vitrail.', '/img/a30d95e86bbbeb981a8c03c787f53e05', false, false, 16),
('d2', 'Lampadaire Frange de jute', 'floor', 'Lampadaire', 'Sur commande', null, null, 'Un chapeau de jute frangé qui filtre la lumière comme une paillote.', '/img/55ef03a646d16635e5bd46b3a40f79ab', false, false, 17),
('s5', 'Porteuse à la calebasse', 'sculpt', 'Statue', 'Pièce unique', null, null, 'Rayures noir et blanc, calebasse dorée : la plus graphique des porteuses.', '/img/3c1ea76d8059b3dc47f7e0eb49f1f01b', false, false, 18),
('t2', 'Pouf-table bogolan', 'meuble', 'Pouf-table', 'Sur commande', 30000, null, 'Pouf ou table d’appoint : un plateau de bois posé sur un coussin de bogolan.', '/img/1cc500e71363260529deff1fef534763', false, false, 19),
('l6', 'Lampe Grains', 'lamp', 'Lampe de table', 'Édition limitée', 15000, null, 'Des grains orangés sur un wax prune : une lumière chaude et profonde.', '/img/fd347ad756e5b6bf984934fbd8671bb7', false, false, 20),
('s6', 'Porteuse en jute', 'sculpt', 'Statue-lampe', 'Pièce unique', null, null, 'Toute de jute vêtue, elle tient un panier qui s’illumine de l’intérieur.', '/img/c547bb43f78aefd8825004256a36ee10', false, false, 21),
('s7', 'Porteuse kente arc-en-ciel', 'sculpt', 'Statue-lampe', 'Pièce unique', null, null, 'Un kente aux rayures arc-en-ciel et un panier tressé : la fête des couleurs.', '/img/a6b0420b2adc7db355bd11b4382a19ed', false, false, 22),
('t3', 'Porte-plante trépied', 'meuble', 'Déco', 'Sur commande', null, null, 'Un cache-pot à claire-voie perché sur trois pieds : la plante devient sculpture.', '/img/284835f6ffaa159ccac1a71396a17985', false, false, 23),
('s8', 'Porteuse kente aux pièces d’or', 'sculpt', 'Statue-lampe', 'Pièce unique', null, null, 'Corsage brodé de pièces d’or, panier lumineux : une reine du marché.', '/img/32290afb1f97ff248fde7ad030ab15c9', false, false, 24)
on conflict (id) do nothing;

-- 11. Compte administrateur -------------------------------------------
-- Remplacez l'adresse ci-dessous par l'e-mail du compte admin, puis créez
-- ce compte dans Supabase › Authentication › Users › Add user.
insert into public.admins (email) values ('otnielgalerie@proton.me') on conflict do nothing;

-- Droits d'accès des rôles API (nécessaires en plus des politiques RLS)
grant usage on schema public to anon, authenticated;
grant select on public.oeuvres, public.actualites to anon, authenticated;
grant insert on public.commandes, public.messages, public.liste_attente_photo to anon, authenticated;
grant select, insert, update, delete on public.oeuvres, public.commandes, public.messages, public.rendez_vous, public.actualites, public.liste_attente_photo, public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- Paiement en ligne SasPay (ajout du 12/12/2026)
alter table public.commandes add column if not exists paiement_statut text
  check (paiement_statut is null or paiement_statut in ('en_attente','payee','echouee','annulee'));
alter table public.commandes add column if not exists saspay_session_id text;
alter table public.commandes add column if not exists saspay_transaction_id text;
alter table public.commandes add column if not exists paye_le timestamptz;

-- Une commande créée depuis le navigateur ne peut jamais se déclarer « payée » :
-- seul le serveur (clé service_role), après vérification auprès de SasPay, le peut.
create or replace function public.commandes_insert_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(auth.role(), 'anon') <> 'service_role' then
    new.statut := 'nouvelle';
    new.paiement_statut := null;
    new.saspay_session_id := null;
    new.saspay_transaction_id := null;
    new.paye_le := null;
  end if;
  return new;
end $$;
drop trigger if exists commandes_insert_guard on public.commandes;
create trigger commandes_insert_guard before insert on public.commandes
  for each row execute function public.commandes_insert_guard();

-- Droits du rôle serveur (clé service_role / secret, utilisée par le paiement SasPay)
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
-- Statistiques de visite (anonymes) — Otniel Galerie
create table if not exists public.visites (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  sid text not null,
  evt text not null default 'page',
  page text,
  oeuvre_id text,
  canal text,
  pays text,
  ville text,
  appareil text,
  duree integer
);
create index if not exists visites_created_at_idx on public.visites (created_at);
create index if not exists visites_sid_idx on public.visites (sid);
alter table public.visites enable row level security;
drop policy if exists visites_admin_select on public.visites;
create policy visites_admin_select on public.visites for select to authenticated using (public.is_admin());
drop policy if exists visites_admin_delete on public.visites;
create policy visites_admin_delete on public.visites for delete to authenticated using (public.is_admin());
grant select, delete on public.visites to authenticated;
grant all on public.visites to service_role;

create or replace function public.stats_visites(p_jours integer default 30)
returns json language plpgsql security definer set search_path = public as $$
declare
  d0 timestamptz := now() - make_interval(days => greatest(1, least(p_jours, 366)));
  d1 timestamptz := now() - make_interval(days => 2 * greatest(1, least(p_jours, 366)));
  res json;
begin
  if not public.is_admin() then raise exception 'acces refuse'; end if;
  with v as (select * from visites where created_at >= d0),
  vp as (select * from visites where created_at >= d1 and created_at < d0),
  sess as (select sid, min(canal) canal, min(pays) pays, min(ville) ville, min(appareil) appareil,
                  count(*) filter (where evt = 'page') pages, coalesce(sum(duree) filter (where evt = 'duree'), 0) duree
           from v group by sid having count(*) filter (where evt = 'page') > 0)
  select json_build_object(
    'jours', p_jours,
    'visiteurs', (select count(*) from sess),
    'pages_vues', (select count(*) from v where evt = 'page'),
    'duree_moy', (select coalesce(round(avg(least(duree, 3600))), 0) from sess),
    'pages_par_visite', (select coalesce(round(avg(pages)::numeric, 1), 0) from sess),
    'rebond', (select coalesce(round(100.0 * count(*) filter (where pages = 1) / nullif(count(*), 0)), 0) from sess),
    'visiteurs_prec', (select count(distinct sid) from vp where evt = 'page'),
    'pages_vues_prec', (select count(*) from vp where evt = 'page'),
    'en_ligne', (select count(distinct sid) from visites where created_at >= now() - interval '5 minutes'),
    'jours_serie', (select coalesce(json_agg(x order by x.jour), '[]') from (
        select to_char(g::date, 'YYYY-MM-DD') jour,
               (select count(distinct sid) from v where evt = 'page' and created_at::date = g::date) visiteurs,
               (select count(*) from v where evt = 'page' and created_at::date = g::date) pages
        from generate_series(d0::date, now()::date, interval '1 day') g) x),
    'canaux', (select coalesce(json_agg(x order by x.n desc), '[]') from (select coalesce(canal, 'Direct') nom, count(*) n from sess group by 1) x),
    'pays', (select coalesce(json_agg(x order by x.n desc), '[]') from (select coalesce(pays, '??') code, count(*) n from sess group by 1 order by 2 desc limit 12) x),
    'villes', (select coalesce(json_agg(x order by x.n desc), '[]') from (select ville nom, min(pays) pays, count(*) n from sess where ville is not null group by 1 order by 3 desc limit 8) x),
    'appareils', (select coalesce(json_agg(x order by x.n desc), '[]') from (select coalesce(appareil, 'Autre') nom, count(*) n from sess group by 1) x),
    'top_pages', (select coalesce(json_agg(x order by x.n desc), '[]') from (select page, count(*) n, count(distinct sid) u from v where evt = 'page' group by 1 order by 2 desc limit 10) x),
    'top_oeuvres', (select coalesce(json_agg(x order by x.n desc), '[]') from (
        select oeuvre_id id, count(*) filter (where evt = 'oeuvre') n, count(*) filter (where evt = 'ajout') ajouts
        from v where oeuvre_id is not null and evt in ('oeuvre', 'ajout') group by 1 order by 2 desc, 3 desc limit 10) x),
    'entonnoir', json_build_object(
        'visite', (select count(*) from sess),
        'oeuvre', (select count(distinct sid) from v where evt = 'oeuvre'),
        'acheter', (select count(distinct sid) from v where evt = 'acheter'),
        'ajout', (select count(distinct sid) from v where evt = 'ajout'),
        'panier', (select count(distinct sid) from v where evt = 'page' and page = '/panier'),
        'commande', (select count(distinct sid) from v where evt = 'commande'),
        'paye', (select count(distinct sid) from v where evt = 'paye'))
  ) into res;
  return res;
end $$;
revoke all on function public.stats_visites(integer) from public, anon;
grant execute on function public.stats_visites(integer) to authenticated;

-- Comptes collaborateurs (créés depuis l'admin par le propriétaire)
alter table public.admins add column if not exists nom text;
alter table public.admins add column if not exists role text not null default 'collaborateur';
update public.admins set role = 'proprietaire', nom = coalesce(nom, 'Sadia Guy Otniel') where email = 'otnielgalerie@proton.me';

-- Prix promotionnel (0 ou vide = pas de promotion)
alter table public.oeuvres add column if not exists prix_promo integer check (prix_promo is null or prix_promo > 0);
