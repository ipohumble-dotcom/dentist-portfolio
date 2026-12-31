import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

type Props = {
  size: number;
  /** سماكة القرص بالبكسل */
  depth: number;
  face: string;
  edge: string;
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** قرص ثلاثي الأبعاد بسماكة حقيقية: طبقات متراصة على المحور Z */
export default function Coin3D({ size, depth, face, edge, children, className, delay = 0 }: Props) {
  return (
    <span className={cn("coin3d", className)} style={{ width: size, height: size }}>
      <span className="coin3d-body" style={{ animationDelay: `${delay}s` }}>
        {Array.from({ length: depth - 1 }, (_, i) => (
          <span
            key={i}
            className="coin3d-layer"
            style={{ background: edge, transform: `translateZ(${i + 1 - depth / 2}px)` }}
          />
        ))}
        <span className="coin3d-face" style={{ background: face, transform: `translateZ(${depth / 2}px)` }}>
          {children}
        </span>
        <span
          className="coin3d-face"
          style={{ background: face, transform: `rotateY(180deg) translateZ(${depth / 2}px)` }}
        >
          {children}
        </span>
      </span>
    </span>
  );
}
