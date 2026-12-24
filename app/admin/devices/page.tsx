import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createCatalogAdminClient } from "@/lib/supabase/catalog-admin";
import { productColumns, sharedProductsConfigured, type SharedProduct } from "@/lib/supabase/shared-products";
import { authorizedProductsClient } from "@/lib/supabase/products-auth";
import { saveDevice } from "./actions";

export const dynamic = "force-dynamic";

const ADMIN_EMAIL = "alaamasryali@gmail.com";

type Product = {
  id: string;
  slug: string;
  name: string;
  image_url: string;
  description: string;
  badge: string;
  price: number | string | null;
  is_visible: boolean;
  sort_order: number;
  category?: string | null;
  annual_price?: number | null;
  lifetime_price?: number | null;
  price_note?: string | null;
};

type PageProps = {
  searchParams: Promise<{ result?: string }>;
};

const messages: Record<string, string> = {
  success: "تم حفظ الجهاز بنجاح.",
  invalid: "راجع البيانات: الاسم والرابط والصورة مطلوبة، والسعر والترتيب يجب أن يكونا أرقامًا صحيحة.",
  error: "تعذر الحفظ. تأكد من إنشاء جدول الأجهزة وأن الرابط غير مستخدم لجهاز آخر.",
  missing: "الجهاز لم يعد موجودًا. حدّث الصفحة وحاول مرة أخرى.",
  setup: "أضف إعدادات Supabase الخاصة بالأجهزة في إعدادات الاستضافة أولًا.",
};

function DeviceFields({ product, shared }: { product?: Product; shared: boolean }) {
  return (
    <>
      {product && <input type="hidden" name="id" value={product.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">
          اسم الجهاز
          <input name="name" required maxLength={120} defaultValue={product?.name ?? ""} className="rounded-xl border border-gray-300 px-3 py-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          رابط الصفحة (بالإنجليزية، مثل gt06n-2g)
          <input name="slug" required pattern="[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*" defaultValue={product?.slug ?? ""} className="rounded-xl border border-gray-300 px-3 py-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          {shared ? "رابط صورة المنتج أو مسارها" : "مسار الصورة داخل الموقع"}
          <input name="image_url" required={!shared} placeholder="/images/gt06n2g.jpeg" defaultValue={product?.image_url ?? ""} className="rounded-xl border border-gray-300 px-3 py-3 font-normal" />
        </label>
        {shared ? <>
          <label className="grid gap-2 text-sm font-bold">
            الفئة
            <select name="category" defaultValue={product?.category || "cars"} className="rounded-xl border px-3 py-3">
              <option value="cars">أجهزة السيارات</option>
              <option value="magnetic">الأجهزة المغناطيسية</option>
              <option value="dashcam">داش كام</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-bold">
            السعر السنوي
            <input name="annual_price" type="number" min="0" step="0.01" defaultValue={product?.annual_price ?? ""} className="rounded-xl border px-3 py-3" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            سعر مدى الحياة
            <input name="lifetime_price" type="number" min="0" step="0.01" defaultValue={product?.lifetime_price ?? ""} className="rounded-xl border px-3 py-3" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            ملاحظة السعر
            <input name="price_note" defaultValue={product?.price_note ?? ""} className="rounded-xl border px-3 py-3" />
          </label>
        </> : <><label className="grid gap-2 text-sm font-bold">
          السعر بالجنيه (اتركه فارغًا إذا كان السعر عند الطلب)
          <input name="price" type="number" min="0" step="0.01" defaultValue={product?.price ?? ""} className="rounded-xl border border-gray-300 px-3 py-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          الشارة على الجهاز
          <input name="badge" required maxLength={40} defaultValue={product?.badge ?? "متوفر"} className="rounded-xl border border-gray-300 px-3 py-3 font-normal" />
        </label></>}
        <label className="grid gap-2 text-sm font-bold">
          ترتيب العرض
          <input name="sort_order" type="number" min="0" step="1" defaultValue={product?.sort_order ?? 0} className="rounded-xl border border-gray-300 px-3 py-3 font-normal" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold">
        وصف الجهاز
        <textarea name="description" maxLength={5000} rows={3} defaultValue={product?.description ?? ""} className="rounded-xl border border-gray-300 px-3 py-3 font-normal" />
      </label>
      <label className="flex items-center gap-3 text-sm font-bold">
        <input name="is_visible" type="checkbox" defaultChecked={product?.is_visible ?? true} className="h-5 w-5 accent-blue-700" />
        ظاهر في قائمة الأجهزة على الصفحة الرئيسية
      </label>
      <button type="submit" className="rounded-xl bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">
        {product ? "حفظ التعديلات" : "إضافة الجهاز"}
      </button>
    </>
  );
}

export default async function AdminDevicesPage({ searchParams }: PageProps) {
  const shared = sharedProductsConfigured();
  if (!shared) {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) redirect("/login");
    if (user.email?.toLowerCase() !== ADMIN_EMAIL) redirect("/");
  }
  const sharedClient = shared ? await authorizedProductsClient() : null;
  if (shared && !sharedClient) redirect("/admin/devices/login");
  const { result } = await searchParams;
  const adminClient = createCatalogAdminClient();
  const sharedResult = sharedClient
    ? await sharedClient.from("products").select(productColumns).order("sort_order")
    : null;
  const { data, error } = shared
    ? sharedResult
      ? { data: ((sharedResult.data ?? []) as SharedProduct[]).map((p) => ({
          ...p, slug: p.slug || p.id, image_url: p.image_url || "", description: p.description || "",
          badge: "متوفر", is_visible: p.is_active,
        })), error: sharedResult.error }
      : { data: null, error: new Error("Shared product configuration is incomplete") }
    : adminClient
    ? await adminClient
        .from("devices")
        .select("id, slug, name, image_url, description, badge, price, is_visible, sort_order")
        .order("sort_order", { ascending: true })
    : { data: null, error: new Error("Catalog environment is not configured") };

  return (
    <main dir="rtl" className="min-h-screen bg-gray-50 px-4 py-8 text-gray-800 sm:px-6">
      <section className="mx-auto max-w-5xl">
        <header className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <Link href="/admin" className="text-sm font-bold text-blue-700 hover:underline">العودة لإدارة الحسابات</Link>
          <h1 className="mt-3 text-3xl font-extrabold text-blue-950">إدارة الأجهزة والأسعار</h1>
          <p className="mt-2 leading-8 text-gray-600">أضف جهازًا، عدّل بياناته وسعره، أو أزل علامة الظهور لإخفائه من صفحة الموقع.</p>
        </header>

        {result && messages[result] && <p role="status" className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-900">{messages[result]}</p>}

        {error ? (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
            {shared
              ? "تعذر تحميل المنتجات المشتركة. راجع إعدادات ربط Supabase."
              : adminClient
              ? "لم يتم العثور على جدول الأجهزة في Supabase بعد. شغّل ملف قاعدة البيانات المرفق أولًا، ثم أعد تحميل هذه الصفحة."
              : "أضف عنوان ومفتاح Supabase للأجهزة في إعدادات الاستضافة. مفاتيح قاعدة تسجيل الدخول الحالية تظل كما هي."}
          </div>
        ) : null}

        <form action={saveDevice} className="mb-8 space-y-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-xl font-extrabold text-blue-950">إضافة جهاز جديد</h2>
          <DeviceFields shared={shared} />
        </form>

        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-blue-950">الأجهزة الحالية</h2>
          <span className="text-sm text-gray-600">{data?.length ?? 0} جهاز</span>
        </div>

        <div className="space-y-5">
          {(data as Product[] | null)?.map((product) => (
            <form key={product.id} action={saveDevice} className="space-y-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
              <h3 className="text-lg font-extrabold text-blue-950">{product.name}</h3>
              <DeviceFields product={product} shared={shared} />
            </form>
          ))}
        </div>
      </section>
    </main>
  );
}
