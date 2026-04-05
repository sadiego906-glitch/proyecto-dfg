"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { Loader2 } from "lucide-react";
import type { ButtonVariant, ButtonSize } from "@/lib/types";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#D72323] text-white border border-[#D72323] hover:bg-[#B01C1C] hover:border-[#B01C1C] hover:shadow-[0_4px_24px_rgba(215,35,35,0.4)] active:bg-[#9a1818]",
  secondary:
    "bg-transparent text-[#D72323] border border-[#D72323] hover:bg-[#D72323] hover:text-white active:bg-[#B01C1C]",
  ghost:
    "bg-transparent text-white border border-transparent hover:text-[#D72323] active:text-[#B01C1C]",
  danger:
    "bg-[#D72323] text-white border border-[#D72323] hover:bg-[#B01C1C] hover:border-[#B01C1C]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-base uppercase tracking-[0.08em] font-medium",
};

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  loading = false,
  fullWidth = false,
  children,
  onClick,
  href,
  type = "button",
  disabled = false,
  className,
}: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 font-[500] rounded-[4px] transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#D72323] focus-visible:outline-offset-2",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    (disabled || loading) && "opacity-50 cursor-not-allowed pointer-events-none",
    className
  );

  const content = (
    <>
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {!loading && icon && iconPosition === "left" && icon}
      {children}
      {!loading && icon && iconPosition === "right" && icon}
    </>
  );

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
    >
      {content}
    </button>
  );
}
