import type { Metadata } from "next";
import ComingSoonDevice from "../ComingSoonDevice";

export const metadata: Metadata = {
  title: "جهاز GPS جديد قادم | GPS World Egypt",
  description:
    "تابع إعلانات GPS World Egypt عن الأجهزة الجديدة، واستفسر عن موعد توفر التفاصيل.",
  robots: { index: false, follow: true },
};

export default function ComingSignalPage() {
  return <ComingSoonDevice icon="📡" accent="border-violet-200 bg-violet-50" />;
}