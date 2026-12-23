export type Device = {
  href?: string;
  id: string;
  name: string;
  image: string;
  description: string;
  badge: string;
  price: number | null;
};

// Kept as a safe display fallback until the devices table is created in Supabase.
export const fallbackDevices: Device[] = [
  { id: "gt06n-2g", name: "GT06N 2G", image: "/images/gt06n2g.jpeg", description: "جهاز تتبع GPS عملي للسيارات والمركبات، يوفر تحديد الموقع ومتابعة الحركة والتحكم في بعض وظائف السيارة حسب التجهيز.", badge: "متوفر", price: null },
  { id: "gt06n-4g", name: "GT06N 4G", image: "/images/GT06N 4G.jpeg", description: "جهاز تتبع GPS يعمل على شبكة 4G، مناسب لمتابعة السيارات والمركبات مع تحديد الموقع والتحكم عن بُعد حسب الإمكانيات.", badge: "متوفر", price: null },
  { id: "ev402-2g", name: "EV402", image: "/images/ev402.jpeg", description: "جهاز GPS لتتبع المركبات ومتابعة موقع السيارة وحركتها، مع مجموعة من وظائف الحماية والتنبيه.", badge: "متوفر", price: null },
  { id: "ev404-4g", name: "EV404", image: "/images/ev404.jpeg", description: "جهاز تتبع GPS مناسب للسيارات والمركبات، يوفر متابعة الموقع والحركة مع وظائف إضافية حسب نظام التشغيل والتجهيز.", badge: "متوفر", price: null },
  { id: "j16pro-max", name: "J16PRO Max", image: "/images/J16PRO max.jpeg", description: "جهاز تتبع GPS متطور لمتابعة المركبات ومعرفة موقعها وحركتها، مع خصائص إضافية تناسب احتياجات المستخدم.", badge: "متوفر", price: null },
  { id: "AK300", name: "AK300", image: "/images/AK300.jpeg", description: "جهاز تتبع GPS لمراقبة السيارات والمركبات وتحديد الموقع، مناسب للاستخدام الشخصي والتجاري.", badge: "متوفر", price: null },
  { id: "B100", name: "B100", image: "/images/B100.jpeg", description: "جهاز GPS لتتبع المركبات ومتابعة موقعها وحركتها، مع إمكانية الاستفادة من وظائف التنبيه والحماية.", badge: "متوفر", price: null },
  { id: "EV505", name: "EV505", image: "/images/EV505.jpeg", description: "جهاز تتبع GPS مناسب للسيارات والمركبات، يعمل بجهد 9V–90V DC ويوفر متابعة الموقع والحركة.", badge: "متوفر", price: null },
  { id: "tk303", name: "TK303", image: "/images/TK303.jpeg", description: "من أجهزة GPS الشهيرة لتتبع السيارات والمركبات، يوفر تحديد الموقع ومتابعة الحركة وعددًا من وظائف الحماية.", badge: "الأكثر مبيعًا", price: null },
  { id: "obd22", name: "OBD22", image: "/images/OBD22.jpeg", description: "جهاز تتبع GPS بتصميم OBD، مناسب للسيارات التي تحتوي على منفذ OBD، ويساعد على متابعة الموقع والحركة.", badge: "متوفر", price: null },
  { id: "obdvl505", name: "OBD VL505", image: "/images/OBDVL505.jpeg", description: "جهاز GPS بتصميم OBD لمتابعة السيارة وتحديد موقعها، مناسب للاستخدام السريع دون الحاجة إلى تركيب تقليدي.", badge: "متوفر", price: null },
  { id: "qbit", name: "QBIT", image: "/images/QBIT.jpeg", description: "جهاز تتبع GPS صغير الحجم لمتابعة المركبات ومعرفة الموقع والحركة، مناسب لمن يبحث عن جهاز عملي وسهل الاستخدام.", badge: "متوفر", price: null },
  { id: "w15l", name: "W15L", image: "/images/W15L.jpeg", description: "جهاز GPS لمتابعة المركبات وتحديد الموقع مع مجموعة من وظائف التنبيه والمتابعة حسب إعدادات الجهاز.", badge: "متوفر", price: null },
  { id: "at4", name: "AT4", image: "/images/AT4.jpeg", description: "جهاز تتبع GPS مناسب للسيارات والمركبات، يساعد على معرفة الموقع ومتابعة الحركة والاستفادة من وظائف الحماية.", badge: "متوفر", price: null },
  { id: "at4-plus", name: "AT4 PLUS", image: "/images/AT4 PLUS.jpeg", description: "نسخة متطورة من أجهزة AT4 لمتابعة المركبات وتحديد الموقع والاستفادة من وظائف إضافية حسب نظام الجهاز.", badge: "متوفر", price: null },
  { id: "ak300-pro", name: "AK300PRO", image: "/images/AK300PRO.jpeg", description: "جهاز تتبع GPS لمتابعة موقع السيارة وحركتها. تواصل معنا لمعرفة تفاصيل الموديل ومميزاته.", badge: "متوفر", price: null },
  { id: "pro-t90", name: "PRO T90", image: "/images/PRO-T90.jpeg", description: "جهاز تتبع GPS للسيارات، مع إمكانية إرسال تنبيه إلى التطبيق عند فتح باب السيارة من خلال توصيل سلك الجهاز بدائرة الباب.", badge: "متوفر", price: null },
];
