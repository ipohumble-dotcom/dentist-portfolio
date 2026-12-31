import { MapPin, Phone } from "lucide-react";
import { CLINIC, telLink, waLink } from "../config";
import { FacebookIcon, WhatsAppIcon } from "./Icons";
import Coin3D from "./three/Coin3D";

function FacebookCoin({ size, depth }: { size: number; depth: number }) {
  return (
    <Coin3D size={size} depth={depth} face="#fff" edge="#0f5cc4">
      <FacebookIcon className="size-full text-[#1877f2]" />
    </Coin3D>
  );
}

function MapCoin({ size, depth, delay = 0.8 }: { size: number; depth: number; delay?: number }) {
  return (
    <Coin3D size={size} depth={depth} face="#da291c" edge="#8f140c" delay={delay}>
      <MapPin className="size-[58%] fill-white text-white [&>circle]:fill-brand [&>circle]:stroke-brand" />
    </Coin3D>
  );
}

const desktop = "rounded-full drop-shadow-lg transition-transform hover:scale-115";
const mobile = "flex min-w-0 flex-col items-center gap-1 rounded-2xl py-1.5 active:scale-95";

export default function FloatingActions() {
  return (
    <>
      {/* الحاسوب: أزرار عائمة ثلاثية الأبعاد */}
      <div className="fixed bottom-6 left-6 z-40 hidden flex-col gap-4 md:flex">
        <a href={CLINIC.maps} target="_blank" rel="noreferrer" aria-label="موقعنا على الخريطة" title="الخريطة" className={desktop}>
          <MapCoin size={56} depth={9} />
        </a>
        <a href={CLINIC.facebook} target="_blank" rel="noreferrer" aria-label="صفحتنا على فيسبوك" title="فيسبوك" className={desktop}>
          <FacebookCoin size={56} depth={9} />
        </a>
        <a href={waLink()} target="_blank" rel="noreferrer" aria-label="راسلنا على واتساب" title="واتساب" className={desktop}>
          <Coin3D size={56} depth={9} face="#1f9d55" edge="#116335" delay={1.6}>
            <WhatsAppIcon className="size-7" />
          </Coin3D>
        </a>
      </div>

      {/* الهاتف: شريط سفلي */}
      <nav className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-4 gap-1 rounded-3xl border border-ink/8 bg-white/95 p-1.5 text-xs font-semibold shadow-2xl backdrop-blur md:hidden">
        <a href={telLink} className={mobile}>
          <span className="grid size-9 place-items-center rounded-full bg-ink text-white">
            <Phone className="size-4" />
          </span>
          اتصل
        </a>
        <a href={waLink()} target="_blank" rel="noreferrer" className={mobile}>
          <span className="grid size-9 place-items-center rounded-full bg-[#1f9d55] text-white">
            <WhatsAppIcon className="size-5" />
          </span>
          واتساب
        </a>
        <a href={CLINIC.maps} target="_blank" rel="noreferrer" className={mobile}>
          <MapCoin size={36} depth={6} />
          الخريطة
        </a>
        <a href={CLINIC.facebook} target="_blank" rel="noreferrer" className={mobile}>
          <FacebookCoin size={36} depth={6} />
          فيسبوك
        </a>
      </nav>
    </>
  );
}
