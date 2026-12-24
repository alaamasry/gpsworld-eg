"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createCatalogAdminClient } from "@/lib/supabase/catalog-admin";
import { sharedProductsConfigured } from "@/lib/supabase/shared-products";
import { authorizedProductsClient } from "@/lib/supabase/products-auth";

const ADMIN_EMAIL = "alaamasryali@gmail.com";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG_PATTERN = /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/;

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  if (user.email?.toLowerCase() !== ADMIN_EMAIL) {
    redirect("/");
  }
}

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function saveSharedProduct(formData: FormData) {
  const client = await authorizedProductsClient();
  if (!client) redirect("/admin/devices/login");

  const id = readText(formData, "id");
  const slug = readText(formData, "slug");
  const name = readText(formData, "name");
  const imageUrl = readText(formData, "image_url");
  const description = readText(formData, "description");
  const category = readText(formData, "category");
  const priceText = readText(formData, "annual_price");
  const lifetimeText = readText(formData, "lifetime_price");
  const price = priceText ? Number(priceText) : null;
  const lifetime = lifetimeText ? Number(lifetimeText) : null;
  const sortOrder = Number(readText(formData, "sort_order") || "0");
  const validImage = !imageUrl || /^\/images\/(?!.*\.\.)/.test(imageUrl) ||
    (() => {
      try {
        const url = new URL(imageUrl);
        return url.protocol === "https:" && url.origin === new URL(process.env.SUPABASE_PRODUCTS_URL!).origin &&
          url.pathname.startsWith("/storage/v1/object/public/product-images/");
      } catch { return false; }
    })();
  if ((id && !UUID_PATTERN.test(id)) || !SLUG_PATTERN.test(slug) || !name || name.length > 120 ||
      !validImage || description.length > 5000 || !["cars", "magnetic", "dashcam"].includes(category) ||
      [price, lifetime].some((value) => value !== null && (!Number.isFinite(value) || value < 0)) ||
      !Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 100000) {
    redirect("/admin/devices?result=invalid");
  }
  const values = {
    slug, name, image_url: imageUrl || null, description, category,
    annual_price: price, lifetime_price: lifetime,
    price_note: readText(formData, "price_note") || null,
    is_active: formData.get("is_visible") === "on",
    sort_order: sortOrder, updated_at: new Date().toISOString(),
  };
  const result = id
    ? await client.from("products").update(values).eq("id", id).select("id").maybeSingle()
    : await client.from("products").insert({ ...values, icon: "📍", short_description: "", features: [] });
  if (result.error) redirect("/admin/devices?result=error");
  if (id && !result.data) redirect("/admin/devices?result=missing");
  revalidatePath("/");
  revalidatePath("/admin/devices");
  redirect("/admin/devices?result=success");
}

export async function saveDevice(formData: FormData) {
  if (sharedProductsConfigured()) return saveSharedProduct(formData);
  await requireAdmin();

  const id = readText(formData, "id");
  const slug = readText(formData, "slug");
  const name = readText(formData, "name");
  const imageUrl = readText(formData, "image_url");
  const description = readText(formData, "description");
  const badge = readText(formData, "badge");
  const priceInput = readText(formData, "price");
  const sortOrderInput = readText(formData, "sort_order");
  const visible = formData.get("is_visible") === "on";

  const price = priceInput === "" ? null : Number(priceInput);
  const sortOrder = sortOrderInput === "" ? 0 : Number(sortOrderInput);

  if (
    (id && !UUID_PATTERN.test(id)) ||
    !SLUG_PATTERN.test(slug) ||
    !name ||
    name.length > 120 ||
    !imageUrl.startsWith("/images/") ||
    imageUrl.includes("..") ||
    imageUrl.length > 512 ||
    description.length > 5000 ||
    !badge ||
    badge.length > 40 ||
    (price !== null && (!Number.isFinite(price) || price < 0 || price > 9999999999.99)) ||
    !Number.isInteger(sortOrder) ||
    sortOrder < 0 ||
    sortOrder > 100000
  ) {
    redirect("/admin/devices?result=invalid");
  }

  const adminClient = createCatalogAdminClient();
  if (!adminClient) redirect("/admin/devices?result=setup");
  const values = {
    slug,
    name,
    image_url: imageUrl,
    description,
    badge,
    price,
    is_visible: visible,
    sort_order: sortOrder,
    updated_at: new Date().toISOString(),
  };

  const result = id
    ? await adminClient
        .from("devices")
        .update(values)
        .eq("id", id)
        .select("id")
        .maybeSingle()
    : await adminClient.from("devices").insert(values).select("id").maybeSingle();

  if (result.error) {
    redirect("/admin/devices?result=error");
  }

  if (id && !result.data) {
    redirect("/admin/devices?result=missing");
  }

  revalidatePath("/");
  revalidatePath("/devices");
  revalidatePath("/admin/devices");
  redirect("/admin/devices?result=success");
}
