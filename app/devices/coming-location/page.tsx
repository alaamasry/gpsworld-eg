import type { Metadata } from "next";
import ComingSoonDevice from "../ComingSoonDevice";

export const metadata: Metadata = {
  title: "أجهزة GPS جديدة قريبًا في مصر | GPS World Egypt",
  description:
    "صفحة تمهيدية لجهاز GPS جديد سيتم الإعلان عن اسمه ومواصفاته بعد اعتماد البيانات.",
  robots: { index: false, follow: true },
};

export default function ComingLocationPage() {
  return <ComingSoonDevice icon="📍" accent="border-emerald-200 bg-emerald-50" />;
}