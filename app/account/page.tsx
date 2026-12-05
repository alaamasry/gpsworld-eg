import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: account, error } = await supabase
    .from("customer_accounts")
    .select("full_name, email, status")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !account) {
    return (
      <main dir="rtl" className="min-h-screen bg-gray-50 p-6">
        <section className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow">
          <h1 className="mb-4 text-2xl font-bold text-blue-900">
            تعذر التحقق من الحساب
          </h1>
          <p className="mb-6 text-gray-600">
            لم نتمكن من العثور على بيانات الحساب. تواصل مع الإدارة للمساعدة.
          </p>
          <Link href="/contact" className="text-blue-700 underline">
            التواصل معنا
          </Link>
        </section>
      </main>
    );
  }

  if (account.status !== "approved") {
    redirect("/login");
  }

  return (
    <main dir="rtl" className="min-h-screen bg-gray-50 px-5 py-10">
      <section className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow">
        <h1 className="mb-4 text-3xl font-bold text-blue-900">
          حسابي
        </h1>

        <p className="mb-6 text-gray-600">
          أهلًا بك {account.full_name}.
        </p>

        <div className="space-y-3 rounded-xl bg-gray-50 p-5">
          <p>
            <strong>الاسم:</strong> {account.full_name}
          </p>
          <p>
            <strong>البريد الإلكتروني:</strong>{" "}
            {account.email || user.email || "غير مسجل"}
          </p>
          <p>
            <strong>حالة الحساب:</strong> معتمد
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/" className="text-blue-700 underline">
            العودة للرئيسية
          </Link>
          <Link href="/comparison" className="text-blue-700 underline">
            مقارنة الأجهزة
          </Link>
        </div>
      </section>
    </main>
  );
}
