// Fonctions partagées par les pages publiques : base Supabase + panier.
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL as URL, SUPABASE_ANON_KEY as KEY } from './config';

let client = null;
export function db() {
  if (!URL || !KEY) return null;
  if (!client) client = createClient(URL, KEY, { auth: { persistSession: false } });
  return client;
}

export const WHATSAPP = '2250584863213';
export const waLink = (text) => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA';

/* ---------- Œuvres ---------- */
let oeuvresCache = null;
export async function loadOeuvres() {
  const c = db();
  if (!c) return null;
  if (oeuvresCache) return oeuvresCache;
  const { data, error } = await c.from('oeuvres').select('*').order('ordre', { ascending: true });
  if (error) { console.warn('Œuvres indisponibles :', error.message); return null; }
  // Prix promotionnel : s'il est renseigné (> 0 et inférieur au prix), il devient le prix de vente
  // et l'ancien prix est gardé dans prix_avant pour être affiché barré.
  oeuvresCache = (data || []).map((r) => {
    const promo = Number(r.prix_promo) || 0;
    return promo > 0 && r.prix && promo < r.prix ? Object.assign({}, r, { prix: promo, prix_avant: r.prix }) : Object.assign({}, r, { prix_avant: null });
  });
  return oeuvresCache;
}

export async function loadActualites(limit) {
  const c = db();
  if (!c) return [];
  let q = c.from('actualites').select('*').eq('publie', true).order('date_evenement', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false });
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error) { console.warn('Actualités indisponibles :', error.message); return []; }
  return data || [];
}

export async function sendMessage(row) {
  const c = db();
  if (!c) return { ok: false };
  const { error } = await c.from('messages').insert(row);
  return { ok: !error, error };
}

export async function sendCommande(row) {
  const c = db();
  if (!c) return { ok: false };
  const { error } = await c.from('commandes').insert(row);
  return { ok: !error, error };
}

export async function joinWaitlist(row) {
  const c = db();
  if (!c) return { ok: false };
  const { error } = await c.from('liste_attente_photo').insert(row);
  return { ok: !error, error };
}

export function newRef() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return 'OG-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

/* ---------- Panier (enregistré dans le navigateur) ---------- */
const KEY_CART = 'og_panier';
export function getCart() {
  try { return JSON.parse(window.localStorage.getItem(KEY_CART) || '[]'); } catch (e) { return []; }
}
export function setCart(items) {
  try { window.localStorage.setItem(KEY_CART, JSON.stringify(items)); } catch (e) {}
  try { window.dispatchEvent(new Event('og-panier')); } catch (e) {}
}
export function track(e, data) {
  try { if (typeof window !== 'undefined' && window.ogTrack) window.ogTrack(e, data); } catch (err) {}
}
export function addToCart(item) {
  track('ajout', { o: item && item.id ? String(item.id) : undefined });
  const items = getCart();
  items.push(Object.assign({ k: Date.now() + Math.floor(Math.random() * 1000) }, item));
  setCart(items);
  return items;
}
export function onCart(fn) {
  const h = () => fn(getCart());
  window.addEventListener('og-panier', h);
  window.addEventListener('storage', h);
  return () => { window.removeEventListener('og-panier', h); window.removeEventListener('storage', h); };
}
