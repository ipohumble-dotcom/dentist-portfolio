import type { MouseEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { SERVICES } from "../config";
import { ToothIcon } from "./Icons";
import Reveal from "./Reveal";

const trackPointer = (e: MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

export default function Services({ onPick }: { onPick: (service: string) => void }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="font-semibold text-brand">Nos soins</p>
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">خدماتنا لصحة أسنانكم</h2>
        <p className="mt-4 leading-8 text-ink/65">اختر الخدمة التي تحتاجها وسنجهّز لك طلب الموعد مباشرة.</p>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={(i % 4) * 100}>
            <a
              href="#booking"
              onClick={() => onPick(s.title)}
              onMouseMove={trackPointer}
              className="spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white p-4 sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/10"
            >
              <span className="grid size-14 place-items-center sm:size-16 rounded-2xl bg-blush text-brand transition duration-500 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
                <ToothIcon name={s.icon} className="size-9" />
              </span>
              <h3 className="mt-4 text-base leading-7 font-bold sm:mt-5 sm:text-lg">{s.title}</h3>
              <span className="ltr mt-0.5 block text-right text-xs font-medium text-stone">{s.fr}</span>
              <p className="mt-2 flex-1 text-[13px] leading-6 text-ink/65 sm:mt-3 sm:text-[15px] sm:leading-7">{s.text}</p>
              <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-brand">
                احجز الآن
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1.5" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
