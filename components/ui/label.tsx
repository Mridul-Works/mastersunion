"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";

import { cn } from "@/lib/utils";

const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, onMouseDown, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn("ui-label", className)}
    onMouseDown={(event) => {
      // Double-clicking a label should select text only outside form controls.
      if (event.target instanceof Element && event.target.closest("button, input, select, textarea")) return;
      onMouseDown?.(event);
      if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
    }}
    {...props}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
