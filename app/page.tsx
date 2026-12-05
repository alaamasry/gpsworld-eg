
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const devices = [
  {
    id: "gt06n-2g",
    name: "GT06N 2G",
    image: "/images/gt06n2g.jpeg",
    description:
      "جهاز تتبع GPS عملي للسيارات والمركبات، يوفر تحديد الموقع ومتابعة الحركة والتحكم في بعض وظائف السيارة حسب التجهيز.",
    badge: "متوفر",
  },
  {
    id: "gt06n-4g",
    name: "GT06N 4G",
    image: "/images/GT06N 4G.jpeg",
    description:
      "جهاز تتبع GPS يعمل على شبكة 4G، مناسب لمتابعة السيارات والمركبات مع تحديد الموقع والتحكم عن بُعد حسب الإمكانيات.",
    badge: "متوفر",
  },
  {
    id: "ev402-2g",
    name: "EV402",
    image: "/images/ev402.jpeg",
    description:
      "جهاز GPS لتتبع المركبات ومتابعة موقع السيارة وحركتها، مع مجموعة من وظائف الحماية والتنبيه.",
    badge: "متوفر",
  },
  {
    id: "ev404-4g",
    name: "EV404",
    image: "/images/ev404.jpeg",
    description:
      "جهاز تتبع GPS مناسب للسيارات والمركبات، يوفر متابعة الموقع والحركة مع وظائف إضافية حسب نظام التشغيل والتجهيز.",
    badge: "متوفر",
  },
  {
    id: "j16pro-max",
    name: "J16PRO Max",
    image: "/images/J16PRO max.jpeg",
    description:
      "جهاز تتبع GPS متطور لمتابعة المركبات ومعرفة موقعها وحركتها، مع خصائص إضافية تناسب احتياجات المستخدم.",
    badge: "متوفر",
  },
  {
    id: "AK300",
    name: "AK300",
    image: "/images/AK300.jpeg",
    description:
      "جهاز تتبع GPS لمراقبة السيارات والمركبات وتحديد الموقع، مناسب للاستخدام الشخصي والتجاري.",
    badge: "متوفر",
  },
  {
    id: "B100",
    name: "B100",
    image: "/images/B100.jpeg",
    description:
      "جهاز GPS لتتبع المركبات ومتابعة موقعها وحركتها، مع إمكانية الاستفادة من وظائف التنبيه والحماية.",
    badge: "متوفر",
  },
  {
    id: "EV505",
    name: "EV505",
    image: "/images/EV505.jpeg",
    description:
      "جهاز تتبع GPS مناسب للسيارات والمركبات، يعمل بجهد 9V–90V DC ويوفر متابعة الموقع والحركة.",
    badge: "متوفر",
  },
  {
    id: "tk303",
    name: "TK303",
    image: "/images/TK303.jpeg",
    description:
      "من أجهزة GPS الشهيرة لتتبع السيارات والمركبات، يوفر تحديد الموقع ومتابعة الحركة وعددًا من وظائف الحماية.",
    badge: "الأكثر مبيعًا",
  },
  {
    id: "obd22",
    name: "OBD22",
    image: "/images/OBD22.jpeg",
    description:
      "جهاز تتبع GPS بتصميم OBD، مناسب للسيارات التي تحتوي على منفذ OBD، ويساعد على متابعة الموقع والحركة.",
    badge: "متوفر",
  },
  {
    id: "obdvl505",
    name: "OBD VL505",
    image: "/images/OBDVL505.jpeg",
    description:
      "جهاز GPS بتصميم OBD لمتابعة السيارة وتحديد موقعها، مناسب للاستخدام السريع دون الحاجة إلى تركيب تقليدي.",
    badge: "متوفر",
  },
  {
    id: "qbit",
    name: "QBIT",
    image: "/images/QBIT.jpeg",
    description:
      "جهاز تتبع GPS صغير الحجم لمتابعة المركبات ومعرفة الموقع والحركة، مناسب لمن يبحث عن جهاز عملي وسهل الاستخدام.",
    badge: "متوفر",
  },
  {
    id: "w15l",
    name: "W15L",
    image: "/images/W15L.jpeg",
    description:
      "جهاز GPS لمتابعة المركبات وتحديد الموقع مع مجموعة من وظائف التنبيه والمتابعة حسب إعدادات الجهاز.",
    badge: "متوفر",
  },
  {
    id: "at4",
    name: "AT4",
    image: "/images/AT4.jpeg",
    description:
      "جهاز تتبع GPS مناسب للسيارات والمركبات، يساعد على معرفة الموقع ومتابعة الحركة والاستفادة من وظائف الحماية.",
    badge: "متوفر",
  },
  {
    id: "at4-plus",
    name: "AT4 PLUS",
    image: "/images/AT4 PLUS.jpeg",
    description:
      "نسخة متطورة من أجهزة AT4 لمتابعة المركبات وتحديد الموقع والاستفادة من وظائف إضافية حسب نظام الجهاز.",
    badge: "متوفر",
  },

  // الموديل الجديد الأول
  {
    id: "ak300-pro",
    name: "AK300PRO",
    image: "/images/AK300PRO.jpeg",
    description:
      "جهاز تتبع GPS لمتابعة موقع السيارة وحركتها. تواصل معنا لمعرفة تفاصيل الموديل ومميزاته.",
    badge: "متوفر",
  },

  // الموديل الجديد الثاني
  {
    id: "pro-t90",
    name: "PRO T90",
    image: "/images/PRO-T90.jpeg",
    description:
      "جهاز تتبع GPS للسيارات، مع إمكانية إرسال تنبيه إلى التطبيق عند فتح باب السيارة من خلال توصيل سلك الجهاز بدائرة الباب.",
    badge: "متوفر",
  },
];

const faqs = [
  {
    question: "ما هو جهاز GPS لتتبع السيارات؟",
    answer:
      "جهاز GPS لتتبع السيارات هو جهاز إلكتروني يتم تركيبه في السيارة أو المركبة، ويستخدم نظام تحديد المواقع لمعرفة مكان المركبة ومتابعة حركتها من خلال تطبيق أو منصة متابعة.",
  },
  {
    question: "ما الفرق بين جهاز GPS وجهاز تتبع السيارات؟",
    answer:
      "في الاستخدام العملي قد يتم استخدام الاسمين لنفس الفكرة، فجهاز GPS للسيارات هو جهاز تتبع يساعد على معرفة موقع المركبة ومتابعة حركتها، وتختلف الوظائف الإضافية حسب الموديل ونظام التشغيل والتركيب.",
  },
  {
    question: "أين أجد أجهزة جي بي اس لتتبع السيارات في مصر؟",
    answer:
      "تتوفر أجهزة جي بي اس وأجهزة GPS لتتبع السيارات والمركبات بموديلات مختلفة، ويختلف الجهاز المناسب حسب نوع المركبة وشبكة الاتصال والوظائف المطلوبة. يمكن التواصل مع GPS World Egypt لمعرفة الموديل المناسب والسعر.",
  },
  {
    question: "هل يمكن متابعة السيارة من الموبايل؟",
    answer:
      "نعم، معظم أجهزة GPS الحديثة يمكن متابعتها من خلال الهاتف عن طريق التطبيق أو المنصة الخاصة بالجهاز، حسب نوع الجهاز ونظام التشغيل المستخدم.",
  },
  {
    question: "هل أجهزة GPS تعمل مع السيارات فقط؟",
    answer:
      "لا، يمكن استخدام أجهزة GPS مع أنواع مختلفة من المركبات مثل السيارات والموتوسيكلات والتروسيكلات وبعض المركبات التجارية، ويختلف الجهاز المناسب حسب نوع المركبة والاستخدام.",
  },
  {
    question: "ماذا أفعل إذا كان جهاز GPS لا يحدد الموقع؟",
    answer:
      "يجب التأكد من وصول الكهرباء إلى الجهاز، وجود شبكة اتصال مناسبة، تركيب شريحة SIM بشكل صحيح، وتوفر الإشارة. كما يمكن مراجعة إعدادات APN والسيرفر الخاصة بالجهاز.",
  },
  {
    question: "هل يمكن التحكم في السيارة من خلال جهاز GPS؟",
    answer:
      "بعض أجهزة GPS تدعم وظائف تحكم إضافية مثل فصل وتشغيل دائرة معينة في السيارة أو تنفيذ أوامر عن بُعد، وذلك حسب نوع الجهاز وطريقة تركيبه.",
  },
];

const whatsappNumber = "201006687163";
const whatsappBaseUrl = "https://wa.me/" + whatsappNumber;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "GPS World Egypt",
      url: "https://www.gpsworld-eg.com",
      telephone: "+201006687163",
      description:
        "GPS World Egypt متخصص في أجهزة GPS وأجهزة جي بي اس وتتبع السيارات والمركبات في مصر.",
    },
    {
      "@type": "WebSite",
      name: "GPS World Egypt",
      url: "https://www.gpsworld-eg.com",
      inLanguage: "ar-EG",
    },
    {
      "@type": "ItemList",
      name: "أجهزة GPS وأجهزة جي بي اس المتوفرة",
      itemListElement: devices.map((device, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: device.name,
        url: "https://www.gpsworld-eg.com/devices/" + device.id,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @keyframes priceMove {
          0%, 100% { transform: translateX(0) scale(1); }
          20% { transform: translateX(12px) scale(1.08); }
          40% { transform: translateX(-12px) scale(1); }
          60% { transform: translateX(8px) scale(1.06); }
          80% { transform: translateX(-6px) scale(1); }
        }

        .animate-price-move {
          display: inline-block;
          animation: priceMove 1.1s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes comparisonMove {
          0%, 100% { transform: translateX(0) scale(1); }
          20% { transform: translateX(5px) scale(1.03); }
          40% { transform: translateX(-5px) scale(1); }
          60% { transform: translateX(4px) scale(1.02); }
          80% { transform: translateX(-3px) scale(1); }
        }

        .animate-comparison {
          display: inline-block;
          animation: comparisonMove 1.8s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes heroTitleMove {
          0%, 100% {
            transform: translateX(0);
            color: #1d4ed8;
          }
          20% {
            transform: translateX(10px);
            color: #7c3aed;
          }
          40% {
            transform: translateX(0);
            color: #059669;
          }
          60% {
            transform: translateX(-10px);
            color: #7c3aed;
          }
          80% {
            transform: translateX(0);
            color: #1d4ed8;
          }
        }

        .animate-hero-title {
          display: inline-block;
          animation: heroTitleMove 5.5s ease-in-out infinite;
          will-change: transform, color;
        }

        @media (max-width: 640px) {
          .animate-hero-title {
            animation-duration: 6s;
          }

          @keyframes heroTitleMove {
            0%, 100% {
              transform: translateX(0);
              color: #1d4ed8;
            }
            20% {
              transform: translateX(5px);
              color: #7c3aed;
            }
            40% {
              transform: translateX(0);
              color: #059669;
            }
            60% {
              transform: translateX(-5px);
              color: #7c3aed;
            }
            80% {
              transform: translateX(0);
              color: #1d4ed8;
            }
          }
        }
      `}</style>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <main className="min-h-screen bg-white text-gray-900 pb-24 lg:pb-0">
        {/* Header */}
        <header className="border-b border-blue-800 bg-blue-700 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-5 py-3">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/"
                className="flex items-center gap-3 shrink-0"
                aria-label="GPS World Egypt - أجهزة GPS وأجهزة جي بي اس"
                onClick={closeMobileMenu}
              >
                <Image
                  src="/images/logo-gps-world-egypt.png"
                  alt="GPS World Egypt - أجهزة GPS وأجهزة جي بي اس وتتبع السيارات في مصر"
                  width={170}
                  height={60}
                  priority
                  className="h-auto w-auto max-h-14"
                />
              </Link>

              {/* Desktop Menu */}
              <nav className="hidden lg:flex items-center gap-5 text-base font-bold">
                <Link href="/" className="hover:text-yellow-300 transition">
                  الرئيسية
                </Link>
                <a href="#products" className="hover:text-yellow-300 transition">
                  الأجهزة
                </a>
                <a href="#software" className="hover:text-yellow-300 transition">
                  السوفت وير
                </a>
                <a href="#recharge" className="hover:text-yellow-300 transition">
                  شحن النقاط
                </a>
                <a href="#why-us" className="hover:text-yellow-300 transition">
                  لماذا GPS World
                </a>
                <a href="#how-to-choose" className="hover:text-yellow-300 transition">
                  كيف تختار؟
                </a>
                <a href="#faq" className="hover:text-yellow-300 transition">
                  الأسئلة الشائعة
                </a>
              </nav>

              <a
                href={whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:block rounded-xl bg-green-500 px-4 py-2 text-white font-bold hover:bg-green-600 transition shrink-0"
              >
                واتساب
              </a>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden rounded-xl border border-white/40 bg-blue-800 px-4 py-2 text-2xl font-bold hover:bg-blue-900 transition"
                aria-label="فتح القائمة"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? "✕" : "☰"}
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <nav
                className="lg:hidden mt-4 border-t border-blue-500 pt-4 pb-2"
                dir="rtl"
              >
                <div className="flex flex-col gap-2">
                  <Link href="/" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 font-bold hover:bg-blue-800 transition">
                    🏠 الرئيسية
                  </Link>
                  <a href="#products" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 font-bold hover:bg-blue-800 transition">
                    📦 الأجهزة
                  </a>
                  <a href="#software" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 font-bold hover:bg-blue-800 transition">
                    💻 السوفت وير
                  </a>
                  <a href="#recharge" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 font-bold hover:bg-blue-800 transition">
                    💳 شحن النقاط
                  </a>
                  <a href="#why-us" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 font-bold hover:bg-blue-800 transition">
                    ⭐ لماذا GPS World
                  </a>
                  <a href="#how-to-choose" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 font-bold hover:bg-blue-800 transition">
                    🔎 كيف تختار؟
                  </a>
                  <a href="#faq" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 font-bold hover:bg-blue-800 transition">
                    ❓ الأسئلة الشائعة
                  </a>
                  <Link
                    href="/solutions-gps"
                    onClick={closeMobileMenu}
                    className="rounded-xl px-4 py-3 text-center font-bold transition hover:brightness-110"
                    style={{ backgroundColor: "#0f766e", color: "#ffffff" }}
                  >
                    📚 شرح وحلول GPS
                  </Link>
                  <a
                    href={whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                    className="mt-2 rounded-xl bg-green-500 px-4 py-3 text-center font-bold hover:bg-green-600 transition"
                  >
                    🟢 تواصل معنا على واتساب
                  </a>
                </div>
              </nav>
            )}
          </div>
        </header>

        {/* Hero */}
        <section className="text-center py-24 px-5 bg-gray-50" dir="rtl">
          <div className="max-w-5xl mx-auto">
            <p className="text-blue-700 font-bold text-lg mb-4">
              GPS World Egypt
            </p>
            <h1 className="animate-hero-title text-4xl md:text-5xl font-extrabold leading-tight">
              أجهزة GPS وتتبع السيارات والمركبات في مصر
            </h1>

            <div className="mt-9 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="#products"
                className="rounded-xl bg-blue-600 px-7 py-4 text-white font-bold text-lg hover:bg-blue-700"
              >
                مشاهدة أجهزة GPS
              </a>
              <a
                href={whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-600 px-7 py-4 text-white font-bold text-lg hover:bg-green-700"
              >
                تواصل معنا على واتساب
              </a>
              <Link
                href="/comparison"
                className="rounded-xl px-7 py-4 font-extrabold text-lg shadow-lg ring-2 ring-orange-300 transition hover:ring-orange-400"
                style={{ backgroundColor: "#f97316", color: "#ffffff" }}
              >
                <span className="animate-comparison">
                  ⚖️ قارن بين أجهزة GPS
                </span>
              </Link>
              <Link
                href="/solutions-gps"
                className="rounded-xl px-7 py-4 font-extrabold text-lg shadow-lg transition hover:brightness-110"
                style={{ backgroundColor: "#0f766e", color: "#ffffff" }}
              >
                📚 شرح وحلول GPS
              </Link>
            </div>
          </div>
        </section>

        {/* App Download */}
        <section className="px-5 py-14 bg-blue-50" dir="rtl">
          <div className="max-w-5xl mx-auto rounded-3xl border border-blue-200 bg-white p-7 md:p-10 shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
              <Image
                src="/images/gps-world-app-icon.png"
                alt="GPS WORLD EGYPT App"
                width={180}
                height={180}
                className="w-36 h-36 md:w-44 md:h-44 rounded-3xl shadow-lg"
              />

              <div className="flex-1">
                <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
                  التطبيق الرسمي للأندرويد
                </span>

                <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-blue-950">
                  تطبيق GPS WORLD EGYPT
                </h2>

                <p className="mt-4 text-lg leading-9 text-gray-700">
                  أجهزة تتبع السيارات والمركبات ومعلوماتها وأسعارها في مكان واحد.
                  تصفح الأجهزة والصور والتفاصيل وتواصل معنا بسهولة من هاتفك.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://github.com/alaamasry/gpsworld-eg/releases/latest/download/gps-world-egypt.apk"
                    className="rounded-xl bg-green-600 px-7 py-4 text-center text-white font-extrabold text-lg shadow-lg transition hover:bg-green-700"
                  >
                    📲 حمّل التطبيق الآن
                  </a>

                  <Link
                    href="/download"
                    className="rounded-xl border-2 border-blue-600 px-7 py-4 text-center text-blue-700 font-bold text-lg transition hover:bg-blue-50"
                  >
                    تفاصيل التحميل والتثبيت
                  </Link>

                  <Link
                    href="/iphone-install"
                    className="rounded-xl bg-gray-900 px-7 py-4 text-center text-white font-extrabold text-lg shadow-lg transition hover:bg-black"
                  >
                     تثبيت على iPhone
                  </Link>
                </div>

                <p className="mt-4 text-sm text-gray-500">
                  Android • تحميل مباشر • APK
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Products */}
        <section id="products" className="max-w-7xl mx-auto py-16 px-5" dir="rtl">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold">
              أجهزة GPS وأجهزة جي بي اس المتوفرة
            </h2>
            <p className="mt-5 text-lg leading-9 text-gray-800">
              مجموعة من أجهزة GPS وأجهزة جي بي اس لتتبع السيارات والمركبات،
              تشمل أجهزة 2G و4G وأجهزة OBD وأجهزة مناسبة لاستخدامات متعددة.
              اختر الموديل المناسب لك وتعرف على تفاصيله أو تواصل معنا لمعرفة
              السعر.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
            {devices.map((device) => {
              const whatsappMessage =
                "مرحبًا، أريد معرفة سعر جهاز GPS موديل " + device.name;

              const whatsappUrl =
                whatsappBaseUrl + "?text=" + encodeURIComponent(whatsappMessage);

              return (
                <div
                  key={device.id}
                  className="border rounded-xl p-5 shadow-lg hover:shadow-2xl transition bg-white"
                >
                  <Image
                    src={device.image}
                    alt={
                      device.name +
                      " - جهاز GPS وجهاز جي بي اس لتتبع السيارات والمركبات في مصر"
                    }
                    width={300}
                    height={220}
                    className="rounded-lg w-full h-52 object-contain"
                  />

                  <span className="bg-blue-600 text-white text-sm px-3 py-1 rounded-full mt-4 inline-block font-bold">
                    {device.badge}
                  </span>

                  <h3 className="text-2xl font-bold mt-4 text-gray-900">
                    {device.name}
                  </h3>

                  <p className="mt-3 text-gray-700 leading-7">
                    {device.description}
                  </p>

                  <Link
                    href={"/devices/" + device.id}
                    className="mt-5 w-full border border-blue-600 text-blue-700 py-3 rounded-xl hover:bg-blue-50 block text-center font-bold text-lg"
                  >
                    تفاصيل الجهاز
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 block text-center font-bold text-lg overflow-hidden"
                  >
                    <span className="animate-price-move">
                      💰 لمعرفة السعر
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* Upcoming Devices */}
        <section className="mx-auto max-w-7xl px-5 pb-16" dir="rtl">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950">
              أجهزة GPS قريبًا
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-700">
              أجهزة جديدة سيتم الإعلان عن تفاصيلها قريبًا.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                id: "coming-satellite",
                icon: "🛰️",
                color: "border-blue-200 bg-blue-50",
              },
              {
                id: "coming-signal",
                icon: "📡",
                color: "border-violet-200 bg-violet-50",
              },
              {
                id: "coming-location",
                icon: "📍",
                color: "border-emerald-200 bg-emerald-50",
              },
            ].map((device) => (
              <div
                key={device.id}
                className={`rounded-2xl border p-7 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl ${device.color}`}
              >
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-sm">
                  {device.icon}
                </div>

                <span className="mt-5 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-bold text-amber-800">
                  قريبًا
                </span>

                <h3 className="mt-4 text-2xl font-extrabold text-blue-950">
                  جهاز جديد
                </h3>

                <p className="mt-3 leading-7 text-gray-700">
                  تفاصيل الموديل ومميزاته سيتم الإعلان عنها بعد اعتماد البيانات.
                </p>

                <Link
                  href={`/devices/${device.id}`}
                  className="mt-5 block w-full rounded-xl border border-blue-700 bg-white px-4 py-3 text-center font-bold text-blue-800 transition hover:bg-blue-700 hover:text-white"
                >
                  اعرف التفاصيل
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 px-5" dir="rtl">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center">
              الأسئلة الشائعة عن أجهزة GPS وأجهزة جي بي اس
            </h2>
            <p className="mt-5 text-lg leading-9 text-gray-800 text-center">
              إجابات على بعض الأسئلة التي يبحث عنها العملاء قبل شراء أو تركيب
              جهاز GPS أو جهاز جي بي اس لتتبع السيارات والمركبات.
            </p>

            <div className="mt-10 space-y-5">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-2xl border bg-white p-5 shadow-sm"
                >
                  <summary className="cursor-pointer text-xl font-extrabold">
                    {faq.question}
                  </summary>
                  <p className="mt-4 text-lg leading-8 text-gray-800">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Recharge */}
        <section id="recharge" className="py-14 px-5" dir="rtl">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold">
              شحن نقاط السيرفرات
            </h2>
            <p className="mt-5 text-lg leading-9 text-gray-800">
              لشحن نقاط السيرفر أو الاستفسار عن الباقات وتجديد خدمة المتابعة،
              تواصل معنا مباشرة على واتساب وسنساعدك في معرفة المطلوب حسب الجهاز
              والحساب المستخدم.
            </p>
            <a
              href={
                whatsappBaseUrl +
                "?text=" +
                encodeURIComponent(
                  "مرحبًا، أريد شحن نقاط السيرفر أو الاستفسار عن الباقة."
                )
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-7 rounded-xl bg-green-600 px-7 py-4 text-white font-bold text-lg hover:bg-green-700"
            >
              تواصل معنا لشحن النقاط
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-10 px-5" dir="rtl">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-extrabold">GPS World Egypt</h3>
                <p className="mt-4 text-lg leading-8 text-gray-200">
                  متخصصون في أجهزة GPS وأجهزة جي بي اس وتتبع السيارات والمركبات
                  في مصر، مع توفير المساعدة في اختيار الجهاز والتركيب والمتابعة.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-extrabold">روابط مهمة</h3>
                <ul className="mt-4 space-y-3 text-lg">
                  <li>
                    <Link href="/" className="hover:text-blue-300">
                      الرئيسية
                    </Link>
                  </li>
                  <li>
                    <a href="#products" className="hover:text-blue-300">
                      أجهزة GPS وأجهزة جي بي اس
                    </a>
                  </li>
                  <li>
                    <a href="#software" className="hover:text-blue-300">
                      السوفت وير
                    </a>
                  </li>
                  <li>
                    <a href="#recharge" className="hover:text-blue-300">
                      شحن النقاط
                    </a>
                  </li>
                  <li>
                    <a href="#why-us" className="hover:text-blue-300">
                      لماذا GPS World؟
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-blue-300">
                      الأسئلة الشائعة
                    </a>
                  </li>
                  <li>
                    <Link href="/solutions-gps" className="hover:text-blue-300">
                      📚 شرح وحلول GPS
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-extrabold">تواصل معنا</h3>
                <p className="mt-4 text-lg leading-8">
                  الهاتف:{" "}
                  <a
                    href="tel:01006687163"
                    className="font-bold hover:text-blue-300"
                  >
                    01006687163
                  </a>
                </p>
                <p className="mt-2 text-lg leading-8">
                  واتساب:{" "}
                  <a
                    href={whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:text-green-300"
                  >
                    تواصل معنا
                  </a>
                </p>
                <p className="mt-2 text-lg leading-8">القاهرة - مصر</p>
              </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-6 text-center text-lg">
              © {new Date().getFullYear()} GPS World Egypt - جميع الحقوق محفوظة.
            </div>
          </div>
        </footer>
        {/* Mobile Bottom Navigation */}
        <nav className="fixed bottom-0 inset-x-0 z-50 lg:hidden border-t border-gray-200 bg-white/95 backdrop-blur-md shadow-lg" dir="rtl" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          <div className="grid grid-cols-4 max-w-xl mx-auto">
            <Link href="/" className="flex flex-col items-center justify-center gap-1 py-3 text-gray-700">
              <span className="text-xl">🏠</span>
              <span className="text-xs font-bold">الرئيسية</span>
            </Link>
            <a href="#products" className="flex flex-col items-center justify-center gap-1 py-3 text-gray-700">
              <span className="text-xl">📦</span>
              <span className="text-xs font-bold">الأجهزة</span>
            </a>
            <a href="#recharge" className="flex flex-col items-center justify-center gap-1 py-3 text-gray-700">
              <span className="text-xl">💳</span>
              <span className="text-xs font-bold">شحن النقاط</span>
            </a>
            <a href={whatsappBaseUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 py-3 text-green-700">
              <span className="text-xl">💬</span>
              <span className="text-xs font-bold">تواصل معنا</span>
            </a>
          </div>
        </nav>
      </main>
    </>
  );
}
