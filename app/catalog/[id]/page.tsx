import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CatalogUpdates from "@/app/components/CatalogUpdates";
import { createSharedProductsClient, productColumns, sharedProductsConnection, type SharedProduct } from "@/lib/supabase/shared-products";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(id)) notFound();
  const client = createSharedProductsClient();
  const connection = sharedProductsConnection();
  if (!client || !connection) notFound();
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  const { data, error } = await client.from("products").select(productColumns)
    .eq(isUuid ? "id" : "slug", id).eq("is_active", true).maybeSingle();
  if (error || !data) notFound();
  const product = data as SharedProduct;
  const price = (value: number | null) => value === null ? "عند الاستفسار" : `${Number(value).toLocaleString("ar-EG")} جنيه`;

  return (
    <main dir="rtl" className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <CatalogUpdates connection={connection} />
      <section className="mx-auto max-w-4xl space-y-5 rounded-3xl bg-white p-6 shadow-sm">
        <Link href="/#products" className="font-bold text-blue-700">العودة للأجهزة</Link>
        <Image src={product.image_url || "/images/logo-gps-world-egypt.png"} alt={product.name} width={800} height={500} unoptimized className="h-72 w-full object-contain" />
        <h1 className="text-3xl font-extrabold text-blue-950">{product.name}</h1>
        <p className="whitespace-pre-line leading-8">{product.description}</p>
        <p className="font-bold">النظام السنوي: {price(product.annual_price)}</p>
        <p className="font-bold">نظام مدى الحياة: {price(product.lifetime_price)}</p>
        {product.price_note && <p>{product.price_note}</p>}
      </section>
    </main>
  );
}
