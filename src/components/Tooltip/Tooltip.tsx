import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "pointer-events-none absolute z-50 w-max max-w-xs rounded-md px-3 py-1.5 text-xs font-medium opacity-0 shadow-md transition-all duration-150 group-hover:opacity-100 group-focus-within:opacity-100",
  {
    variants: {
      variant: {
        dark: "bg-slate-900 text-white",
        light: "border border-gray-200 bg-white text-gray-800",
        primary: "bg-indigo-600 text-white",
      },
      side: {
        top: "bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 group-hover:translate-y-0 group-focus-within:translate-y-0",
        right:
          "left-full top-1/2 ml-2 -translate-y-1/2 -translate-x-1 group-hover:translate-x-0 group-focus-within:translate-x-0",
        bottom:
          "left-1/2 top-full mt-2 -translate-x-1/2 -translate-y-1 group-hover:translate-y-0 group-focus-within:translate-y-0",
        left: "right-full top-1/2 mr-2 -translate-y-1/2 translate-x-1 group-hover:translate-x-0 group-focus-within:translate-x-0",
      },
    },
    defaultVariants: {
      variant: "dark",
      side: "top",
    },
  }
);

interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
  delay?: number;
  disabled?: boolean;
  tooltipClassName?: string;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      children,
      content,
      className,
      tooltipClassName,
      variant,
      side,
      delay = 0,
      disabled = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn("group relative inline-flex", className)}
        {...props}
      >
        {children}
        {!disabled && (
          <div
            role="tooltip"
            className={cn(tooltipVariants({ variant, side }), tooltipClassName)}
            style={{ transitionDelay: `${delay}ms` }}
          >
            {content}
          </div>
        )}
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip, tooltipVariants };
