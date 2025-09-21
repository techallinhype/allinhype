"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/utils/cn";

export default function LinkItem({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={cn(
        "inline-block transition text-white-100/80 font-medium hover:text-white-100 not-md:py-4",
        isActive && "text-white-100"
      )}
      target={href.includes("http") ? "_blank" : "_self"}
    >
      {label}
    </Link>
  );
}
