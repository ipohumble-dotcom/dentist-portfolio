import { CHILD, GREY, RED } from "./logoPaths";
import { cn } from "../utils/cn";

type Props = {
  className?: string;
  animated?: boolean;
  /** للخلفيات الداكنة */
  onDark?: boolean;
};

export default function Logo({ className, animated, onDark }: Props) {
  return (
    <svg
      viewBox="95 20 360 420"
      className={cn(animated && "logo-animated", "overflow-visible", className)}
      role="img"
      aria-label="شعار HAPPY TEETH"
    >
      <path className="logo-part logo-red" d={RED} fill="#da291c" />
      <path className="logo-part logo-grey" d={GREY} fill={onDark ? "#b4b2b3" : "#9a9a9a"} />
      <path className="logo-part logo-child" d={CHILD} fill={onDark ? "#f1efef" : "#d9d9d9"} />
    </svg>
  );
}
