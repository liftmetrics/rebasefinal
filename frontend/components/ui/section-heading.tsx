import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  heading: string;
  subtext?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  heading,
  subtext,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {label && (
        <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
          {label}
        </p>
      )}
      <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.08] tracking-tight text-text-primary">
        {heading}
      </h2>
      {subtext && (
        <p
          className={cn(
            "mt-5 text-[18px] md:text-[20px] leading-[1.6] text-text-secondary max-w-[640px]",
            align === "center" && "mx-auto"
          )}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
