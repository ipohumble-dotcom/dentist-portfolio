import { Navigation } from "lucide-react";
import { CLINIC } from "../config";
import { FacebookIcon } from "./Icons";
import Reveal from "./Reveal";
import FacebookScene from "./three/FacebookScene";
import MapScene from "./three/MapScene";

export default function Connect() {
  return (
    <section id="connect" className="mx-auto max-w-6xl px-5 pt-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="font-semibold text-brand">Suivez-nous</p>
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">زرنا وتابعنا</h2>
        <p className="mt-4 leading-8 text-ink/65">حرّك المجسمات بالفأرة أو اسحبها بإصبعك.</p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <article className="h-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#fff4f3] to-white p-4 shadow-xl ring-1 ring-ink/8 sm:p-6">
            <MapScene />
            <h3 className="mt-2 text-center text-xl font-bold">موقع العيادة على الخريطة</h3>
            <p className="mt-1 text-center text-ink/60">{CLINIC.addressAr}</p>
            <a
              href={CLINIC.maps}
              target="_blank"
              rel="noreferrer"
              className="btn3d mt-5 bg-brand [--edge:#8f140c]"
            >
              <Navigation className="size-5" />
              افتح في خرائط Google
            </a>
          </article>
        </Reveal>

        <Reveal delay={150} className="min-w-0">
          <article className="h-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#eef5ff] to-white p-4 shadow-xl ring-1 ring-ink/8 sm:p-6">
            <FacebookScene />
            <h3 className="mt-2 text-center text-xl font-bold">
              <bdi>Happy Teeth | Tiaret</bdi>
            </h3>
            <p className="mt-1 text-center text-ink/60">تابع جديد العيادة على صفحتنا.</p>
            <a
              href={CLINIC.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn3d mt-5 bg-[#1877f2] [--edge:#0c4fa8]"
            >
              <FacebookIcon className="size-5" />
              تابعنا على فيسبوك
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
