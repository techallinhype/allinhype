import { useEffect } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../Button/Button";
import Logo from "../Icons/Logo";
import { cn } from "@/utils/cn";
import LinkItem from "./LinkItem";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: {
    label: string;
    href: string;
  }[];
}

export default function MobileMenu({
  isOpen,
  onClose,
  links,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={cn(
          "z-40 backdrop-blur-sm h-full inset-0 fixed",
          !isOpen && "hidden"
        )}
      />
      <div
        className={cn(
          "backdrop-blur-md fixed top-0 bottom-0 z-50 w-5/6 transition-all duration-300",
          isOpen
            ? "right-0 opacity-100"
            : "-right-full opacity-0 pointer-events-none"
        )}
      >
        <div className="h-full w-full flex flex-col">
          <div className="flex items-center justify-between p-4">
            <Logo className="w-12 h-12" />
            <button
              onClick={onClose}
              className="text-white-100 hover:text-white-100/80 transition"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col p-4">
            <ul>
              {links.map((link) => (
                <li
                  key={link.href}
                  className="not-md:border-b not-md:border-white-100/[12%] last:border-0"
                >
                  <LinkItem label={link.label} href={link.href} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="p-4">
            <Button
              className="w-full"
              onClick={() => toast.success("Coming soon", { icon: null })}
            >
              Get App
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
