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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="text-lg font-black tracking-wide sm:text-xl">
            GPS WORLD EGYPT
          </a>

          <a
            href={downloadUrl}
            className="rounded-xl bg-green-500 px-4 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-green-400 sm:px-6"
          >
            ⬇ تحميل التطبيق
          </a>
        </div>
      </header>

      <section className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-16 pt-8 text-center sm:pt-12">
        <div className="mb-6 rounded-[2rem] bg-white p-4 shadow-2xl ring-4 ring-yellow-300/20">
          <Image
            src="/images/logo-gps-world-egypt.png"
            alt="شعار GPS WORLD EGYPT"
            width={190}
            height={190}
            priority
            className="h-36 w-36 object-contain sm:h-44 sm:w-44"
          />
        </div>

        <div className="mb-5 rounded-full border border-green-400/40 bg-green-400/10 px-5 py-2 text-sm font-bold text-green-300">
          التطبيق الرسمي للأندرويد
        </div>

        <h1 className="mb-5 text-3xl font-black leading-relaxed sm:text-5xl">
          حمّل تطبيق
          <span className="mt-2 block text-yellow-300">
            GPS WORLD EGYPT
          </span>
          <span className="mt-1 block text-2xl sm:text-3xl">الآن</span>
        </h1>

        <p className="mb-8 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
          أجهزة تتبع السيارات والمركبات ومعلوماتها وأسعارها في مكان واحد.
          تصفح الأجهزة وتعرّف على التفاصيل وتواصل معنا بسهولة.
        </p>

        <div className="mb-6 flex flex-wrap justify-center gap-3 text-sm">
          <span className="rounded-xl border border-white/10 bg-white/10 px-4 py-3">
            الإصدار 1.0.0
          </span>
          <span className="rounded-xl border border-white/10 bg-white/10 px-4 py-3">
            Android
          </span>
          <span className="rounded-xl border border-white/10 bg-white/10 px-4 py-3">
            الحجم 65 MB تقريبًا
          </span>
        </div>

        <a
          href={downloadUrl}
          className="flex w-full max-w-lg items-center justify-center gap-4 rounded-2xl bg-green-500 px-6 py-5 text-xl font-black text-white shadow-2xl ring-4 ring-green-400/20 transition hover:-translate-y-1 hover:bg-green-400 sm:text-2xl"
        >
          <span className="text-4xl">⬇</span>
          تحميل التطبيق الآن
        </a>

        <p className="mt-4 text-sm text-blue-200">
          تحميل مباشر وآمن لملف التطبيق APK
        </p>

        <div className="mt-12 w-full max-w-2xl rounded-2xl border border-white/15 bg-white/10 p-6 text-right shadow-xl sm:p-8">
          <h2 className="mb-6 text-xl font-extrabold text-yellow-300 sm:text-2xl">
            طريقة تثبيت التطبيق
          </h2>

          <ol className="list-inside list-decimal space-y-4 text-sm leading-8 text-blue-50 sm:text-base">
            <li>اضغط على زر تحميل التطبيق بالأعلى.</li>
            <li>انتظر حتى يكتمل تحميل ملف التطبيق على هاتفك.</li>
            <li>
              افتح الملف واضغط على تثبيت. إذا طلب الهاتف السماح بالتثبيت من
              هذا المصدر، اسمح للمتصفح الذي استخدمته بالتثبيت.
            </li>
            <li>بعد انتهاء التثبيت، افتح التطبيق واستمتع بالخدمات.</li>
          </ol>

          <p className="mt-6 rounded-xl bg-blue-950/70 p-4 text-sm leading-8 text-blue-200">
            ملاحظة: التطبيق مخصص لهواتف Android. نزّل التطبيق من رابطنا
            الرسمي فقط، ويمكنك إيقاف السماح بالتثبيت من هذا المصدر بعد
            الانتهاء إذا رغبت.
          </p>
        </div>

        <a
          href="https://wa.me/201006687163"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 rounded-xl border border-white/20 px-6 py-3 font-bold text-white transition hover:bg-white/10"
        >
          تحتاج مساعدة؟ تواصل معنا عبر واتساب
        </a>

        <a
          href="/"
          className="mt-6 text-sm font-bold text-yellow-300 underline underline-offset-4 hover:text-yellow-200"
        >
          العودة إلى الموقع الرئيسي
        </a>
      </section>

      <footer className="border-t border-white/10 px-5 py-5 text-center text-sm text-blue-200">
        © 2026 GPS WORLD EGYPT - جميع الحقوق محفوظة
      </footer>
    </main>
  );
}
