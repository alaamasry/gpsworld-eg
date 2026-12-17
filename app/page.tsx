import HomePageClient from "./HomePageClient";
import { getVisibleCatalogDevices } from "@/lib/supabase/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const devices = await getVisibleCatalogDevices();

  return <HomePageClient devices={devices} />;
}
