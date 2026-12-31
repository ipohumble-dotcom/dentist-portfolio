// =====================================================================
//  بيانات العيادة — عدّل هنا فقط وسيتغيّر الموقع كله
// =====================================================================

export const CLINIC = {
  brand: "HAPPY TEETH",
  doctorAr: "الدكتور حطابي عبد القادر",
  doctorFr: "Dr. Hattabi Abdelkader",

  phone: "0663417038",
  phoneDisplay: "0663 41 70 38",
  // رقم الواتساب بالصيغة الدولية (213 = الجزائر) بدون + أو 0
  whatsapp: "213663417038",

  facebook: "https://www.facebook.com/profile.php?id=61550896602652",
  maps: "https://maps.app.goo.gl/4dRyZQNiisYrFSxZ7?g_st=ac",
  lat: 35.348041,
  lng: 1.3275516,

  addressAr: "61 طريق عين قاسمة، تيارت 14000",
  addressFr: "61 Route Ain Gasma, Tiaret 14000",

  // تقييم العيادة على خرائط Google (حدّثه عند الحاجة)
  rating: 4.5,
  reviews: 8,
};

// أوقات العمل بالدقائق من منتصف الليل. 5 = الجمعة (0 = الأحد)
export const HOURS = {
  open: 8 * 60 + 30,
  close: 17 * 60,
  closedDays: [5],
};

export const SERVICES = [
  {
    id: "checkup",
    icon: "search",
    title: "الفحص والاستشارة",
    fr: "Consultation",
    text: "فحص شامل للفم والأسنان وشرح واضح للحالة وخطة العلاج المناسبة لك.",
  },
  {
    id: "cleaning",
    icon: "sparkle",
    title: "تنظيف الأسنان وإزالة الجير",
    fr: "Détartrage",
    text: "إزالة الجير والتصبغات للمحافظة على لثة سليمة ونَفَس منعش.",
  },
  {
    id: "filling",
    icon: "filling",
    title: "الحشوات التجميلية",
    fr: "Soins conservateurs",
    text: "علاج التسوس بحشوات بلون السن تعيد له شكله ووظيفته.",
  },
  {
    id: "root",
    icon: "root",
    title: "علاج العصب",
    fr: "Endodontie",
    text: "علاج قنوات الجذور للتخلص من الألم والحفاظ على سنك الطبيعي.",
  },
  {
    id: "prosthesis",
    icon: "crown",
    title: "التيجان والتركيبات",
    fr: "Prothèse dentaire",
    text: "تيجان وجسور وأطقم أسنان تعيد لك راحة المضغ وثقة الابتسامة.",
  },
  {
    id: "kids",
    icon: "kids",
    title: "أسنان الأطفال",
    fr: "Soins pour enfants",
    text: "استقبال لطيف للصغار، ليكبروا دون خوف من طبيب الأسنان.",
  },
  {
    id: "whitening",
    icon: "shine",
    title: "تبييض الأسنان",
    fr: "Blanchiment",
    text: "ابتسامة أكثر إشراقاً بطريقة آمنة تحت إشراف الطبيب.",
  },
  {
    id: "urgent",
    icon: "bolt",
    title: "آلام الأسنان المستعجلة",
    fr: "Urgences dentaires",
    text: "ألم مفاجئ أو سن مكسور؟ اتصل بنا مباشرة لنوجّهك.",
  },
] as const;

export const telLink = `tel:${CLINIC.phone}`;

export const waLink = (message = "السلام عليكم، أريد حجز موعد في عيادة HAPPY TEETH.") =>
  `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
