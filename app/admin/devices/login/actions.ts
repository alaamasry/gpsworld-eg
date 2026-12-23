"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createProductsAuthClient } from "@/lib/supabase/products-auth";

export async function signInProducts(formData: FormData) {
  const site = await createClient();
  const { data: { user: siteUser } } = await site.auth.getUser();
  if (siteUser?.email?.toLowerCase() !== "alaamasryali@gmail.com") redirect("/login");
  const client = await createProductsAuthClient();
  if (!client) redirect("/admin/devices?result=setup");
  const email = formData.get("email");
  const password = formData.get("password");
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    redirect("/admin/devices/login?error=1");
  }
  const { data, error } = await client.auth.signInWithPassword({ email: email.trim(), password });
  if (error || !data.user) redirect("/admin/devices/login?error=1");
  const { data: admin, error: adminError } = await client.from("admin_users")
    .select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (adminError || !admin) {
    await client.auth.signOut({ scope: "local" });
    redirect("/admin/devices/login?error=1");
  }
  redirect("/admin/devices");
}
