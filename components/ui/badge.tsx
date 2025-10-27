import * as React from "react";
import { cn } from "./cva";

export function Badge({ className, variant = "default", ...props }: any) {
  const styles = {
    default: "bg-black text-white",
    secondary: "bg-slate-100 text-slate-900",
    outline: "border border-slate-200 text-slate-700",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        styles[variant as keyof typeof styles],
        className
      )}
      {...props}
    />
  );
}
