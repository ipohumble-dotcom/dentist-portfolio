import type { PointerEvent } from "react";
import { HeartHandshake, ShieldCheck, Users } from "lucide-react";
import clinicPhoto from "../assets/clinic.jpg";
import { CLINIC } from "../config";
import Logo from "./Logo";
import Reveal from "./Reveal";

const VALUES = [
  { icon: Users, title: "لكل العائلة", text: "نستقبل الأطفال والكبار." },
  { icon: HeartHandshake, title: "معاملة لطيفة", text: "نشرح لك كل خطوة قبل البدء." },
  { icon: ShieldCheck, title: "النظافة أولاً", text: "عناية بتعقيم الأدوات وسلامتك." },
];

/** ميلان ثلاثي الأبعاد للصورة مع حركة الفأرة */
const tilt = (e: PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
};

const resetTilt = (e: PointerEvent<HTMLDivElement>) => {
  e.currentTarget.style.transform = "";
};

export default function About() {
  return (
    <section id="clinic" className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="absolute -top-32 -right-32 size-96 rounded-full bg-brand/25 blur-3xl" />
      <Logo onDark className="pointer-events-none absolute -bottom-20 -left-20 h-[28rem] w-auto opacity-[0.06]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <div
            onPointerMove={tilt}
            onPointerLeave={resetTilt}
            className="relative transition-transform duration-200 ease-out"
          >
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-brand" />
            <figure className="relative overflow-hidden rounded-[2rem] bg-white">
              <img
                src={clinicPhoto}
                alt="داخل عيادة HAPPY TEETH: شعار العيادة على الحائط"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="absolute right-4 bottom-4 rounded-full bg-ink/80 px-4 py-2 text-sm backdrop-blur">
                من داخل عيادتنا
              </figcaption>
            </figure>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-semibold text-brand">La clinique</p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">تعرّف على طبيبك</h2>
          </Reveal>

          {/* بطاقة الطبيب */}
          <Reveal delay={120}>
            <div className="mt-7 rounded-[2rem] bg-white p-6 text-center text-ink">
              <p className="font-display text-2xl font-extrabold">طبيب أسنان</p>
              <p className="ltr font-display text-xl font-bold">Médecin dentiste</p>
              <div className="mt-4 rounded-full border-b-4 border-brand bg-black px-4 py-3.5 text-white">
                <p className="font-display text-xl font-bold sm:text-2xl">حطابي عبد القادر</p>
                <p className="ltr font-medium text-white/90">{CLINIC.doctorFr}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 leading-8 text-white/70">
              في <bdi>{CLINIC.brand}</bdi> نؤمن أن زيارة طبيب الأسنان يمكن أن تكون تجربة هادئة ومريحة. نستمع إليك،
              نفحص بعناية، ونقترح العلاج الأنسب لك ولعائلتك.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={250 + i * 100}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-brand hover:bg-white/10">
                  <v.icon className="size-7 text-brand" />
                  <h3 className="mt-3 font-bold">{v.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
