import { cn } from "@/utils/cn";

export type GradientTextProps = {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  enableGradient?: boolean;
};

export default function GradientText({
  children,
  className,
  as = "p",
  enableGradient = true,
}: GradientTextProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        "transition-all duration-300",
        enableGradient
          ? "bg-gradient-to-b from-[#97FCE4A3] to-[#97FCE4] bg-clip-text text-transparent"
          : "text-[#447F72]",
        className
      )}
    >
      {children}
    </Component>
  );
}
