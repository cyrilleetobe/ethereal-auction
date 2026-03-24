import { createClient } from '@supabase/supabase-js';

// Configuration du client avec les variables d'environnement
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Hook personnalisé pour écouter les enchères en temps réel
 */
export const subscribeToBids = (auctionId: string, callback: (payload: any) => void) => {
  return supabase
    .channel(`auction-${auctionId}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'bids' }, callback)
    .subscribe();
};