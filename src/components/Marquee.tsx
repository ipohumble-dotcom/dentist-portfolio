import { SERVICES } from "../config";
import { Sparkle } from "./Icons";

export default function Marquee() {
  // نكرر القائمة مرتين ليكون الدوران متواصلاً
  const items = [...SERVICES, ...SERVICES];
  return (
    <div className="relative z-10 -mx-2 -rotate-1 overflow-hidden bg-brand py-4 text-white shadow-lg" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-6 pl-6 font-display text-lg font-semibold whitespace-nowrap">
            {s.title}
            <Sparkle className="size-3.5 text-white/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
