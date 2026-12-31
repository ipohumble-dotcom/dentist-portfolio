import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../utils/cn";
import Pin3D from "./Pin3D";
import { usePointer3D } from "./usePointer3D";

type BoxProps = {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  /** السطح، الواجهة، الجانب */
  colors?: [string, string, string];
  delay?: number;
  windows?: boolean;
  className?: string;
  children?: ReactNode;
  /** محتوى يظهر على الواجهة الأمامية */
  facade?: ReactNode;
};

const GREY: [string, string, string] = ["#f4f1f0", "#d5cfce", "#bdb5b4"];
const SAND: [string, string, string] = ["#f6e7cf", "#e4cba4", "#cbae85"];

/** مكعب ثلاثي الأبعاد: سطح وأربع واجهات */
function Box({ x, y, w, d, h, colors = GREY, delay = 0, windows = true, className, children, facade }: BoxProps) {
  const [top, front, side] = colors;
  const win = windows ? "box3d-windows" : "";
  const winSide = windows ? "box3d-windows-side" : "";
  return (
    <div
      className={cn("box3d", className)}
      style={{ left: x, top: y, width: w, height: d, transitionDelay: `${delay}ms` }}
    >
      <span className={win} style={{ bottom: 0, left: 0, width: w, height: h, backgroundColor: front, transformOrigin: "bottom", transform: "rotateX(-90deg)" }}>
        {facade}
      </span>
      <span className={win} style={{ top: 0, left: 0, width: w, height: h, backgroundColor: front, transformOrigin: "top", transform: "rotateX(90deg)" }} />
      <span className={winSide} style={{ top: 0, left: 0, width: h, height: d, backgroundColor: side, transformOrigin: "left", transform: "rotateY(-90deg)" }} />
      <span className={winSide} style={{ top: 0, right: 0, width: h, height: d, backgroundColor: side, transformOrigin: "right", transform: "rotateY(90deg)" }} />
      <span className="grid place-items-center" style={{ inset: 0, backgroundColor: top, transform: `translateZ(${h}px)` }}>
        {children}
      </span>
    </div>
  );
}

function Tree({ x, y }: { x: number; y: number }) {
  return (
    <div className="tree3d" style={{ left: x, top: y }}>
      <span />
    </div>
  );
}

export default function MapScene() {
  const { seen, paused, bind } = usePointer3D();

  return (
    <div
      {...bind}
      className={cn("scene3d map-scene", seen && "is-seen", paused && "is-paused")}
      role="img"
      aria-label="خريطة ثلاثية الأبعاد متحركة لموقع عيادة HAPPY TEETH على طريق عين قاسمة"
    >
      <div className="map-scale">
        <div className="map-tilt">
          <div className="map-sway">
            {/* سُمك قاعدة الخريطة */}
            {[2, 4, 6, 8, 10, 12].map((z) => (
              <div key={z} className="map-slab" style={{ transform: `translateZ(-${z}px)` }} />
            ))}
            <div className="map-ground">
              <div className="map-road map-road-main">
                <span>طريق عين قاسمة</span>
              </div>
              <div className="map-road map-road-side" />
              <div className="map-park" />
            </div>

            <Box x={18} y={20} w={52} d={46} h={38} delay={80} />
            <Box x={84} y={24} w={40} d={40} h={24} colors={SAND} delay={160} />
            <Box x={206} y={18} w={54} d={44} h={50} delay={240} />
            <Box x={22} y={90} w={44} d={40} h={28} colors={SAND} delay={320} />
            <Box x={212} y={198} w={48} d={52} h={34} delay={400} />
            <Box x={22} y={214} w={50} d={44} h={15} delay={480} />
            <Box x={92} y={226} w={42} d={36} h={17} colors={SAND} delay={560} />

            {/* العيادة */}
            <Box
              x={124}
              y={90}
              w={70}
              d={52}
              h={44}
              colors={["#ffffff", "#da291c", "#a81a10"]}
              delay={700}
              windows={false}
              facade={
                <span className="flex size-full flex-col items-center justify-center gap-0.5">
                  <span className="rounded-[3px] bg-white px-1 text-[8px] leading-3 font-black whitespace-nowrap text-brand">
                    HAPPY TEETH
                  </span>
                  <span className="text-[13px] leading-4 font-black text-white">61</span>
                </span>
              }
            />

            {/* موجات حول العيادة على الأرض */}
            <div className="map-ring" />
            <div className="map-ring" style={{ animationDelay: "1s" }} />

            <Tree x={96} y={102} />
            <Tree x={232} y={108} />
            <Tree x={236} y={82} />
            <Tree x={166} y={230} />
            <Tree x={186} y={214} />

            <div className="map-car">
              <Box x={0} y={0} w={28} d={14} h={9} colors={["#ffd65a", "#f2b705", "#cc9700"]} windows={false}>
                <span className="block h-2.5 w-3 rounded-[2px] bg-ink/70" />
              </Box>
            </div>

            <div className="map-pin-anchor" style={{ "--x": "159px", "--y": "116px" } as CSSProperties}>
              <div className="map-pin-bounce">
                <div className="map-pin-spin">
                  <Pin3D />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
