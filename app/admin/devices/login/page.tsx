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
    <main dir="rtl" className="min-h-screen bg-gray-50 p-6 text-gray-950">
      <form action={signInProducts} className="mx-auto max-w-md space-y-4 rounded-2xl border border-gray-200 bg-white p-6 text-gray-950 shadow">
        <h1 className="text-2xl font-bold text-gray-950">دخول إدارة المنتجات</h1>
        <p className="text-gray-700">سجّل الدخول بحساب الأدمن المستخدم في التطبيق.</p>
        {error && <p role="alert" className="text-red-700">تعذر الدخول أو الحساب ليس أدمن للمنتجات.</p>}
        <label className="grid gap-2 font-medium text-gray-900">البريد الإلكتروني
          <input name="email" type="email" autoComplete="username" required className="rounded border border-gray-400 bg-white p-3 text-gray-950 placeholder:text-gray-500 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200" />
        </label>
        <label className="grid gap-2 font-medium text-gray-900">كلمة المرور
          <input name="password" type="password" autoComplete="current-password" required className="rounded border border-gray-400 bg-white p-3 text-gray-950 placeholder:text-gray-500 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200" />
        </label>
        <button className="rounded bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">دخول</button>
      </form>
    </main>
  );
}
