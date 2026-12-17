"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createCatalogAdminClient } from "@/lib/supabase/catalog";

const ADMIN_EMAIL = "alaamasryali@gmail.com";
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PRICE_PATTERN = /^\d{1,10}(?:\.\d{1,2})?$/;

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

function getText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function parsePrice(value: string): number | null | undefined {
  if (value === "") {
    return null;
  }

  if (!PRICE_PATTERN.test(value)) {
    return undefined;
  }

  const price = Number(value);
  return Number.isFinite(price) ? price : undefined;
}

function getPrice(formData: FormData, name: string) {
  const value = formData.get(name);

  if (value === null) {
    return null;
  }

  return typeof value === "string" ? parsePrice(value.trim()) : undefined;
}

function revalidateCatalog() {
  revalidatePath("/");
  revalidatePath("/admin/devices");
}

export async function addDevice(formData: FormData) {
  await requireAdmin();

  const slug = getText(formData, "slug").toLowerCase();
  const name = getText(formData, "name");
  const price = getPrice(formData, "price");

  if (
    !SLUG_PATTERN.test(slug) ||
    slug.length > 120 ||
    !name ||
    price === undefined
  ) {
    redirect("/admin/devices?result=invalid");
  }

  const adminClient = createCatalogAdminClient();
  const { data: lastDevice, error: sortError } = await adminClient
    .from("devices")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (sortError) {
    console.error("Could not determine catalog sort order:", sortError.message);
    redirect("/admin/devices?result=error");
  }

  const now = new Date().toISOString();
  const { error } = await adminClient.from("devices").insert({
    id: randomUUID(),
    slug,
    name,
    image_url: getText(formData, "image_url"),
    description: getText(formData, "description"),
    badge: getText(formData, "badge"),
    price,
    is_visible: getText(formData, "is_visible") === "on",
    sort_order: (lastDevice?.sort_order ?? -1) + 1,
    created_at: now,
    updated_at: now,
  });

  if (error) {
    console.error("Catalog device creation failed:", error.message);
    redirect("/admin/devices?result=error");
  }

  revalidateCatalog();
  redirect("/admin/devices?result=added");
}

export async function updateDevicePrice(formData: FormData) {
  await requireAdmin();

  const id = getText(formData, "id");
  const price = getPrice(formData, "price");

  if (!UUID_PATTERN.test(id) || price === undefined) {
    redirect("/admin/devices?result=invalid");
  }

  const { data, error } = await createCatalogAdminClient()
    .from("devices")
    .update({ price, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Catalog price update failed:", error.message);
    redirect("/admin/devices?result=error");
  }

  if (!data) {
    redirect("/admin/devices?result=changed");
  }

  revalidateCatalog();
  redirect("/admin/devices?result=price-updated");
}

export async function updateDeviceVisibility(formData: FormData) {
  await requireAdmin();

  const id = getText(formData, "id");
  const visibility = getText(formData, "is_visible");

  if (
    !UUID_PATTERN.test(id) ||
    (visibility !== "true" && visibility !== "false")
  ) {
    redirect("/admin/devices?result=invalid");
  }

  const { data, error } = await createCatalogAdminClient()
    .from("devices")
    .update({
      is_visible: visibility === "true",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Catalog visibility update failed:", error.message);
    redirect("/admin/devices?result=error");
  }

  if (!data) {
    redirect("/admin/devices?result=changed");
  }

  revalidateCatalog();
  redirect("/admin/devices?result=visibility-updated");
}
