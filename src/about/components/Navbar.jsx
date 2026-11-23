import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { images, brandColors } from "../data/waenData";

const navLinks = [
  { label: "Home", href: "#hero", active: true },
  { label: "Contact", href: "#contact", active: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(255, 255, 255, 0.88)"
          : "rgba(255, 255, 255, 0.70)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrolled ? "rgba(120, 70, 155, 0.14)" : "rgba(120, 70, 155, 0.08)"}`,
        boxShadow: scrolled ? "0 4px 24px rgba(80, 35, 110, 0.08)" : "none",
      }}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between h-20">
        {/* Official Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <img
            src={images.logoWeb}
            alt="WAEN Pakistan Logo"
            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            loading="eager"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative px-3.5 py-2 rounded-xl text-[14px] font-semibold transition-all duration-200 group ${
                link.active ? "text-[#4A1F63]" : "text-[#6F6875] hover:text-[#4A1F63]"
              }`}
            >
              <span>{link.label}</span>
              {link.active ? (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0.5 inset-x-3.5 h-[2.5px] rounded-full"
                  style={{ background: brandColors.activeUnderline }}
                />
              ) : (
                <span
                  className="absolute bottom-0.5 inset-x-3.5 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center"
                  style={{ background: brandColors.lavender }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            className="waen-btn-primary px-6 py-2.5 rounded-full text-sm font-bold tracking-wide"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="lg:hidden w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-colors"
          style={{ background: "rgba(238, 229, 246, 0.6)" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <motion.div
            animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
            className="w-5 h-0.5 rounded-full"
            style={{ background: brandColors.deepPlum }}
          />
          <motion.div
            animate={{ opacity: open ? 0 : 1 }}
            className="w-5 h-0.5 rounded-full"
            style={{ background: brandColors.deepPlum }}
          />
          <motion.div
            animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
            className="w-5 h-0.5 rounded-full"
            style={{ background: brandColors.deepPlum }}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden"
            style={{
              background: "rgba(255, 255, 255, 0.98)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              borderTop: "1px solid rgba(120, 70, 155, 0.12)",
            }}
          >
            <div className="px-6 py-5 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    link.active
                      ? "bg-[#EEE5F6] text-[#4A1F63]"
                      : "text-[#6F6875] hover:bg-[#F7F2FA] hover:text-[#4A1F63]"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.active && (
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: brandColors.activeUnderline }}
                    />
                  )}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="waen-btn-primary block text-center py-3 rounded-xl text-sm font-bold shadow-md"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
