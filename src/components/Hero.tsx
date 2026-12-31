import { CalendarHeart, Clock, Phone, Star } from "lucide-react";
import { CLINIC, telLink } from "../config";
import { useClinicStatus } from "../hooks/useClinicStatus";
import { cn } from "../utils/cn";
import { Sparkle } from "./Icons";
import Logo from "./Logo";

const SPARKLES = [
  { top: "14%", left: "8%", size: 20, delay: 0, color: "text-brand" },
  { top: "24%", left: "46%", size: 12, delay: 1.1, color: "text-stone" },
  { top: "68%", left: "4%", size: 14, delay: 2, color: "text-stone" },
  { top: "82%", left: "38%", size: 18, delay: 0.6, color: "text-brand" },
  { top: "12%", left: "78%", size: 10, delay: 1.7, color: "text-brand" },
  { top: "76%", left: "92%", size: 16, delay: 2.4, color: "text-stone" },
];

export default function Hero() {
  const status = useClinicStatus();

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-16 lg:pt-36 lg:pb-24">
      {/* خلفية */}
      <div className="dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="absolute -top-40 -left-40 size-[34rem] rounded-full bg-brand/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 size-[26rem] rounded-full bg-mist/50 blur-3xl" />
      {SPARKLES.map((s, i) => (
        <Sparkle
          key={i}
          className={cn("pointer-events-none absolute animate-twinkle", s.color)}
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 lg:gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-right">
          <div className="animate-rise inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-ink/8 bg-white px-4 py-2 text-sm shadow-sm">
            <span className="flex items-center gap-2 font-semibold">
              <span className="relative flex size-2.5">
                {status.isOpen && <span className="absolute inset-0 animate-ring rounded-full bg-emerald-500" />}
                <span className={cn("relative size-2.5 rounded-full", status.isOpen ? "bg-emerald-500" : "bg-brand")} />
              </span>
              {status.isOpen ? "مفتوح الآن" : "مغلق الآن"}
            </span>
            <span className="text-stone">{status.detail}</span>
          </div>

          <h1
            className="animate-rise mt-7 text-[2.6rem] leading-[1.35] font-black sm:text-6xl sm:leading-[1.3]"
            style={{ animationDelay: "0.12s" }}
          >
            ابتسامة سعيدة
            <br />
            لكل{" "}
            <span className="relative inline-block text-brand">
              العائلة
              <svg className="absolute -bottom-4 left-0 w-full" viewBox="0 0 200 34" fill="none" aria-hidden="true">
                <path
                  className="smile-stroke"
                  pathLength={1}
                  d="M8 6C50 36 150 36 192 6"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            className="animate-rise mx-auto mt-9 max-w-xl text-lg leading-9 text-ink/70 lg:mx-0"
            style={{ animationDelay: "0.24s" }}
          >
            عيادة <bdi className="font-semibold text-ink">{CLINIC.brand}</bdi> لطب الأسنان في تيارت، تحت إشراف{" "}
            <span className="font-semibold text-ink">{CLINIC.doctorAr}</span>. نعتني بأسنان الكبار والصغار في جو
            مريح ومطمئن.
          </p>

          <div
            className="animate-rise mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
            style={{ animationDelay: "0.36s" }}
          >
            <a
              href="#booking"
              className="group relative flex items-center gap-2.5 overflow-hidden rounded-full bg-brand px-8 py-4 font-semibold text-white shadow-xl shadow-brand/30 transition hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <CalendarHeart className="size-5" />
              احجز موعدك
            </a>
            <a
              href={telLink}
              className="flex items-center gap-2.5 rounded-full border-2 border-ink px-8 py-3.5 font-semibold transition hover:bg-ink hover:text-white"
            >
              <Phone className="size-5" />
              <span className="ltr">{CLINIC.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* الشعار المتحرك */}
        <div className="relative order-first mx-auto aspect-square w-full max-w-[16rem] sm:max-w-[26rem] lg:order-none">
          <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-brand/25">
            <span className="absolute top-1/2 -left-2 size-4 rounded-full bg-brand" />
            <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-stone" />
          </div>
          <div className="absolute inset-4 rounded-full bg-white sm:inset-7 shadow-[0_40px_90px_-20px_rgb(77_23_27/0.28)]" />
          <div className="absolute inset-4 flex flex-col sm:inset-7 items-center justify-center">
            <Logo animated className="h-[58%] w-auto" />
            <div className="animate-rise mt-2 text-center" style={{ animationDelay: "1.5s" }}>
              <div className="ltr font-display text-xl font-extrabold tracking-wider text-brand sm:text-3xl">
                {CLINIC.brand}
              </div>
              <div className="ltr text-[8px] font-semibold tracking-[0.5em] text-ink sm:text-xs">DENTAL CLINIC</div>
            </div>
          </div>

          <a
            href={CLINIC.maps}
            target="_blank"
            rel="noreferrer"
            className="absolute top-6 -right-1 hidden animate-float items-center sm:flex gap-2.5 rounded-2xl bg-white/95 px-4 py-3 shadow-xl sm:-right-4"
          >
            <Star className="size-7 fill-amber-400 text-amber-400" />
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold">{CLINIC.rating} / 5</span>
              <span className="block text-xs text-stone">{CLINIC.reviews} تقييمات على Google</span>
            </span>
          </a>
          <div className="absolute -bottom-3 -left-4 hidden animate-float-slow items-center gap-2.5 rounded-2xl bg-ink px-4 py-3 text-white shadow-xl sm:flex lg:-left-8">
            <Clock className="size-6 text-brand" />
            <span className="leading-tight">
              <span className="block text-sm font-semibold">السبت – الخميس</span>
              <span className="ltr block text-right text-xs text-mist">08:30 – 17:00</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
