import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { updateCustomerStatus } from "./actions";

export const dynamic = "force-dynamic";

const ADMIN_EMAIL = "alaamasryali@gmail.com";

type AdminPageProps = {
  searchParams: Promise<{ result?: string }>;
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  if (user.email?.toLowerCase() !== ADMIN_EMAIL) {
    redirect("/");
  }

  const { result } = await searchParams;
  const adminClient = supabase;

  const { data: accounts, error: listError } = await adminClient
    .from("customer_accounts")
    .select("id, full_name, phone, email, created_at, status")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  const messages: Record<string, string> = {
    success: "تم تحديث حالة الحساب بنجاح.",
    changed: "لم يتم التحديث؛ ربما تم التعامل مع الطلب بالفعل.",
    invalid: "بيانات الطلب غير صحيحة.",
    error: "تعذر تحديث الحساب. حاول مرة أخرى.",
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50 px-4 py-8 text-gray-800 sm:px-6"
    >
      <section className="mx-auto max-w-4xl">
        <header className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-extrabold text-blue-950">
            إدارة طلبات التسجيل
          </h1>
          <p className="mt-3 leading-8 text-gray-600">
            راجع بيانات العملاء، ثم اعتمد الحساب أو ارفض الطلب.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            صفحة خاصة بحساب الإدارة.
          </p>
          <Link
            href="/admin/devices"
            className="mt-5 inline-flex rounded-xl bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800"
          >
            إدارة الأجهزة والأسعار
          </Link>
        </header>

        {result && messages[result] && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-900"
          >
            {messages[result]}
          </div>
        )}

        {listError ? (
          <div className="rounded-2xl bg-white p-6 text-red-700 shadow-sm">
            تعذر تحميل طلبات التسجيل. راجع إعدادات Supabase وسجل الأخطاء
            المحلي.
          </div>
        ) : !accounts || accounts.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-bold text-blue-950">
              لا توجد طلبات معلّقة
            </h2>
            <p className="mt-3 text-gray-600">
              ستظهر طلبات التسجيل الجديدة هنا بعد تسجيل العملاء.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {accounts.map((account) => (
              <article
                key={account.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-blue-950">
                    {account.full_name}
                  </h2>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">
                    قيد المراجعة
                  </span>
                </div>

                <div className="space-y-3 text-sm leading-7 text-gray-700">
                  <p>
                    <strong>رقم الهاتف:</strong>{" "}
                    {account.phone || "غير مسجل"}
                  </p>
                  <p>
                    <strong>البريد الإلكتروني:</strong>{" "}
                    {account.email || "غير مسجل"}
                  </p>
                  <p>
                    <strong>تاريخ التسجيل:</strong>{" "}
                    {new Date(account.created_at).toLocaleString("ar-EG", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <form action={updateCustomerStatus}>
                    <input type="hidden" name="id" value={account.id} />
                    <input
                      type="hidden"
                      name="status"
                      value="approved"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-green-700 px-5 py-3 font-bold text-white hover:bg-green-800"
                    >
                      اعتماد الحساب
                    </button>
                  </form>

                  <form action={updateCustomerStatus}>
                    <input type="hidden" name="id" value={account.id} />
                    <input
                      type="hidden"
                      name="status"
                      value="rejected"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-red-700 px-5 py-3 font-bold text-white hover:bg-red-800"
                    >
                      رفض الطلب
                    </button>
                  </form>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
