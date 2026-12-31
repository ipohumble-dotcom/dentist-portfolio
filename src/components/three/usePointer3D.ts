import { useEffect, useRef, useState, type PointerEvent } from "react";

/**
 * تدوير المشهد بالفأرة (حاسوب) أو بسحب الإصبع (هاتف)،
 * مع إيقاف الحركة عندما يكون المشهد خارج الشاشة لتوفير البطارية.
 */
export function usePointer3D() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const set = (x: number, y: number) => {
    ref.current?.style.setProperty("--px", x.toFixed(3));
    ref.current?.style.setProperty("--py", y.toFixed(3));
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const clamp = (n: number) => Math.max(-0.5, Math.min(0.5, n));
    set(clamp((e.clientX - r.left) / r.width - 0.5), clamp((e.clientY - r.top) / r.height - 0.5));
  };

  const reset = () => set(0, 0);

  return {
    seen,
    paused: !inView,
    bind: {
      ref,
      onPointerMove,
      onPointerLeave: reset,
      onPointerUp: reset,
      onPointerCancel: reset,
    },
  };
}
