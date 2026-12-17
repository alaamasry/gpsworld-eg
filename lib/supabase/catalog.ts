import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { CatalogDevice } from "@/lib/catalog-types";

function requiredCatalogEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

const authOptions = {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
};

export function createCatalogPublicClient() {
  return createClient(
    requiredCatalogEnv("SUPABASE_CATALOG_URL"),
    requiredCatalogEnv("SUPABASE_CATALOG_PUBLISHABLE_KEY"),
    authOptions
  );
}

export function createCatalogAdminClient() {
  return createClient(
    requiredCatalogEnv("SUPABASE_CATALOG_URL"),
    requiredCatalogEnv("SUPABASE_CATALOG_SERVICE_ROLE_KEY"),
    authOptions
  );
}

export async function getVisibleCatalogDevices(): Promise<CatalogDevice[]> {
  const { data, error } = await createCatalogPublicClient()
    .from("devices")
    .select("id, slug, name, image_url, description, badge, price")
    .eq("is_visible", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("Visible catalog device query failed:", error.message);
    throw new Error("Unable to load visible devices from the catalog.", {
      cause: error,
    });
  }

  return data;
}

export async function getVisibleCatalogDeviceBySlug(
  slug: string
): Promise<CatalogDevice | null> {
  const { data, error } = await createCatalogPublicClient()
    .from("devices")
    .select("id, slug, name, image_url, description, badge, price")
    .eq("slug", slug)
    .eq("is_visible", true)
    .maybeSingle();

  if (error) {
    console.error("Catalog device detail query failed:", error.message);
    throw new Error("Unable to load the requested catalog device.", {
      cause: error,
    });
  }

  return data;
}
