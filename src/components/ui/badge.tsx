import React from "react";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "secondary";
  className?: string;
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors";

  const variants = {
    default: "bg-primary/10 text-primary",
    secondary: "bg-muted/60 text-muted-foreground",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
