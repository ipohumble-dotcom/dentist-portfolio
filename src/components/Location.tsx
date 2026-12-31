import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import streetSign from "../assets/street-sign.jpg";
import { CLINIC, HOURS, telLink } from "../config";
import { formatTime, useClinicStatus } from "../hooks/useClinicStatus";
import { cn } from "../utils/cn";
import { FacebookIcon } from "./Icons";
import Reveal from "./Reveal";

// ترتيب أيام الأسبوع في الجزائر يبدأ من السبت
const WEEK = [
  { day: 6, label: "السبت" },
  { day: 0, label: "الأحد" },
  { day: 1, label: "الإثنين" },
  { day: 2, label: "الثلاثاء" },
  { day: 3, label: "الأربعاء" },
  { day: 4, label: "الخميس" },
  { day: 5, label: "الجمعة" },
];

export default function Location() {
  const { day: today } = useClinicStatus();

  return (
    <section id="location" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="font-semibold text-brand">Nous trouver</p>
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">موقعنا في تيارت</h2>
        <p className="mt-4 leading-8 text-ink/65">{CLINIC.addressAr}</p>
        <p className="ltr text-sm text-stone">{CLINIC.addressFr}</p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="h-full">
          <div className="relative h-full min-h-[26rem] overflow-hidden rounded-[2rem] border border-ink/8 bg-mist/40 shadow-xl">
            <iframe
              title="موقع عيادة HAPPY TEETH على الخريطة"
              src={`https://maps.google.com/maps?q=${CLINIC.lat},${CLINIC.lng}&z=17&hl=ar&output=embed`}
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={CLINIC.maps}
              target="_blank"
              rel="noreferrer"
              className="absolute right-4 bottom-6 left-4 flex items-center justify-center gap-2.5 rounded-2xl bg-brand py-4 font-semibold text-white shadow-2xl transition hover:bg-brand-dark sm:left-auto sm:px-8"
            >
              <Navigation className="size-5" />
              افتح الاتجاهات في خرائط Google
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-[2rem] border border-ink/8 bg-white p-6 shadow-xl sm:p-8">
            <h3 className="flex items-center gap-2.5 text-xl font-bold">
              <Clock className="size-6 text-brand" />
              أوقات العمل
            </h3>
            <ul className="mt-4 space-y-1">
              {WEEK.map(({ day, label }) => {
                const closed = HOURS.closedDays.includes(day);
                return (
                  <li
                    key={day}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2",
                      today === day && "bg-ink font-semibold text-white",
                    )}
                  >
                    <span>
                      {label}
                      {today === day && <span className="mr-2 text-xs text-mist">(اليوم)</span>}
                    </span>
                    {closed ? (
                      <span className="text-brand">مغلق</span>
                    ) : (
                      <span className="ltr tabular-nums">
                        {formatTime(HOURS.open)} – {formatTime(HOURS.close)}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={telLink}
                className="flex items-center justify-center gap-2 rounded-2xl bg-blush py-3.5 font-semibold text-brand transition hover:bg-brand hover:text-white"
              >
                <Phone className="size-5" />
                اتصل بنا
              </a>
              <a
                href={CLINIC.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#1877f2]/10 py-3.5 font-semibold text-[#1565d0] transition hover:bg-[#1877f2] hover:text-white"
              >
                <FacebookIcon className="size-5" />
                فيسبوك
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white md:grid-cols-2">
          <div className="overflow-hidden">
            <img
              src={streetSign}
              alt="لافتة الدكتور حطابي عبد القادر في الشارع"
              className="aspect-[4/3] size-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <MapPin className="size-10 text-brand" />
            <h3 className="mt-4 text-2xl font-bold">ابحث عن هذه اللافتة</h3>
            <p className="mt-3 leading-8 text-white/65">
              عند وصولك إلى طريق عين قاسمة، ستدلّك لافتة الدكتور حطابي عبد القادر الحمراء والبيضاء إلى العيادة
              (رقم 61).
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
