import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "icon";
}

const variants = {
  primary:
    "bg-brand-gradient text-white shadow-md shadow-teal-500/25 hover:shadow-lg hover:shadow-teal-500/35 hover:brightness-110",
  secondary:
    "bg-white text-teal-700 ring-1 ring-teal-200 hover:bg-teal-50 hover:ring-teal-300 shadow-sm",
  ghost: "text-slate-600 hover:bg-teal-50 hover:text-teal-700",
  danger:
    "bg-gradient-to-r from-rose-600 to-red-500 text-white shadow-md shadow-red-500/25 hover:brightness-110",
  outline:
    "border border-slate-200 bg-white/80 text-slate-700 backdrop-blur hover:border-teal-300 hover:text-teal-700 hover:bg-white shadow-sm",
};

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-9 px-4 text-sm",
  icon: "h-8 w-8",
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
