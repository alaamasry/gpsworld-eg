"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

export default function CatalogUpdates({ connection }: { connection: { url: string; key: string } }) {
  const router = useRouter();
  const { url, key } = connection;

  useEffect(() => {
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const channel = client.channel("website-product-catalog")
      .on("postgres_changes", { event: "*", schema: "public", table: "products" }, refresh)
      .subscribe((status) => { if (status === "SUBSCRIBED") refresh(); });
    // Refresh after returning to the page and recover missed realtime events.
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      void client.removeChannel(channel);
    };
  }, [url, key, router]);

  return null;
}
