import React, { useState } from "react";

export default function Footer() {
  const [imgError, setImgError] = useState(false);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#0d0d0d] text-white border-t border-[#1f1f1f] relative z-10 box-border mt-auto font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-12 sm:py-14 flex items-center justify-between flex-wrap gap-7 box-border">
        {/* Left: White Logo Card with Official WAEN Logo */}
        <a
          href="#top"
          onClick={scrollToTop}
          className="bg-white px-6 py-3 rounded-[10px] inline-flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.45)] min-h-[60px] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,0.6)] cursor-pointer"
          aria-label="WAEN Home"
        >
          {!imgError ? (
            <img
              src="/assets/waen-logo-full.png"
              alt="WAEN - Western Australia Education Network"
              className="h-11 max-w-[200px] object-contain block"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-[38px] h-[38px] rounded-[10px] bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] text-white grid place-items-center font-black text-[19px] shadow-[0_4px_12px_rgba(124,58,237,0.35)]">
                W
              </div>
              <div className="text-left">
                <strong className="text-[19px] font-black tracking-[-0.5px] text-[#1f0b3d] block leading-none">
                  WAEN
                </strong>
                <span className="text-[8px] font-extrabold tracking-[1.2px] text-[#6b5b82] uppercase block mt-0.5">
                  WESTERN AUSTRALIA EDUCATION NETWORK
                </span>
              </div>
            </div>
          )}
        </a>

        {/* Right: Social Media Icon Buttons */}
        <div className="flex items-center gap-3.5" aria-label="Social media links">
          <a
            href="https://www.facebook.com/share/1HMWXraBTa/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-xl bg-[#181818] border border-[#282828] text-gray-300 flex items-center justify-center transition-all duration-200 hover:bg-[#7c3aed] hover:border-[#7c3aed] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(124,58,237,0.4)] no-underline"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/waen.pakistan/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-xl bg-[#181818] border border-[#282828] text-gray-300 flex items-center justify-center transition-all duration-200 hover:bg-[#7c3aed] hover:border-[#7c3aed] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(124,58,237,0.4)] no-underline"
            aria-label="Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-xl bg-[#181818] border border-[#282828] text-gray-300 flex items-center justify-center transition-all duration-200 hover:bg-[#7c3aed] hover:border-[#7c3aed] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(124,58,237,0.4)] no-underline"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom Sub-Bar: Copyright Info */}
      <div className="bg-[#070707] border-t border-[#1a1a1a] px-6 sm:px-12 lg:px-20 py-5 box-border">
        <div className="max-w-[1440px] mx-auto flex justify-center items-center text-center flex-wrap gap-4 text-[13px] text-[#737373] font-medium box-border">
          <p className="m-0 leading-normal">
            © 2026 Western Australia Education Network. Developed by{" "}
            <a href="https://www.instagram.com/behzad_rehan/" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }} className="hover:underline">Behzad Rehan</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
