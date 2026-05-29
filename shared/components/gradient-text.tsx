import { cn } from "@/shared/lib/utils";

type GradientTextProps = {
  children: React.ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLSpanElement>;

/**
 * Строка с горизонтальным «радужным» градиентом (purple → magenta → coral),
 * через `background-clip: text` как на референсе.
 */
export function GradientText({ children, className, ...props }: GradientTextProps) {
  return (
    <span
      className={cn(
        "inline-block bg-clip-text font-bold text-transparent",
        "bg-[image:var(--accent-gradient)]",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
