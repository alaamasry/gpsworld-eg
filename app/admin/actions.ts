"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const ADMIN_EMAIL = "alaamasryali@gmail.com";

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user || user.email?.toLowerCase() !== ADMIN_EMAIL) {
    redirect("/login");
  }
}

export async function updateCustomerStatus(formData: FormData) {
  await requireAdmin();

  const id = formData.get("id");
  const status = formData.get("status");

  if (
    typeof id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ||
    (status !== "approved" && status !== "rejected")
  ) {
    redirect("/admin?result=invalid");
  }

  const adminClient = createAdminClient();

  const { data, error } = await adminClient
    .from("customer_accounts")
    .update({ status })
    .eq("id", id)
    .eq("status", "pending")
    .select("id")
    .maybeSingle();

  if (error) {
    redirect("/admin?result=error");
  }

  if (!data) {
    redirect("/admin?result=changed");
  }

  revalidatePath("/admin");
  revalidatePath("/account");
  redirect("/admin?result=success");
}
