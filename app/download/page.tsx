
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "تحميل تطبيق GPS WORLD EGYPT",
  description:
    "حمّل تطبيق GPS WORLD EGYPT الرسمي للأندرويد، واستعرض أجهزة تتبع السيارات والمركبات وأسعارها ومعلوماتها.",
  alternates: {
    canonical: "https://www.gpsworld-eg.com/download",
  },
};

const downloadUrl =
  "https://github.com/alaamasry/gpsworld-eg/releases/latest/download/gps-world-egypt.apk";

export default function DownloadPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-slate-950 text-white"
    >
      <header className="sticky top-0 z-50 border-b border-white/10 bg-blue-950/95 shadow-lg backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="/"
            className="text-base font-black tracking-wide sm:text-xl"
          >
            GPS WORLD EGYPT
          </a>

          <a
            href={downloadUrl}
            className="shrink-0 rounded-xl bg-green-500 px-4 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-green-400 sm:px-6"
          >
            <span className="ml-2" aria-hidden="true">⬇</span>
            تحميل التطبيق
          </a>
        </div>
      </header>

      <section className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-16 pt-10 text-center sm:px-6 sm:pt-14">
        <div className="mb-7 rounded-[2rem] bg-white p-4 shadow-2xl ring-4 ring-yellow-300/20">
          <Image
            src="/images/logo-gps-world-egypt.png"
            alt="شعار GPS WORLD EGYPT"
            width={190}
            height={190}
            priority
            className="h-36 w-36 object-contain sm:h-44 sm:w-44"
          />
        </div>

        <div className="mb-6 rounded-full border border-green-400/40 bg-green-400/10 px-5 py-2.5 text-sm font-bold text-green-300">
          التطبيق الرسمي للأندرويد
        </div>

        <h1 className="mb-6 flex flex-col items-center gap-3 text-3xl font-black leading-relaxed sm:text-5xl">
          <span>حمّل تطبيق</span>
          <span className="text-yellow-300">GPS WORLD EGYPT</span>
          <span className="text-2xl sm:text-3xl">الآن</span>
        </h1>

        <p className="mb-9 max-w-2xl text-base leading-9 text-blue-100 sm:text-lg">
          أجهزة تتبع السيارات والمركبات ومعلوماتها وأسعارها في مكان واحد.
          تصفح الأجهزة وتعرّف على التفاصيل وتواصل معنا بسهولة.
        </p>

        <div className="mb-8 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-4">
            <span className="text-xs text-blue-200">الإصدار</span>
            <strong className="text-lg font-extrabold">1.0.0</strong>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-4">
            <span className="text-xs text-blue-200">النظام</span>
            <strong className="text-lg font-extrabold">Android</strong>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-4">
            <span className="text-xs text-blue-200">حجم التطبيق</span>
            <strong className="text-lg font-extrabold">65 MB تقريبًا</strong>
          </div>
        </div>

        <a
          href={downloadUrl}
          className="flex w-full max-w-lg items-center justify-center gap-4 rounded-2xl bg-green-500 px-6 py-5 text-xl font-black text-white shadow-2xl ring-4 ring-green-400/20 transition hover:-translate-y-1 hover:bg-green-400 sm:text-2xl"
        >
          <span className="text-4xl" aria-hidden="true">⬇</span>
          <span>تحميل التطبيق الآن</span>
        </a>

        <p className="mt-4 text-sm leading-7 text-blue-200">
          تحميل مباشر لملف التطبيق بصيغة APK
        </p>

        <div className="mt-12 w-full max-w-2xl rounded-3xl border border-white/15 bg-white/10 p-6 text-right shadow-xl sm:p-8">
          <h2 className="mb-7 border-b border-white/10 pb-4 text-xl font-extrabold text-yellow-300 sm:text-2xl">
            طريقة تثبيت التطبيق
          </h2>

          <ol className="list-inside list-decimal space-y-5 text-sm leading-8 text-blue-50 sm:text-base">
            <li>اضغط على زر تحميل التطبيق بالأعلى.</li>
            <li>انتظر حتى يكتمل تحميل ملف التطبيق على هاتفك.</li>
            <li>
              افتح الملف واضغط على تثبيت. إذا طلب الهاتف السماح بالتثبيت من
              هذا المصدر، اسمح للمتصفح الذي استخدمته بالتثبيت.
            </li>
            <li>بعد انتهاء التثبيت، افتح التطبيق واستمتع بالخدمات.</li>
          </ol>

          <div className="mt-7 rounded-2xl border border-yellow-300/20 bg-blue-950/70 p-4 text-sm leading-8 text-blue-200">
            <strong className="text-yellow-300">ملاحظة مهمة:</strong>
            <p className="mt-2">
              التطبيق مخصص لهواتف Android. نزّل التطبيق من رابطنا الرسمي فقط،
              ويمكنك إيقاف السماح بالتثبيت من هذا المصدر بعد الانتهاء إذا رغبت.
            </p>
          </div>
        </div>

        <div className="mt-10 flex w-full max-w-2xl flex-col items-center gap-5">
          <a
            href="https://wa.me/201006687163"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-2xl border border-green-400/40 bg-green-500/10 px-6 py-4 text-center font-bold text-green-300 transition hover:bg-green-500/20"
          >
            تحتاج مساعدة؟ تواصل معنا عبر واتساب
          </a>

          <a
            href="/"
            className="text-sm font-bold text-yellow-300 underline underline-offset-4 transition hover:text-yellow-200"
          >
            العودة إلى الموقع الرئيسي
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-blue-200">
        © 2026 GPS WORLD EGYPT - جميع الحقوق محفوظة
      </footer>
    </main>
  );
}
