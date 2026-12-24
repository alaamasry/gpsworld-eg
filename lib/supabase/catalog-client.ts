import "server-only";

import { createClient } from "@supabase/supabase-js";

export function createCatalogClient() {
  const url = process.env.SUPABASE_CATALOG_URL;
  const key = process.env.SUPABASE_CATALOG_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}
