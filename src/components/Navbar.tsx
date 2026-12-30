import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { emblemLogo, navItems } from '../data/siteData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-beige/70 py-3'
          : 'bg-ivory/85 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">
        {/* Brand Emblem + Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-sm"
          aria-label="BILAL INTERIOR home"
        >
          <span className="w-10 h-10 rounded-full overflow-hidden bg-white border border-beige/80 flex items-center justify-center shrink-0">
            <img
              src={emblemLogo}
              alt="BILAL INTERIOR Emblem"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="flex flex-col items-start text-left">
            <span className="font-sans text-base md:text-lg font-semibold tracking-[0.08em] text-charcoal whitespace-nowrap leading-tight">
              BILAL INTERIOR
            </span>
            <span className="text-[9px] md:text-[10px] font-normal tracking-[0.12em] uppercase text-muted group-hover:text-champagne transition-colors whitespace-nowrap leading-tight mt-0.5">
              complete interior design &amp; decoration
            </span>
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 cursor-pointer ${
                  isActive ? 'text-charcoal' : 'text-muted hover:text-charcoal'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-champagne transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex btn-primary py-2.5 px-5 text-[11px]"
          >
            Book a Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-charcoal border border-beige hover:border-charcoal transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-beige shadow-soft px-6 py-6"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-3 text-xs font-medium uppercase tracking-[0.2em] border-b border-ivory transition-colors cursor-pointer ${
                    activeSection === item.id ? 'text-champagne' : 'text-charcoal'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="btn-primary w-full mt-5"
              >
                Book a Consultation
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
