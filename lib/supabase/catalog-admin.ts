import "server-only";

import { createClient } from "@supabase/supabase-js";

export function createCatalogAdminClient() {
  const supabaseUrl = process.env.SUPABASE_CATALOG_URL;
  const serviceRoleKey = process.env.SUPABASE_CATALOG_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) return null;

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
