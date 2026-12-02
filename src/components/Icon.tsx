import { icons, type IconName } from "@/content/icons";

type IconProps = {
  name: IconName;
  className?: string;
};

/** Decorative brand icon. Pair it with a visible text label. */
export function Icon({ name, className }: IconProps) {
  const { path, color } = icons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={path} />
    </svg>
  );
}
