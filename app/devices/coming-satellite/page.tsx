import type { Metadata } from "next";
import ComingSoonDevice from "../ComingSoonDevice";

export const metadata: Metadata = {
  title: "جهاز GPS جديد قريبًا | GPS World Egypt",
  description:
    "تعرف على الأجهزة الجديدة التي ستضاف قريبًا إلى مجموعة GPS World Egypt. استفسر عن موعد الإعلان عن التفاصيل.",
  robots: { index: false, follow: true },
};

export default function ComingSatellitePage() {
  return <ComingSoonDevice icon="🛰️" accent="border-blue-200 bg-blue-50" />;
}