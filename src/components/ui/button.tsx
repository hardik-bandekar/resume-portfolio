import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "lg" | "icon";
};

export function Button({
  className = "",
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all focus:outline-none disabled:opacity-50";

  const variants = {
    default: "bg-purple-600 text-white hover:bg-purple-700",
    outline:
      "border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black",
    ghost: "text-gray-200 hover:bg-white/10",
  };

  const sizes = {
    default: "h-10 px-4 text-sm",
    lg: "h-12 px-8 text-lg",
    icon: "h-10 w-10",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
