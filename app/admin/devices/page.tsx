import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createCatalogAdminClient } from "@/lib/supabase/catalog";
import type { AdminCatalogDevice } from "@/lib/catalog-types";
import {
  addDevice,
  updateDevicePrice,
  updateDeviceVisibility,
} from "./actions";

export const dynamic = "force-dynamic";

const ADMIN_EMAIL = "alaamasryali@gmail.com";

type AdminDevicesPageProps = {
  searchParams: Promise<{ result?: string }>;
};

const resultMessages: Record<string, string> = {
  added: "تمت إضافة الجهاز بنجاح.",
  "price-updated": "تم تحديث السعر بنجاح.",
  "visibility-updated": "تم تحديث ظهور الجهاز بنجاح.",
  changed: "لم يتم التحديث؛ ربما تم التعامل مع الجهاز بالفعل.",
  invalid: "يرجى مراجعة البيانات المدخلة.",
  error: "تعذر حفظ التغييرات. راجع سجل الأخطاء المحلي.",
};

const inputClassName =
  "mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900";

function formatPrice(price: AdminCatalogDevice["price"]) {
  if (price === null) {
    return "غير محدد";
  }

  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(price));
}

export default async function AdminDevicesPage({
  searchParams,
}: AdminDevicesPageProps) {
  const authClient = await createClient();
  const {
    data: { user },
    error: authError,
  } = await authClient.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  if (user.email?.toLowerCase() !== ADMIN_EMAIL) {
    redirect("/");
  }

  const { result } = await searchParams;
  const { data, error } = await createCatalogAdminClient()
    .from("devices")
    .select(
      "id, slug, name, image_url, description, badge, price, is_visible, sort_order"
    )
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("Catalog device listing failed:", error.message);
  }

  const devices = (data ?? []) as AdminCatalogDevice[];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50 px-4 py-8 text-gray-800 sm:px-6"
    >
      <section className="mx-auto max-w-5xl">
        <header className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-extrabold text-blue-950">
            إدارة الأجهزة
          </h1>
          <p className="mt-3 leading-8 text-gray-600">
            أضف الأجهزة، حدّث الأسعار، وتحكم في ظهورها على الصفحة الرئيسية.
          </p>
        </header>

        {result && resultMessages[result] && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-900"
          >
            {resultMessages[result]}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
          >
            تعذر تحميل الأجهزة. راجع إعدادات كتالوج Supabase وسجل الأخطاء
            المحلي.
          </div>
        )}

        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-blue-950">إضافة جهاز</h2>
          <form action={addDevice} className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="font-bold">
              اسم الجهاز
              <input
                className={inputClassName}
                name="name"
                required
                maxLength={200}
              />
            </label>

            <label className="font-bold">
              الرابط المختصر
              <input
                className={inputClassName}
                name="slug"
                required
                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                maxLength={120}
                dir="ltr"
                placeholder="device-model"
              />
            </label>

            <label className="font-bold">
              رابط الصورة
              <input
                className={inputClassName}
                name="image_url"
                type="text"
                dir="ltr"
                placeholder="/images/device.jpg or https://..."
              />
            </label>

            <label className="font-bold">
              الشارة
              <input className={inputClassName} name="badge" />
            </label>

            <label className="font-bold">
              السعر بالجنيه المصري
              <input
                className={inputClassName}
                name="price"
                type="number"
                min="0"
                max="9999999999.99"
                step="0.01"
              />
            </label>

            <label className="font-bold sm:col-span-2">
              الوصف
              <textarea
                className={inputClassName}
                name="description"
                rows={3}
              />
            </label>

            <label className="flex items-center gap-2 font-bold sm:col-span-2">
              <input name="is_visible" type="checkbox" defaultChecked />
              إظهار الجهاز على الصفحة الرئيسية
            </label>

            <button
              type="submit"
              className="rounded-xl bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800 sm:col-span-2"
            >
              إضافة الجهاز
            </button>
          </form>
        </section>

        {error ? null : devices.length === 0 ? (
          <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-gray-600">لا توجد أجهزة في الكتالوج.</p>
          </section>
        ) : (
          <section className="space-y-5">
            {devices.map((device) => (
              <article
                key={device.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-blue-950">
                      {device.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500" dir="ltr">
                      {device.slug}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-bold ${
                      device.is_visible
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {device.is_visible ? "ظاهر" : "مخفي"}
                  </span>
                </div>

                <p className="mb-4 text-gray-700">
                  السعر الحالي: <strong>{formatPrice(device.price)}</strong>
                </p>

                <div className="flex flex-wrap gap-3">
                  <form
                    action={updateDevicePrice}
                    className="flex flex-wrap items-end gap-3"
                  >
                    <input type="hidden" name="id" value={device.id} />
                    <label className="font-bold">
                      السعر الجديد بالجنيه المصري
                      <input
                        className={inputClassName}
                        name="price"
                        type="number"
                        min="0"
                        max="9999999999.99"
                        step="0.01"
                        defaultValue={device.price ?? ""}
                      />
                    </label>
                    <button
                      type="submit"
                      className="rounded-xl bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800"
                    >
                      حفظ السعر
                    </button>
                  </form>

                  <form action={updateDeviceVisibility}>
                    <input type="hidden" name="id" value={device.id} />
                    <input
                      type="hidden"
                      name="is_visible"
                      value={device.is_visible ? "false" : "true"}
                    />
                    <button
                      type="submit"
                      className={`rounded-xl px-5 py-3 font-bold text-white ${
                        device.is_visible
                          ? "bg-gray-700 hover:bg-gray-800"
                          : "bg-green-700 hover:bg-green-800"
                      }`}
                    >
                      {device.is_visible ? "إخفاء الجهاز" : "إظهار الجهاز"}
                    </button>
                  </form>
                </div>
              </article>
            ))}
          </section>
        )}
      </section>
    </main>
  );
}
