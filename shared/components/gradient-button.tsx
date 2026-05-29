import { Button } from "@/shared/components/button";
import { cn } from "@/shared/lib/utils";
import * as React from "react";

type GradientButtonProps = Omit<React.ComponentProps<typeof Button>, "variant">;

/**
 * CTA-кнопка с тем же градиентом, что и у GradientText (purple → magenta → coral).
 */
export function GradientButton({
  className,
  size = "default",
  ...props
}: GradientButtonProps) {
  return (
    <Button
      variant="gradient"
      size={size}
      className={cn("rounded-full px-6 font-semibold", className)}
      {...props}
    />
  );
}
