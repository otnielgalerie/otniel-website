// Client Supabase de l'espace administrateur (session conservée dans le navigateur).
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config';

let client = null;
export function adminDb() {
  const url = SUPABASE_URL, key = SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'og-admin' } });
  return client;
}

// Envoie une photo dans le stockage « photos » et renvoie son adresse publique.
export async function uploadPhoto(file, folder) {
  const c = adminDb();
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = (folder || 'oeuvres') + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
  const { error } = await c.storage.from('photos').upload(path, file, { cacheControl: '31536000', upsert: false, contentType: file.type || undefined });
  if (error) throw error;
  return c.storage.from('photos').getPublicUrl(path).data.publicUrl;
}
