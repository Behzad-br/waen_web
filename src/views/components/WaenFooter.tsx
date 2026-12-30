import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Globe, Landmark, Mail, Phone } from "lucide-react";
import { contact } from "../../models/content";
import "./WaenFooter.css";

// Link opened when someone clicks the designer's name in the footer.
const DESIGNER_URL = "https://www.instagram.com/behzad_rehan/";

// General contact line (the information number on the Contact page).
const phoneLine = contact.offices.find((o) => o.label === "Information") ?? contact.offices[0];

export default function WaenFooter() {
  const [imgError, setImgError] = useState(false);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="waen-sitefooter">
      <div className="waen-sitefooter__top">
        {/* Left: White Logo Card with Official WAEN Logo */}
        <Link
          to="/"
          onClick={scrollToTop}
          className="waen-sitefooter__logo"
          aria-label="WAEN Home"
        >
          {!imgError ? (
            <img
              src="/assets/waen-logo-full.png"
              alt="WAEN - Western Australia Education Network"
              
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
                <span className="text-[8px] font-extrabold tracking-[1.2px] text-[#6b5b82] capitalize block mt-0.5">
                  Western Australia Education Network
                </span>
              </div>
            </div>
          )}
        </Link>

        {/* Middle: contact number, e-mail, WAEN website and SCSA website */}
        <ul className="waen-sitefooter__contact" aria-label="Contact details">
          <li>
            <a href={`tel:${phoneLine.tel}`}>
              <Phone aria-hidden="true" />
              {phoneLine.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`}>
              <Mail aria-hidden="true" />
              {contact.email}
            </a>
          </li>
          <li>
            <a href="https://waen.com.au/" target="_blank" rel="noopener noreferrer">
              <Globe aria-hidden="true" />
              waen.com.au
            </a>
          </li>
          <li>
            <a href="https://www.scsa.wa.edu.au/" target="_blank" rel="noopener noreferrer">
              <Landmark aria-hidden="true" />
              scsa.wa.edu.au
            </a>
          </li>
        </ul>

        {/* Right: Social Media Icon Buttons */}
        <div className="waen-sitefooter__social" aria-label="Social media links">
          <a
            href="https://www.facebook.com/share/1HMWXraBTa/"
            target="_blank"
            rel="noopener noreferrer"
            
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
      <div className="waen-sitefooter__bottom">
        <div>
          <p>
            WAEN Copyright 2026. Designed by{" "}
            {DESIGNER_URL ? (
              <a className="waen-sitefooter__designer" href={DESIGNER_URL} target="_blank" rel="noopener noreferrer">Behzad Rehan</a>
            ) : (
              <span className="waen-sitefooter__designer">Behzad Rehan</span>
            )}.
          </p>
        </div>
      </div>
    </footer>
  );
}
