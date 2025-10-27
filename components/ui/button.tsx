import * as React from "react";
import { cva, type VariantProps } from "./cva";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none border",
  {
    variants: {
      variant: {
        default: "bg-black text-white hover:opacity-90 border-black",
        outline: "bg-transparent text-black hover:bg-black/5 border-slate-300",
        secondary: "bg-slate-100 text-black hover:bg-slate-200 border-slate-200",
      },
      size: {
        default: "h-10 px-4 py-2",
        lg: "h-11 px-5",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? (props as any).href ? 'a' : 'span' : 'button';
    return (
      <Comp
        className={buttonVariants({ variant, size, className })}
        ref={ref as any}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
