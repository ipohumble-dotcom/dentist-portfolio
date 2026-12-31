import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CLINIC, telLink } from "../config";
import { cn } from "../utils/cn";
import Logo from "./Logo";

const LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#services", label: "خدماتنا" },
  { href: "#clinic", label: "العيادة" },
  { href: "#booking", label: "حجز موعد" },
  { href: "#location", label: "موقعنا" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 12);
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "bg-white/90 shadow-[0_8px_30px_rgb(22_17_18/0.07)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div
        className="absolute inset-x-0 top-0 h-1 origin-right bg-brand"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo className="h-12 w-11" />
          <span className="leading-tight">
            <span className="ltr block font-display text-lg font-extrabold tracking-wide text-brand">
              {CLINIC.brand}
            </span>
            <span className="ltr block text-right text-[9.5px] font-semibold tracking-[0.38em] text-ink">
              DENTAL CLINIC
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[15px] font-medium md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-right after:scale-x-0 after:bg-brand after:transition-transform hover:text-brand hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telLink}
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand sm:flex"
          >
            <Phone className="size-4" />
            <span className="ltr">{CLINIC.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ink/10 bg-white md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="القائمة"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-rise border-t border-ink/5 px-5 pt-2 pb-5 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/5 py-3.5 font-medium last:border-0"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
