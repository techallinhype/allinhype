"use client";

import Link from "next/link";

import { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  as?: "link" | "button";
  href?: string;
}

export default function Button({
  className,
  variant = "primary",
  children,
  as = "button",
  href,
  ...props
}: ButtonProps) {
  if (as === "link") {
    return (
      <Link
        className={cn(
          "px-6 py-2 rounded-lg font-medium transition-all duration-200",
          variant === "primary" &&
            "bg-[#307665] text-white-100 hover:bg-[#1B4B3E]/90 border-2 border-[#FFFFFF1F] text-sm md:text-body-1 font-semibold",
          variant === "secondary" &&
            "bg-white/10 border-2 border-white-100/10 text-white-100 hover:bg-white/20 backdrop-blur-md text-sm md:text-body-1",
          variant === "outline" &&
            "border border-white-100/10 text-white-100 hover:bg-white-100/20 text-xs md:text-body-1 font-semibold",
          className
        )}
        href={href ?? "#"}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      className={cn(
        "px-6 py-2 rounded-lg font-medium transition-all duration-200",
        variant === "primary" &&
          "bg-[#307665] text-white-100 hover:bg-[#1B4B3E]/90 border-2 border-[#FFFFFF1F] text-sm md:text-body-1 font-semibold",
        variant === "secondary" &&
          "bg-white/10 border-2 border-white-100/10 text-white-100 hover:bg-white/20 backdrop-blur-md text-sm md:text-body-1",
        variant === "outline" &&
          "border border-white-100/10 text-white-100 hover:bg-white-100/20 text-xs md:text-body-1 font-semibold",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
