import Logo from "../Logo";

const PIN = "M30 79C30 79 3 48 3 28C3 13 15 1 30 1S57 13 57 28C57 48 30 79 30 79Z";
const DEPTH = 12;

function Face({ transform }: { transform: string }) {
  return (
    <span className="pin3d-layer pin3d-face" style={{ transform }}>
      <svg viewBox="0 0 60 80" className="size-full">
        <path d={PIN} fill="#da291c" />
        <path d="M10 26C11 15 19 8 30 8" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" fill="none" />
        <circle cx="30" cy="29" r="19" fill="#fff" />
      </svg>
      <span className="absolute inset-x-0 top-[16%] flex justify-center">
        <Logo className="h-[30px] w-[27px]" />
      </span>
    </span>
  );
}

/** دبوس خريطة مجسّم يحمل شعار العيادة */
export default function Pin3D() {
  return (
    <span className="pin3d">
      {Array.from({ length: DEPTH - 1 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 60 80"
          className="pin3d-layer"
          style={{ transform: `translateZ(${i + 1 - DEPTH / 2}px)` }}
          aria-hidden="true"
        >
          <path d={PIN} fill="#8f140c" />
        </svg>
      ))}
      <Face transform={`translateZ(${DEPTH / 2}px)`} />
      <Face transform={`rotateY(180deg) translateZ(${DEPTH / 2}px)`} />
    </span>
  );
}
