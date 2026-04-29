import { cn } from "@/lib/utils";

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "lg";
};

export function Button({
  variant = "primary",
  size = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      role="button"
      className={cn(
        "c-btn",
        "inline-flex min-h-11 items-center justify-center rounded-full font-medium cursor-pointer select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",

        variant === "primary"   && "c-btn--primary",
        variant === "secondary" && "c-btn--secondary",

        variant === "ghost" && [
          "c-btn--ghost",
          "bg-transparent text-text-secondary",
          "border border-transparent",
          "hover:text-text-primary hover:border-edge",
          "transition-[color,border-color,background-color,opacity] duration-[580ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]",
        ],

        size === "default" && "text-[15px] px-6 py-3.5 leading-none",
        size === "lg"      && "text-[16px] font-semibold px-8 h-[52px] leading-none",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
