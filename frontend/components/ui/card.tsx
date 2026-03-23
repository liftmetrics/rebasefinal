import { cn } from "@/lib/utils";

interface CardProps {
  variant?: "light" | "dark";
  className?: string;
  children: React.ReactNode;
}

export function Card({ variant = "light", className, children }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl transition-[transform,box-shadow,border-color] duration-[580ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]",
        variant === "light" &&
          "bg-surface-light border border-edge-soft",
        variant === "dark" &&
          "bg-surface-dark border border-edge-on-dark",
        "hover:-translate-y-0.5 hover:shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}
