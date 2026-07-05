import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
  ref?: React.Ref<any>;
}

export function TypographyH1({ children, className, ref }: TypographyProps) {
  return (
    <h1 ref={ref} className={cn("font-geist text-5xl md:text-7xl font-bold leading-[1.1] tracking-tighter text-text-main", className)}>
      {children}
    </h1>
  );
}

export function TypographyH2({ children, className, ref }: TypographyProps) {
  return (
    <h2 ref={ref} className={cn("font-geist text-4xl md:text-6xl font-bold leading-tight tracking-tight text-text-main", className)}>
      {children}
    </h2>
  );
}

export function TypographyH3({ children, className, ref }: TypographyProps) {
  return (
    <h3 ref={ref} className={cn("font-geist text-2xl md:text-4xl font-bold tracking-tight text-text-main", className)}>
      {children}
    </h3>
  );
}

export function TypographyH4({ children, className, ref }: TypographyProps) {
  return (
    <h4 ref={ref} className={cn("font-geist text-xl md:text-2xl font-bold tracking-tight text-text-main", className)}>
      {children}
    </h4>
  );
}

export function TypographyP({ children, className, ref }: TypographyProps) {
  return (
    <p ref={ref} className={cn("font-inter text-lg text-text-muted leading-relaxed", className)}>
      {children}
    </p>
  );
}

export function TypographyLead({ children, className, ref }: TypographyProps) {
  return (
    <p ref={ref} className={cn("font-inter text-xl text-text-muted leading-relaxed", className)}>
      {children}
    </p>
  );
}

export function TypographySmall({ children, className, ref }: TypographyProps) {
  return (
    <small ref={ref} className={cn("font-inter text-sm font-medium leading-none text-text-muted", className)}>
      {children}
    </small>
  );
}

export function TypographyLarge({ children, className, ref }: TypographyProps) {
  return (
    <div ref={ref} className={cn("font-inter text-lg font-semibold text-text-main", className)}>{children}</div>
  );
}
