import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const neumorphicButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "neumorphic hover:neumorphic-pressed text-foreground",
        soft: "neumorphic-soft hover:neumorphic text-foreground",
        elevated: "neumorphic-elevated hover:neumorphic text-foreground",
        pressed: "neumorphic-pressed text-foreground",
        primary: "neumorphic hover:neumorphic-pressed text-fleet-primary",
        success: "neumorphic hover:neumorphic-pressed text-fleet-success",
        warning: "neumorphic hover:neumorphic-pressed text-fleet-warning", 
        danger: "neumorphic hover:neumorphic-pressed text-fleet-danger",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface NeumorphicButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof neumorphicButtonVariants> {
  asChild?: boolean;
}

const NeumorphicButton = React.forwardRef<HTMLButtonElement, NeumorphicButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(neumorphicButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
NeumorphicButton.displayName = "NeumorphicButton";

export { NeumorphicButton, neumorphicButtonVariants };