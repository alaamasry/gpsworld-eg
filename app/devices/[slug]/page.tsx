import { cache } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVisibleCatalogDeviceBySlug } from "@/lib/supabase/catalog";

export const dynamic = "force-dynamic";

type DevicePageProps = {
  params: Promise<{ slug: string }>;
};

const getDevice = cache(getVisibleCatalogDeviceBySlug);

function formatPrice(price: number | string | null) {
  if (price === null) {
    return "تواصل لمعرفة السعر";
  }

  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(price));
}

export async function generateMetadata({
  params,
}: DevicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const device = await getDevice(slug);

  if (!device) {
    return { title: "الجهاز غير موجود" };
  }

  return {
    title: `${device.name} | أجهزة GPS`,
    description:
      device.description || `تعرف على مواصفات وسعر جهاز GPS ${device.name}.`,
    alternates: {
      canonical: `https://www.gpsworld-eg.com/devices/${encodeURIComponent(device.slug)}`,
    },
  };
}

export default async function CatalogDevicePage({
  params,
}: DevicePageProps) {
  const { slug } = await params;
  const device = await getDevice(slug);

  if (!device) {
    notFound();
  }

  const whatsappUrl =
    "https://wa.me/201006687163?text=" +
    encodeURIComponent(`مرحبًا، أريد معرفة تفاصيل وسعر جهاز ${device.name}.`);

  return (
    <main dir="rtl" className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-blue-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold">
            GPS World Egypt
          </Link>
          <Link
            href="/#products"
            className="font-bold text-blue-200 hover:text-white"
          >
            الأجهزة
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
        <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:min-h-[480px]">
          {device.image_url ? (
            <Image
              src={device.image_url}
              alt={`جهاز ${device.name} لتتبع السيارات GPS`}
              width={900}
              height={900}
              priority
              unoptimized
              className="h-full max-h-[440px] w-full object-contain"
            />
          ) : (
            <p className="text-gray-500">لا توجد صورة متاحة لهذا الجهاز.</p>
          )}
        </div>

        <div className="flex flex-col justify-center">
          {device.badge && (
            <span className="w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-800">
              {device.badge}
            </span>
          )}

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-blue-950 md:text-5xl">
            {device.name}
          </h1>

          {device.description && (
            <p className="mt-6 whitespace-pre-line text-lg leading-9 text-gray-700">
              {device.description}
            </p>
          )}

          <p className="mt-7 text-2xl font-extrabold text-blue-800">
            {formatPrice(device.price)}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-green-700 px-6 py-4 font-bold text-white transition hover:bg-green-800"
            >
              استفسر عبر واتساب
            </a>
            <Link
              href="/#products"
              className="rounded-xl border border-blue-700 bg-white px-6 py-4 font-bold text-blue-800 transition hover:bg-blue-50"
            >
              العودة إلى الأجهزة
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
