import type { ReactNode } from "react";
import { Heart, MessageCircle, ThumbsUp } from "lucide-react";
import { cn } from "../../utils/cn";
import { FacebookIcon } from "../Icons";
import Coin3D from "./Coin3D";
import { usePointer3D } from "./usePointer3D";

const ORBIT: { icon: ReactNode; face: string; edge: string; angle: number }[] = [
  { icon: <ThumbsUp className="size-6 fill-white" />, face: "#1877f2", edge: "#0c4fa8", angle: 0 },
  { icon: <Heart className="size-6 fill-white" />, face: "#f0334f", edge: "#a8162c", angle: 120 },
  { icon: <MessageCircle className="size-6 fill-white" />, face: "#22b45a", edge: "#12753a", angle: 240 },
];

export default function FacebookScene() {
  const { paused, bind } = usePointer3D();

  return (
    <div
      {...bind}
      className={cn("scene3d fb-scene", paused && "is-paused")}
      role="img"
      aria-label="شعار فيسبوك ثلاثي الأبعاد تدور حوله أيقونات الإعجاب"
    >
      <div className="fb-stage">
        <div className="fb-shadow" />
        <div className="fb-center">
          <Coin3D size={140} depth={22} face="#fff" edge="#0f5cc4">
            <FacebookIcon className="size-full text-[#1877f2]" />
          </Coin3D>
        </div>

        {/* حلقة دوران مائلة في العمق */}
        <div className="fb-ring">
          <div className="fb-ring-spin">
            <span className="fb-ring-line" />
            {ORBIT.map((o) => (
              <div
                key={o.angle}
                className="fb-orbit-pos"
                style={{ transform: `rotateZ(${o.angle}deg) translateX(122px) rotateZ(-${o.angle}deg)` }}
              >
                <div className="fb-orbit-face">
                  <Coin3D size={46} depth={9} face={o.face} edge={o.edge}>
                    {o.icon}
                  </Coin3D>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
