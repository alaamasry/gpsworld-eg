import Link from "next/link";

type Props = {
  icon: string;
  accent: string;
};

const whatsappUrl =
  "https://wa.me/201006687163?text=" +
  encodeURIComponent("مرحبًا، أريد معرفة تفاصيل أجهزة GPS الجديدة القادمة.");

export default function ComingSoonDevice({ icon, accent }: Props) {
  return (
    <main className="min-h-screen bg-gray-50" dir="rtl">
      <header className="sticky top-0 z-50 bg-blue-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold">
            GPS World Egypt
          </Link>
          <Link href="/#products" className="font-bold text-blue-200 hover:text-white">
            الأجهزة
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-5 py-16 md:py-24">
        <div className={`rounded-3xl border p-8 text-center shadow-lg md:p-14 ${accent}`}>
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white text-6xl shadow">
            {icon}
          </div>

          <span className="mt-7 inline-block rounded-full bg-amber-100 px-5 py-2 font-bold text-amber-800">
            قريبًا
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-relaxed text-blue-950 md:text-4xl">
            جهاز GPS جديد
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-9 text-gray-700">
            بنجهز لإضافة جهاز جديد إلى مجموعة GPS World Egypt.
            هنعرض الاسم والمواصفات والتفاصيل بعد اعتماد البيانات.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-green-600 px-7 py-4 font-bold text-white transition hover:bg-green-700"
            >
              💬 استفسر عبر واتساب
            </a>

            <Link
              href="/#products"
              className="rounded-xl border border-blue-700 bg-white px-7 py-4 font-bold text-blue-800 transition hover:bg-blue-50"
            >
              📡 مشاهدة الأجهزة المتاحة
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-blue-950 px-5 py-8 text-center text-white">
        <p className="font-bold">GPS World Egypt</p>
        <p className="mt-2 text-blue-200">أجهزة GPS للتتبع في مصر</p>
        <p className="mt-3 text-blue-200">01006687163</p>
      </footer>
    </main>
  );
}