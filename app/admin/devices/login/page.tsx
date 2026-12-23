import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signInProducts } from "./actions";

export const dynamic = "force-dynamic";

export default async function ProductsLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const site = await createClient();
  const { data: { user } } = await site.auth.getUser();
  if (user?.email?.toLowerCase() !== "alaamasryali@gmail.com") redirect("/login");
  const { error } = await searchParams;
  return (
    <main dir="rtl" className="min-h-screen bg-gray-50 p-6">
      <form action={signInProducts} className="mx-auto max-w-md space-y-4 rounded-2xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">دخول إدارة المنتجات</h1>
        <p>سجّل الدخول بحساب الأدمن المستخدم في التطبيق.</p>
        {error && <p role="alert" className="text-red-700">تعذر الدخول أو الحساب ليس أدمن للمنتجات.</p>}
        <label className="grid gap-2">البريد الإلكتروني
          <input name="email" type="email" autoComplete="username" required className="rounded border p-3" />
        </label>
        <label className="grid gap-2">كلمة المرور
          <input name="password" type="password" autoComplete="current-password" required className="rounded border p-3" />
        </label>
        <button className="rounded bg-blue-700 px-5 py-3 font-bold text-white">دخول</button>
      </form>
    </main>
  );
}
