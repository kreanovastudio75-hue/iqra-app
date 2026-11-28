// Connexion Supabase : comptes, sauvegarde de la progression, résultats d'exercices.
// Sans variables d'environnement, l'app fonctionne en mode local (progression sur l'appareil).
import { createClient, type SupabaseClient, type User, type AuthChangeEvent } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;
export const cloudEnabled = !!supabase;

function client(): SupabaseClient {
  if (!supabase) throw new Error('Supabase non configuré');
  return supabase;
}

export function onAuth(cb: (user: User | null, event: AuthChangeEvent | 'NONE') => void): () => void {
  if (!supabase) { cb(null, 'NONE'); return () => {}; }
  const { data } = supabase.auth.onAuthStateChange((event, session) => cb(session?.user ?? null, event));
  return () => data.subscription.unsubscribe();
}

export async function signIn(email: string, password: string) {
  const { error } = await client().auth.signInWithPassword({ email, password });
  if (error) throw error;
}

/** Renvoie true si l'utilisatrice doit confirmer son e-mail avant de se connecter. */
export async function signUp(email: string, password: string): Promise<boolean> {
  const { data, error } = await client().auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
  if (error) throw error;
  return !data.session;
}

export async function resetPassword(email: string) {
  const { error } = await client().auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
  if (error) throw error;
}

export async function updatePassword(password: string) {
  const { error } = await client().auth.updateUser({ password });
  if (error) throw error;
}

export async function signOut() {
  if (supabase) await supabase.auth.signOut();
}

export async function pullProgress(userId: string): Promise<{ data: any; updated_at: string } | null> {
  const { data, error } = await client().from('progress').select('data, updated_at').eq('user_id', userId).maybeSingle();
  if (error) throw error;
  return data;
}

let timer: ReturnType<typeof setTimeout> | undefined;
/** Sauvegarde la progression (regroupée toutes les 5 s par défaut pour limiter les écritures). */
export function pushProgress(userId: string, progress: any, delay = 5000): Promise<void> {
  if (!supabase) return Promise.resolve();
  if (timer) clearTimeout(timer);
  return new Promise((resolve) => {
    timer = setTimeout(async () => {
      const { error } = await client().from('progress').upsert({ user_id: userId, data: progress, updated_at: new Date().toISOString() });
      if (error) console.warn('Sauvegarde Supabase échouée', error.message);
      resolve();
    }, delay);
  });
}

export interface ResultRow {
  kind: 'quiz' | 'writing';
  lesson_id: string | null;
  level: number | null;
  title: string;
  score: number;
  correct: number;
  total: number;
  xp: number;
}

export async function logResult(row: ResultRow) {
  if (!supabase) return;
  const { error } = await supabase.from('exercise_results').insert(row);
  if (error) console.warn('Enregistrement du résultat échoué', error.message);
}

const FR: [RegExp, string][] = [
  [/invalid login credentials/i, 'E-mail ou mot de passe incorrect.'],
  [/user already registered/i, 'Un compte existe déjà avec cet e-mail.'],
  [/password should be at least/i, 'Le mot de passe doit contenir au moins 6 caractères.'],
  [/email not confirmed/i, 'Confirme ton e-mail avant de te connecter (vérifie tes spams).'],
  [/unable to validate email|invalid email/i, 'Adresse e-mail invalide.'],
  [/rate limit|too many/i, 'Trop de tentatives. Réessaie dans quelques minutes.'],
  [/failed to fetch|network/i, 'Pas de connexion internet.'],
];
export function authError(e: unknown): string {
  const msg = (e as any)?.message ? String((e as any).message) : String(e);
  const hit = FR.find(([rx]) => rx.test(msg));
  return hit ? hit[1] : msg;
}
