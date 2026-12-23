import HomeClient from "./HomeClient";
import { fallbackDevices, type Device } from "./devices/catalog";
import { createCatalogClient } from "@/lib/supabase/catalog-client";
import { createSharedProductsClient, productColumns, productDevice, sharedProductsConnection, type SharedProduct } from "@/lib/supabase/shared-products";

export const dynamic = "force-dynamic";

type DeviceRow = {
  slug: string;
  name: string;
  image_url: string;
  description: string;
  badge: string;
  price: number | string | null;
};

export default async function HomePage() {
  const connection = sharedProductsConnection();
  const shared = createSharedProductsClient();
  if (connection && shared) {
    const { data, error } = await shared.from("products")
      .select(productColumns).eq("is_active", true).order("sort_order");
    if (error) return <main dir="rtl">تعذر تحميل الأجهزة حاليًا. حاول مرة أخرى لاحقًا.</main>;
    return <HomeClient devices={((data ?? []) as SharedProduct[]).map(productDevice)} connection={connection} />;
  }
  const supabase = createCatalogClient();
  if (!supabase) return <HomeClient devices={fallbackDevices} />;

  const { data, error } = await supabase
    .from("devices")
    .select("slug, name, image_url, description, badge, price")
    .eq("is_visible", true)
    .order("sort_order", { ascending: true });

  const devices: Device[] = error
    ? fallbackDevices
    : ((data ?? []) as DeviceRow[]).map((device) => ({
        id: device.slug,
        name: device.name,
        image: device.image_url,
        description: device.description,
        badge: device.badge,
        price: device.price === null ? null : Number(device.price),
      }));

  return <HomeClient devices={devices} />;
}
