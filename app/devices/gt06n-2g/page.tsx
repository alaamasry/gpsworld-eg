import Link from "next/link";
import type { Metadata } from "next";
import DeviceGallery from "../DeviceGallery";

export const metadata: Metadata = {
  title: "GT06N 2G | جهاز تتبع سيارات GPS في مصر",
  description:
    "جهاز GT06N 2G لتتبع السيارات والمركبات، يعمل على شبكة 2G بجهد 9–36 فولت، مع تتبع مباشر وسجل مسارات 3 أشهر وتنبيهات وميكروفون وزر SOS وإمكانية فصل المحرك.",
  keywords: [
    "GT06N",
    "GT06N 2G",
    "جهاز GT06N",
    "جهاز تتبع سيارات",
    "جهاز تتبع سيارة",
    "جهاز GPS للسيارات",
    "جهاز تتبع GPS",
    "GPS Tracker",
    "GPS Tracker مصر",
    "أجهزة GPS مصر",
    "جهاز تتبع السيارة",
    "تتبع السيارات",
    "تتبع المركبات",
    "تتبع السيارة من الموبايل",
    "جهاز تتبع بسلك",
    "GPS مصر",
    "GPS للسيارات",
    "جهاز GPS 2G",
    "جهاز تتبع 2G",
    "جهاز مراقبة السيارات",
    "جهاز تتبع مركبات",
  ],
  alternates: {
    canonical: "https://gpsworld-eg.com/devices/gt06n-2g",
  },
  openGraph: {
    title: "GT06N 2G | جهاز تتبع سيارات GPS في مصر",
    description:
      "تعرف على جهاز GT06N 2G لتتبع السيارات والمركبات، مع تتبع مباشر وسجل مسارات 3 أشهر وتنبيهات وميكروفون وزر SOS وإمكانية فصل المحرك.",
    url: "https://gpsworld-eg.com/devices/gt06n-2g",
    siteName: "GPS World Egypt",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/gt06n2g.jpeg",
        width: 650,
        height: 500,
        alt: "GT06N 2G جهاز تتبع سيارات GPS في مصر",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GT06N 2G | جهاز تتبع سيارات GPS في مصر",
    description:
      "جهاز GT06N 2G لتتبع السيارات والمركبات مع التتبع المباشر والتنبيهات وسجل المسارات ووظائف التحكم المتاحة.",
    images: ["/images/gt06n2g.jpeg"],
  },
};

const product = {
  name: "GT06N 2G",
  image: "/images/gt06n2g.jpeg",
  url: "https://gpsworld-eg.com/devices/gt06n-2g",
};

const whatsappNumber = "201006687163";

const whatsappInquiry = encodeURIComponent(
  "مرحبًا، أريد الاستفسار عن جهاز GT06N 2G"
);

const whatsappOrder = encodeURIComponent(
  "مرحبًا، أريد طلب جهاز GT06N 2G"
);

const faqs = [
  {
    question: "ما هو جهاز GT06N 2G؟",
    answer:
      "GT06N 2G هو جهاز تتبع GPS سلكي للسيارات والمركبات، يعمل على شبكة 2G، ويتيح متابعة موقع المركبة وحركتها بشكل مباشر، مع مجموعة من التنبيهات وإمكانية مراجعة سجل المسارات لمدة 3 أشهر.",
  },
  {
    question: "هل جهاز GT06N 2G مناسب لتتبع السيارات؟",
    answer:
      "نعم، جهاز GT06N 2G مناسب لتتبع السيارات والمركبات، ويمكن استخدامه في السيارات الملاكي والأجرة والشاحنات والموتوسيكلات وغيرها من المركبات التي تتوافق مع جهد التشغيل وطريقة التركيب.",
  },
  {
    question: "ما هو جهد تشغيل جهاز GT06N 2G؟",
    answer:
      "يعمل جهاز GT06N 2G على جهد من 9 إلى 36 فولت DC، لذلك يناسب مجموعة من السيارات والمركبات التي تعمل ضمن هذا النطاق.",
  },
  {
    question: "هل يمكن متابعة السيارة من الموبايل؟",
    answer:
      "نعم، يمكن متابعة السيارة من الموبايل أو الكمبيوتر من خلال نظام التتبع المتوافق مع الجهاز، حسب إعدادات الجهاز والنظام المستخدم.",
  },
  {
    question: "هل يحتفظ الجهاز بسجل خط السير؟",
    answer:
      "نعم، يمكن الاحتفاظ بتقارير ومسارات حركة السيارة لمدة تصل إلى 3 أشهر، للرجوع إليها ومراجعة التحركات والتوقفات والسرعات السابقة حسب النظام المستخدم.",
  },
  {
    question: "هل يدعم GT06N 2G فصل المحرك؟",
    answer:
      "نعم، يمكن فصل المحرك عن بُعد عند تركيب الريلاي والتوصيل بالطريقة الصحيحة، مع ضرورة تنفيذ دائرة الفصل بشكل آمن ومناسب للمركبة.",
  },
  {
    question: "هل يوجد ميكروفون في جهاز GT06N 2G؟",
    answer:
      "نعم، يدعم الجهاز توصيل ميكروفون خارجي للاستماع إلى الصوت داخل السيارة حسب تجهيز الجهاز والنظام المستخدم.",
  },
  {
    question: "هل يحتوي GT06N 2G على زر SOS؟",
    answer:
      "نعم، يمكن توصيل زر SOS بالجهاز لاستخدامه في حالات الطوارئ وإرسال تنبيه حسب إعدادات الجهاز والنظام المستخدم.",
  },
  {
    question: "ما سعة البطارية الداخلية في GT06N 2G؟",
    answer:
      "يحتوي الجهاز على بطارية داخلية احتياطية بسعة 450mAh، تساعد على استمرار الجهاز في العمل لفترة عند فصل مصدر الكهرباء الرئيسي عن المركبة.",
  },
  {
    question: "هل جهاز GT06N 2G يعمل على شبكة 4G؟",
    answer:
      "لا، هذا الإصدار من GT06N يعمل على شبكة 2G، لذلك يُفضل التأكد من توافر تغطية 2G في مكان استخدام المركبة قبل الشراء.",
  },
  {
    question: "كيف يتم تركيب جهاز GT06N 2G؟",
    answer:
      "يتم تركيب الجهاز داخل المركبة وتوصيله بالدائرة الكهربائية المناسبة، مع تركيب شريحة الاتصال وإعداد الجهاز وربطه بنظام التتبع. ويُفضل أن يتم التركيب بواسطة فني متخصص لضمان التوصيل الصحيح والحفاظ على سلامة الدائرة الكهربائية للمركبة.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: product.name,
      image: "https://gpsworld-eg.com/images/gt06n2g.jpeg",
      description:
        "جهاز GT06N 2G سلكي لتتبع السيارات والمركبات، يعمل على شبكة 2G بجهد 9–36 فولت، مع تتبع مباشر وسجل مسارات 3 أشهر وتنبيهات وميكروفون وزر SOS وإمكانية فصل المحرك.",
      url: product.url,
      brand: {
        "@type": "Brand",
        name: "GT06N",
      },
      category: "GPS Tracker",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "الرئيسية",
          item: "https://gpsworld-eg.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "أجهزة GPS",
          item: "https://gpsworld-eg.com/#products",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "GT06N 2G",
          item: product.url,
        },
      ],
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

export default function GT06N2GPage() {
  return (
    <main className="min-h-screen bg-gray-50" dir="rtl">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-blue-950 text-white shadow-lg">
        <div className="mx-auto max-w-7xl px-5 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex flex-col leading-tight transition hover:text-yellow-300">
              <span className="text-2xl font-extrabold md:text-3xl">
                GPS World Egypt
              </span>

              <span className="mt-1 text-xs text-blue-200 md:text-sm">
                حلول التتبع والمراقبة GPS
              </span>
            </Link>

            <Link
              href="/#products"
              className="rounded-xl bg-blue-900 px-4 py-3 font-bold transition hover:bg-blue-800"
            >
              📡 الأجهزة
            </Link>
          </div>
        </div>
      </header>

      {/* BACK */}
      <div className="mx-auto max-w-7xl px-5 pt-6">
        <Link
          href="/#products"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-900 px-5 py-3 font-bold text-white shadow-md transition hover:bg-blue-800"
        >
          ← العودة إلى الأجهزة
        </Link>
      </div>

      {/* PRODUCT HERO */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative">
            <DeviceGallery
              images={[
                "/images/gt06n2g.jpeg",
                "/images/gt06n2g-2.jpeg",
                "/images/gt06n2g-3.jpeg",
                "/images/gt06n2g-4.jpeg",
                "/images/gt06n2g-5.jpeg",
                "/images/gt06n2g-6.jpeg",
              ]}
              deviceName="GT06N 2G"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="mb-5 w-fit rounded-full bg-green-100 px-5 py-2 text-sm font-bold text-green-700">
              ✓ متوفر
            </span>

            <h1 className="text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl">
              جهاز GT06N 2G لتتبع السيارات والمركبات في مصر
            </h1>

            <p className="mt-3 text-xl font-bold text-blue-700">
              جهاز تتبع GPS سلكي عملي للسيارات والمركبات
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-600">
              إنت في الشغل أو بعيد عن عربيتك؟ تقدر تتابع مكانها وحركتها وسرعتها
              من خلال جهاز GT06N 2G، مع إمكانية مراجعة خط السير السابق
              والتنبيهات المرتبطة بحركة السيارة حسب إعدادات الجهاز والنظام.
            </p>

            <p className="mt-4 text-lg leading-9 text-gray-600">
              الجهاز يعمل على شبكة 2G، ويحتوي على بطارية داخلية 450mAh، ويدعم
              توصيل ميكروفون خارجي وزر SOS، بالإضافة إلى إمكانية فصل المحرك
              عن بُعد عند تركيب الريلاي والتوصيل بالطريقة الصحيحة.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href={
                  "https://wa.me/" +
                  whatsappNumber +
                  "?text=" +
                  whatsappInquiry
                }
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-600 px-6 py-4 text-center text-lg font-bold text-white shadow-lg transition hover:bg-green-700"
              >
                💬 استفسر عبر واتساب
              </a>

              <a
                href="tel:01006687163"
                className="rounded-xl bg-blue-900 px-6 py-4 text-center text-lg font-bold text-white shadow-lg transition hover:bg-blue-800"
              >
                📞 اتصل بنا
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT DETAILS */}
      <section className="mx-auto max-w-5xl px-5 pb-16">
        <div className="rounded-3xl bg-white p-8 shadow-md md:p-10">
          <h2 className="text-3xl font-extrabold text-blue-950">
            مميزات جهاز GPS GT06N 2G بالتفصيل
          </h2>

          <p className="mt-4 text-lg leading-9 text-gray-600">
            لو بتدور على جهاز تتبع GPS سلكي للسيارة، فـ GT06N 2G بيجمع بين
            التتبع المباشر ومتابعة السرعة وسجل الرحلات والتنبيهات، مع مجموعة
            من الوظائف الإضافية التي تساعدك في متابعة المركبة وتأمينها.
          </p>

          <div className="mt-10 space-y-10 text-lg leading-9 text-gray-700">
            {/* 1 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                1. التتبع والمراقبة المباشرة 📍
              </h3>

              <p className="mt-4">
                يتيح لك الجهاز متابعة موقع السيارة على الخريطة ومعرفة مكانها
                وحركتها أثناء التشغيل، بالإضافة إلى متابعة السرعة ومراجعة
                الرحلات والتحركات السابقة.
              </p>

              <ul className="mt-4 space-y-3">
                <li>
                  • <strong>تتبع مباشر:</strong> معرفة مكان السيارة وحركتها.
                </li>
                <li>
                  • <strong>متابعة السرعة:</strong> معرفة سرعة المركبة أثناء
                  الحركة.
                </li>
                <li>
                  • <strong>خط السير:</strong> مراجعة الرحلات والتحركات
                  السابقة.
                </li>
                <li>
                  • <strong>سجل المسارات:</strong> الاحتفاظ بتقارير ومسارات
                  الحركة لمدة تصل إلى <strong>3 أشهر</strong>.
                </li>
              </ul>
            </div>

            {/* 2 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                2. التحكم في السيارة عن بُعد 🛑
              </h3>

              <p className="mt-4">
                يمكن فصل المحرك عن بُعد عند تركيب الريلاي والتوصيل بالطريقة
                الصحيحة، مما يسمح بتنفيذ وظيفة فصل المحرك وفق تجهيز المركبة
                والنظام المستخدم.
              </p>

              <p className="mt-3">
                وظيفة فصل المحرك يجب أن يتم تنفيذها بطريقة آمنة وعلى دائرة
                مناسبة للمركبة، ويفضل أن تتم بواسطة فني متخصص.
              </p>
            </div>

            {/* 3 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                3. نظام الإنذارات والتنبيهات 🚨
              </h3>

              <p className="mt-4">
                الجهاز يدعم مجموعة من التنبيهات التي تساعدك على معرفة التغيرات
                المهمة في حالة السيارة أو حركتها، حسب إعدادات الجهاز والنظام.
              </p>

              <ul className="mt-4 space-y-3">
                <li>• تنبيه فصل الكهرباء أو العبث بتوصيلات الجهاز.</li>
                <li>• تنبيه الاهتزاز والحركة غير الطبيعية.</li>
                <li>• تنبيه سحب أو رفع السيارة حسب الإعدادات.</li>
                <li>
                  • <strong>السياج الجغرافي Geo-Fence:</strong> تنبيه عند دخول
                  السيارة أو خروجها من منطقة محددة.
                </li>
                <li>• تنبيه تجاوز السرعة المحددة.</li>
                <li>• تنبيه تشغيل وإيقاف السيارة ACC.</li>
              </ul>
            </div>

            {/* 4 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                4. الاستماع داخل السيارة 🎙️
              </h3>

              <p className="mt-4">
                يدعم الجهاز توصيل <strong>ميكروفون خارجي</strong> للاستماع إلى
                الصوت داخل السيارة، حسب تجهيز الجهاز وطريقة تشغيل الخدمة في
                النظام المستخدم.
              </p>
            </div>

            {/* 5 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                5. زر الاستغاثة SOS 🆘
              </h3>

              <p className="mt-4">
                يمكن توصيل زر <strong>SOS</strong> بالقرب من السائق، وعند الضغط
                عليه في حالة الطوارئ يتم إرسال تنبيه حسب إعدادات الجهاز والنظام
                المستخدم.
              </p>
            </div>

            {/* 6 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                6. البطارية الاحتياطية 🔋
              </h3>

              <p className="mt-4">
                يحتوي الجهاز على بطارية داخلية بسعة <strong>450mAh</strong>،
                تساعده على الاستمرار في العمل لفترة عند فصل مصدر الكهرباء
                الرئيسي عن السيارة.
              </p>
            </div>

            {/* 7 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                7. الشبكة وجهد التشغيل ⚙️
              </h3>

              <ul className="mt-4 space-y-3">
                <li>
                  • <strong>نوع الشبكة:</strong> 2G GSM.
                </li>
                <li>
                  • <strong>جهد التشغيل:</strong> من 9 إلى 36 فولت DC.
                </li>
                <li>
                  • يعمل مع المركبات التي تتوافق مع نطاق الجهد وطريقة التركيب.
                </li>
                <li>
                  • يمكن متابعة الجهاز من الهاتف أو الكمبيوتر من خلال نظام
                  التتبع المتوافق.
                </li>
              </ul>
            </div>

            {/* 8 */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                8. المقاس والوزن 📏
              </h3>

              <ul className="mt-4 space-y-3">
                <li>
                  • <strong>المقاس:</strong> 105.8 × 54.5 × 16.4 مم.
                </li>
                <li>
                  • <strong>الوزن:</strong> 96 جرامًا.
                </li>
                <li>
                  • حجمه مناسب للتركيب داخل السيارة واختيار مكان مناسب
                  للجهاز.
                </li>
              </ul>
            </div>

            {/* SUITABLE FOR */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                مناسب لمين؟ 🚗
              </h3>

              <p className="mt-4">
                جهاز GT06N 2G مناسب لمن يبحث عن جهاز GPS سلكي عملي لمتابعة
                السيارة أو المركبة، ويريد التتبع المباشر والسرعة وسجل المسارات
                والتنبيهات، مع إمكانية توصيل ميكروفون وزر SOS وفصل المحرك عند
                تركيب الريلاي والتوصيل الصحيح.
              </p>

              <ul className="mt-4 space-y-3">
                <li>• السيارات الملاكي.</li>
                <li>• سيارات الأجرة.</li>
                <li>• الشاحنات والمركبات التجارية.</li>
                <li>• الموتوسيكلات والمركبات المتوافقة مع جهد التشغيل.</li>
              </ul>
            </div>

            {/* IMPORTANT 2G NOTE */}
            <div className="rounded-2xl bg-yellow-50 p-6">
              <h3 className="text-2xl font-extrabold text-yellow-900">
                ⚠️ نقطة مهمة قبل الشراء
              </h3>

              <p className="mt-3 text-yellow-900">
                جهاز GT06N 2G يعمل على شبكة <strong>2G فقط</strong>، لذلك من
                المهم التأكد من توافر تغطية 2G في الأماكن التي ستستخدم فيها
                السيارة قبل الشراء.
              </p>
            </div>

            {/* WARRANTY */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-950">
                الضمان 🛡️
              </h3>

              <p className="mt-4 font-bold">سنة ضد عيوب الصناعة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FEATURES */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="rounded-3xl bg-white p-7 shadow-md">
          <h2 className="mb-6 text-2xl font-extrabold text-blue-950">
            ⭐ أهم مميزات جهاز GT06N 2G
          </h2>

          <ul className="grid gap-4 text-lg leading-8 text-gray-700 md:grid-cols-2">
            <li>📍 تتبع مباشر لموقع السيارة.</li>
            <li>🚗 متابعة السرعة وخط السير.</li>
            <li>📊 سجل مسارات لمدة 3 أشهر.</li>
            <li>🚨 تنبيهات الحركة والاهتزاز والسحب والسرعة.</li>
            <li>🗺️ دعم السياج الجغرافي Geo-Fence.</li>
            <li>🔌 تنبيه فصل الكهرباء أو العبث بالجهاز.</li>
            <li>🛑 إمكانية فصل المحرك مع الريلاي والتوصيل الصحيح.</li>
            <li>🎙️ دعم ميكروفون خارجي.</li>
            <li>🆘 دعم زر SOS.</li>
            <li>🔋 بطارية داخلية 450mAh.</li>
            <li>📡 يعمل على شبكة 2G.</li>
            <li>⚙️ جهد تشغيل من 9 إلى 36 فولت DC.</li>
          </ul>
        </div>
      </section>

      {/* COMPARISON CTA */}
      <section className="px-5 pb-16">
        <div
          id="comparison"
          className="mx-auto max-w-5xl rounded-3xl bg-blue-950 p-8 text-center text-white shadow-xl md:p-12"
        >
          <span className="text-sm font-bold text-blue-300">
            GT06N 2G
          </span>

          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            محتار بين GT06N 2G وجهاز تاني؟
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-9 text-blue-200">
            هنوضح لك الفرق بين الأجهزة من ناحية الشبكة والمميزات وطريقة
            الاستخدام، علشان تختار الجهاز الأنسب لسيارتك واحتياجاتك.
          </p>

          <Link
            href="/comparison"
            className="mt-7 inline-block rounded-xl bg-white px-8 py-4 text-lg font-extrabold text-blue-950 shadow-lg transition hover:bg-gray-100"
          >
            ⚖️ مقارنة بين الأجهزة
          </Link>

          <p className="mt-4 text-sm text-blue-300">
            اختر الجهاز الآخر من صفحة المقارنات عند توفر المقارنة.
          </p>
        </div>
      </section>

      {/* USE CASES */}
      <section className="bg-white px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
            🚗 استخدامات جهاز GT06N 2G
          </h2>

          <p className="mt-4 max-w-4xl text-lg leading-9 text-gray-600">
            يمكن استخدام جهاز GT06N 2G في السيارات والمركبات المختلفة التي
            تتوافق مع جهد التشغيل وطريقة التركيب، سواء للاستخدام الشخصي أو
            التجاري.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border bg-gray-50 p-6">
              <h3 className="text-xl font-extrabold text-blue-950">
                تتبع السيارات
              </h3>

              <p className="mt-3 text-lg leading-8 text-gray-700">
                متابعة موقع السيارة وحركتها ومعرفة السرعة ومراجعة سجل الرحلات
                السابقة.
              </p>
            </div>

            <div className="rounded-2xl border bg-gray-50 p-6">
              <h3 className="text-xl font-extrabold text-blue-950">
                متابعة المركبات
              </h3>

              <p className="mt-3 text-lg leading-8 text-gray-700">
                مناسب للمركبات الشخصية والتجارية التي تحتاج إلى متابعة الحركة
                والتنبيهات عن بُعد.
              </p>
            </div>

            <div className="rounded-2xl border bg-gray-50 p-6">
              <h3 className="text-xl font-extrabold text-blue-950">
                الاستخدام التجاري
              </h3>

              <p className="mt-3 text-lg leading-8 text-gray-700">
                يمكن استخدامه لمتابعة المركبات ضمن الأعمال والخدمات التي تحتاج
                إلى معرفة مواقع المركبات وتحركاتها.
              </p>
            </div>

            <div className="rounded-2xl border bg-gray-50 p-6">
              <h3 className="text-xl font-extrabold text-blue-950">
                المتابعة من الموبايل
              </h3>

              <p className="mt-3 text-lg leading-8 text-gray-700">
                يمكن متابعة المركبة من الهاتف أو الكمبيوتر من خلال النظام
                المتوافق مع الجهاز.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INSTALLATION */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl bg-blue-50 p-8 md:p-12">
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              🛠️ تركيب جهاز GT06N 2G
            </h2>

            <div className="mt-6 space-y-4 text-lg leading-9 text-gray-700">
              <p>
                يتم تركيب جهاز GT06N 2G داخل المركبة وتوصيله بالدائرة الكهربائية
                المناسبة، مع اختيار مكان مناسب يساعد على حماية الجهاز من العبث.
              </p>

              <p>
                يتم تركيب شريحة اتصال مناسبة داخل الجهاز حتى يستطيع إرسال
                واستقبال بيانات التتبع عبر شبكة 2G وربطه بنظام المتابعة المتوافق.
              </p>

              <p>
                عند الحاجة إلى وظيفة فصل المحرك، يتم تركيب الريلاي وتوصيله
                بالطريقة الصحيحة بما يتناسب مع دائرة السيارة الكهربائية.
              </p>

              <p>
                يُفضل أن يتم تركيب الجهاز بواسطة فني متخصص لضمان التوصيل
                الصحيح والحفاظ على سلامة الدائرة الكهربائية للمركبة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY GT06N */}
      <section className="bg-blue-50 px-5 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <span className="font-bold text-blue-700">
            GPS World Egypt
          </span>

          <h2 className="mt-2 text-3xl font-extrabold text-blue-950 md:text-4xl">
            لماذا تختار جهاز GT06N 2G؟
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-9 text-gray-600">
            لو هدفك الأساسي متابعة السيارة ومعرفة مكانها وحركتها والرجوع إلى
            سجل الرحلات، GT06N 2G يقدم مجموعة من الوظائف الأساسية في جهاز واحد،
            مع إمكانية إضافة بعض وظائف الأمان والتحكم حسب التجهيز والتركيب.
          </p>

          <div className="mt-8 grid gap-5 text-right sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-blue-950">
                📍 تتبع مباشر
              </h3>

              <p className="mt-2 leading-8 text-gray-600">
                متابعة موقع المركبة وحركتها وسرعتها من خلال نظام التتبع
                المتوافق.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-blue-950">
                📊 سجل 3 أشهر
              </h3>

              <p className="mt-2 leading-8 text-gray-600">
                إمكانية الرجوع إلى تقارير ومسارات المركبة السابقة لمدة تصل إلى
                3 أشهر.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-blue-950">
                🚨 تنبيهات متعددة
              </h3>

              <p className="mt-2 leading-8 text-gray-600">
                تنبيهات الحركة والاهتزاز والسرعة والسحب وفصل الكهرباء والسياج
                الجغرافي حسب الإعدادات.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-blue-950">
                🛑 وظائف أمان إضافية
              </h3>

              <p className="mt-2 leading-8 text-gray-600">
                دعم الميكروفون الخارجي وزر SOS وإمكانية فصل المحرك عند تركيب
                الريلاي والتوصيل الصحيح.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
          الأسئلة الشائعة عن جهاز GT06N 2G
        </h2>

        <p className="mt-4 text-lg leading-8 text-gray-600">
          أهم الأسئلة التي قد تحتاج إلى معرفتها قبل شراء أو تركيب جهاز تتبع
          GPS للسيارة أو المركبة.
        </p>

        <div className="mt-8 space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <summary className="cursor-pointer text-lg font-extrabold text-blue-950">
                {faq.question}
              </summary>

              <p className="mt-4 text-lg leading-8 text-gray-700">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* RELATED DEVICES */}
      <section className="bg-white px-5 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-extrabold text-blue-950">
            أجهزة GPS أخرى
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
            يمكنك مشاهدة باقي أجهزة GPS وأجهزة تتبع السيارات والمركبات المتاحة
            على GPS World Egypt واختيار الجهاز المناسب حسب نوع المركبة
            واحتياجاتك.
          </p>

          <Link
            href="/#products"
            className="mt-7 inline-block rounded-xl bg-blue-900 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-blue-800"
          >
            📡 مشاهدة جميع الأجهزة
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="rounded-3xl bg-blue-950 p-8 text-center text-white shadow-xl md:p-12">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            هل تريد معرفة المزيد عن جهاز GT06N 2G؟
          </h2>

          <p className="mt-4 text-lg leading-8 text-blue-200">
            تواصل معنا لمعرفة التفاصيل والتوفر والتركيب وطريقة تشغيل ومتابعة
            جهاز التتبع.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                whatsappOrder
              }
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-green-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-green-700"
            >
              💬 اطلب الجهاز عبر واتساب
            </a>

            <Link
              href="/#products"
              className="rounded-xl bg-white px-8 py-4 text-lg font-bold text-blue-950 transition hover:bg-gray-100"
            >
              📡 مشاهدة باقي الأجهزة
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 text-center">
          <h3 className="text-2xl font-extrabold">GPS World Egypt</h3>

          <p className="mt-3 text-blue-200">
            أجهزة GPS للتتبع والمراقبة في مصر
          </p>

          <p className="mt-5 text-blue-300">📞 01006687163</p>

          <a
            href="https://wa.me/201006687163"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-green-400 hover:text-green-300"
          >
            💬 تواصل معنا عبر واتساب
          </a>

          <div className="mt-8 border-t border-blue-800 pt-5 text-sm text-blue-300">
            © 2026 GPS World Egypt - جميع الحقوق محفوظة
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/201006687163"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="التواصل عبر واتساب"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl text-white shadow-2xl transition hover:bg-green-600"
      >
        💬
      </a>
    </main>
  );
}
