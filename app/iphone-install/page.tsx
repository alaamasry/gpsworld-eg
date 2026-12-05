import Link from "next/link";

export const metadata = {
  title: "تثبيت GPS WORLD EGYPT على iPhone",
  description: "تعرف على طريقة إضافة تطبيق GPS WORLD EGYPT إلى الشاشة الرئيسية للآيفون.",
};

export default function IPhoneInstallPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-7 shadow-lg">
        <div className="text-center">
          <img
            src="/apple-touch-icon.png"
            alt="GPS WORLD EGYPT"
            className="mx-auto h-28 w-28 rounded-3xl shadow"
          />
          <h1 className="mt-5 text-3xl font-extrabold text-blue-950">
            تطبيق GPS WORLD EGYPT للآيفون
          </h1>
          <p className="mt-4 leading-8 text-gray-600">
            يمكنك إضافة التطبيق إلى الشاشة الرئيسية للآيفون مجانًا، دون تحميل ملف أو دفع رسوم.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <div className="rounded-2xl bg-blue-50 p-5">
            <h2 className="text-xl font-bold text-blue-950">الخطوة الأولى</h2>
            <p className="mt-2 leading-8 text-gray-700">
              افتح موقع GPS WORLD EGYPT باستخدام متصفح Safari على الآيفون.
            </p>
          </div>

          <div className="rounded-2xl bg-blue-50 p-5">
            <h2 className="text-xl font-bold text-blue-950">الخطوة الثانية</h2>
            <p className="mt-2 leading-8 text-gray-700">
              اضغط على زر المشاركة الموجود في متصفح Safari.
            </p>
            <div className="mt-3 text-center text-4xl">□ ↑</div>
          </div>

          <div className="rounded-2xl bg-blue-50 p-5">
            <h2 className="text-xl font-bold text-blue-950">الخطوة الثالثة</h2>
            <p className="mt-2 leading-8 text-gray-700">
              اختر «إضافة إلى الشاشة الرئيسية» أو Add to Home Screen.
            </p>
          </div>

          <div className="rounded-2xl bg-green-50 p-5">
            <h2 className="text-xl font-bold text-green-800">الخطوة الرابعة</h2>
            <p className="mt-2 leading-8 text-gray-700">
              اضغط «إضافة» وسيظهر تطبيق GPS WORLD EGYPT بأيقونته على شاشة الآيفون.
            </p>
          </div>
        </div>

        <p className="mt-7 text-center text-sm leading-7 text-gray-500">
          هذه نسخة ويب قابلة للإضافة إلى الشاشة الرئيسية، وليست ملف IPA مستقلًا من متجر Apple.
        </p>

        <Link
          href="/"
          className="mt-6 block rounded-xl bg-blue-700 px-6 py-4 text-center font-bold text-white"
        >
          العودة إلى الموقع
        </Link>
      </div>
    </main>
  );
}
