import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { sharedProductsConnection } from "./shared-products";

export async function createProductsAuthClient() {
  const connection = sharedProductsConnection();
  if (!connection) return null;
  const store = await cookies();
  return createServerClient(connection.url, connection.key, {
    cookieOptions: { name: "gps-products-auth" },
    cookies: {
      getAll: () => store.getAll(),
      setAll(values) {
        try {
          values.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server components cannot set cookies. The proxy refreshes them.
        }
      },
    },
  });
}

export async function authorizedProductsClient() {
  const client = await createProductsAuthClient();
  if (!client) return null;
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) return null;
  const { data: admin, error: adminError } = await client.from("admin_users")
    .select("user_id").eq("user_id", user.id).maybeSingle();
  return !adminError && admin ? client : null;
}
