import { ArrowUp, MapPin, Phone } from "lucide-react";
import { CLINIC, telLink, waLink } from "../config";
import { FacebookIcon, WhatsAppIcon } from "./Icons";
import Logo from "./Logo";

export default function Footer() {
  const socials = [
    { label: "فيسبوك", href: CLINIC.facebook, icon: <FacebookIcon className="size-5" />, hover: "hover:bg-[#1877f2]" },
    { label: "واتساب", href: waLink(), icon: <WhatsAppIcon className="size-5" />, hover: "hover:bg-[#1f9d55]" },
    { label: "الخريطة", href: CLINIC.maps, icon: <MapPin className="size-5" />, hover: "hover:bg-brand" },
    { label: "اتصال", href: telLink, icon: <Phone className="size-5" />, hover: "hover:bg-brand" },
  ];

  return (
    <footer className="bg-ink pt-16 pb-32 text-center text-white md:pb-10">
      <div className="mx-auto max-w-6xl px-5">
        <Logo onDark className="mx-auto h-24 w-auto" />
        <p className="ltr mt-3 font-display text-3xl font-extrabold tracking-wider text-brand">{CLINIC.brand}</p>
        <p className="ltr text-xs font-semibold tracking-[0.5em]">DENTAL CLINIC</p>
        <p className="mt-5 text-white/65">
          {CLINIC.doctorAr} — <bdi className="ltr">{CLINIC.doctorFr}</bdi>
        </p>

        <div className="mt-7 flex justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={s.label}
              title={s.label}
              className={`grid size-12 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 ${s.hover}`}
            >
              {s.icon}
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row">
          <span>
            © {new Date().getFullYear()} <bdi>{CLINIC.brand}</bdi> — جميع الحقوق محفوظة
          </span>
          <a href="#home" className="flex items-center gap-2 transition hover:text-white">
            العودة إلى الأعلى
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
