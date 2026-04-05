import { clsx } from "clsx";

interface SectionLabelProps {
  text: string;
  icon?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionLabel({
  text,
  icon = true,
  light = false,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2 mb-4",
        className
      )}
    >
      {icon && (
        <span
          className={clsx(
            "text-[0.5rem]",
            light ? "text-white/70" : "text-[#D72323]"
          )}
          aria-hidden="true"
        >
          ▶
        </span>
      )}
      <span
        className={clsx(
          "text-[0.6875rem] font-medium tracking-[0.12em] uppercase",
          light ? "text-white/70" : "text-[#D72323]"
        )}
      >
        {text}
      </span>
    </div>
  );
}
