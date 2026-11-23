import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { nav } from "../../data/content";
import { useSound } from "../Systems";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { playUi } = useSound();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (item: any) => {
    if (item.href) {
      if (item.href === '/') return location.pathname === '/';
      return location.pathname.startsWith(item.href);
    }
    return false;
  };

  return (
    <header style={{
      backgroundColor: '#ffffff',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 5%',
      boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 9999,
      fontFamily: '"Nunito Sans", system-ui, sans-serif'
    }}>
      {/* Left: Logo */}
      <Link
        to="/"
        aria-label="WAEN home"
        onClick={() => playUi("open")}
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <img 
          src="/assets/waen-logo.png" 
          alt="WAEN" 
          style={{ 
            height: '45px', 
            objectFit: 'contain',
            filter: 'brightness(0) contrast(100%)' // Making sure the logo is dark/black so it shows on white
          }} 
        />
      </Link>
      
      {/* Center: Navigation */}
      <nav style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
        {nav.map((item) => {
          const isCurrentlyActive = isActive(item);
          
          return (
            <div key={item.label} style={{ position: 'relative' }}>
              <Link
                to={item.href ?? "/"}
                onClick={() => playUi("open")}
                style={{
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  color: isCurrentlyActive ? '#f97316' : '#222222',
                  backgroundColor: isCurrentlyActive ? '#fff2ea' : 'transparent',
                  padding: '8px 18px',
                  borderRadius: '20px',
                  display: 'inline-block',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isCurrentlyActive) e.currentTarget.style.color = '#f97316';
                }}
                onMouseLeave={(e) => {
                  if (!isCurrentlyActive) e.currentTarget.style.color = '#222222';
                }}
              >
                {item.label}
              </Link>
            </div>
          );
        })}
      </nav>

      {/* Right: nurturing generations badge */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        padding: '12px 35px 12px 25px',
        background: '#ffffff',
        borderTopLeftRadius: '50px',
        borderBottomLeftRadius: '50px',
        borderTopRightRadius: '50px',
        borderBottomRightRadius: '50px',
        boxShadow: '15px 15px 35px rgba(200, 180, 255, 0.5), -5px -5px 15px rgba(255, 255, 255, 0.8)',
        lineHeight: 1.1,
        fontFamily: '"Inter", system-ui, sans-serif'
      }}>
        <span style={{ color: '#111111', fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.01em', marginBottom: '2px' }}>nurturing</span>
        <span style={{ color: '#4c1d95', fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.02em' }}>generations</span>
      </div>
    </header>
  );
}
