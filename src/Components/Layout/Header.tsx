"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Card from "../Card/Card";
import Logo from "../Icons/Logo";
import Button from "../Button/Button";
import MobileMenu from "./MobileMenu";
import LinkItem from "./LinkItem";
import toast from "react-hot-toast";

const links = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "Rewards",
    href: "#rewards",
  },
  {
    label: "Socials",
    href: "#socials",
  },
  {
    label: "Docs",
    href: "https://aih.gitbook.io/docs",
  },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (scrollPosition >= viewportHeight) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {!isSticky && (
        <header className="w-full md:w-auto relative">
          <Card className="pl-1 pr-2 py-1 w-full md:w-auto not-md:bg-transparent! not-md:border-none!">
            <nav className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-8">
                <Logo className="w-12 h-12" />
                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-8">
                  {links.map((link) => (
                    <li key={link.href}>
                      <LinkItem label={link.label} href={link.href} />
                    </li>
                  ))}
                </ul>
              </div>
              {/* Desktop Button */}
              <div className="hidden md:block">
                <Button
                  onClick={() => toast.success("Coming soon", { icon: null })}
                >
                  Get App
                </Button>
              </div>
              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white-100 hover:text-white-100/80 transition"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
            </nav>
          </Card>
        </header>
      )}

      <AnimatePresence>
        {isSticky && (
          <motion.header
            key="sticky-header"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-40 w-full md:w-auto sticky-header"
          >
            <div className="mt-4 max-w-[657px] container mx-auto px-4">
              <Card className="pl-1 pr-2 py-1 w-full md:w-auto bg-black/70 border-white-100/20">
                <nav className="flex items-center justify-between gap-8">
                  <div className="flex items-center gap-8">
                    <Logo className="w-12 h-12" />
                    {/* Desktop Menu */}
                    <ul className="hidden md:flex items-center gap-8">
                      {links.map((link) => (
                        <li key={link.href}>
                          <LinkItem label={link.label} href={link.href} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Desktop Button */}
                  <div className="hidden md:block">
                    <Button
                      onClick={() =>
                        toast.success("Coming soon", { icon: null })
                      }
                    >
                      Get App
                    </Button>
                  </div>
                  {/* Mobile Menu Button */}
                  <button
                    className="md:hidden text-white-100 hover:text-white-100/80 transition"
                    onClick={() => setIsMobileMenuOpen(true)}
                  >
                    <Menu size={24} />
                  </button>
                </nav>
              </Card>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <MobileMenu
        links={links}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
