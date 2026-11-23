import React from "react";
import { images, brand } from "../data/waenData";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-9 relative overflow-hidden bg-[#0D0414] border-t border-[rgba(181,151,197,0.18)] text-white">
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[120px] rounded-full pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(138, 87, 166, 0.4) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo on Left (with subtle light container for clear contrast) */}
          <div className="flex items-center gap-3">
            <a href="#hero" className="p-2 px-3 rounded-xl bg-white/95 backdrop-blur-md hover:bg-white transition-all shadow-md">
              <img
                src={images.logoWeb}
                alt="WAEN Pakistan Logo"
                className="h-9 w-auto object-contain"
                loading="lazy"
              />
            </a>
          </div>

          {/* Contact Strip in Center */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm font-medium text-[#E4D0F2]">
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#CDB4E8]" />
              <span>{brand.email}</span>
            </a>

            <a
              href={`tel:${brand.generalPhone}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#CDB4E8]" />
              <span>{brand.generalPhone}</span>
            </a>

            <div className="inline-flex items-center gap-1.5 text-[#B597C5]">
              <MapPin className="w-4 h-4 text-[#CDB4E8]" />
              <span>{brand.location}</span>
            </div>
          </div>

          {/* Social Icons & Scroll-To-Top on Right */}
          <div className="flex items-center gap-2.5">
            {["f", "ig", "in", "yt"].map((soc) => (
              <a
                key={soc}
                href="https://waen.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center text-xs font-bold hover:bg-[#6E308F] hover:border-[#8A57A6] transition-all shadow-sm"
              >
                {soc === "f"
                  ? "f"
                  : soc === "ig"
                  ? "📷"
                  : soc === "in"
                  ? "in"
                  : "▶"}
              </a>
            ))}

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#D8BCE8] hover:bg-[#6E308F] hover:text-white transition-all ml-1 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
