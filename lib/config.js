// Adresse du projet Supabase et clé publique (« publishable ») : elles sont faites
// pour être visibles dans le navigateur. Les variables d'environnement, si elles
// existent sur Vercel, ont la priorité.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qvtmpiydqpyoirqizvyh.supabase.co';
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_TgqtNQchHDzZ7HYpsDwqeQ_DIHzG6Pn';
