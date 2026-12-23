import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { Device } from "@/app/devices/catalog";

export type SharedProduct = {
  id: string;
  slug: string | null;
  name: string;
  category: string | null;
  description: string | null;
  image_url: string | null;
  price: number | null;
  annual_price: number | null;
  lifetime_price: number | null;
  price_note: string | null;
  is_active: boolean;
  sort_order: number;
};

export const productColumns = "id,slug,name,category,description,image_url,price,annual_price,lifetime_price,price_note,is_active,sort_order";

export function sharedProductsConfigured() {
  return Boolean(process.env.SUPABASE_PRODUCTS_URL && process.env.SUPABASE_PRODUCTS_PUBLISHABLE_KEY);
}

export function sharedProductsConnection() {
  if (!sharedProductsConfigured()) return null;
  return {
    url: process.env.SUPABASE_PRODUCTS_URL!,
    key: process.env.SUPABASE_PRODUCTS_PUBLISHABLE_KEY!,
  };
}

export function createSharedProductsClient(admin = false) {
  const connection = sharedProductsConnection();
  const key = admin ? process.env.SUPABASE_PRODUCTS_SERVICE_ROLE_KEY : connection?.key;
  if (!connection || !key) return null;
  return createClient(connection.url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

export function productDevice(product: SharedProduct): Device {
  return {
    id: product.id,
    href: "/catalog/" + product.id,
    name: product.name,
    image: product.image_url || "/images/logo-gps-world-egypt.png",
    description: product.description || "",
    badge: "متوفر",
    price: product.annual_price,
  };
}
