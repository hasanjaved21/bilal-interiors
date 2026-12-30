import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { emblemLogo, navItems, services } from '../data/siteData';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3.5 cursor-pointer group"
              aria-label="Back to top"
            >
              <span className="w-12 h-12 rounded-full bg-white p-0.5 overflow-hidden shrink-0">
                <img
                  src={emblemLogo}
                  alt="BILAL INTERIOR Emblem"
                  className="w-full h-full object-contain rounded-full"
                />
              </span>
              <span className="flex flex-col items-start text-left">
                <span className="font-sans text-lg font-semibold tracking-[0.08em] text-white group-hover:text-champagne transition-colors leading-tight">
                  BILAL INTERIOR
                </span>
                <span className="text-[9px] font-normal tracking-[0.12em] uppercase text-champagne leading-tight mt-0.5">
                  complete interior design &amp; decoration
                </span>
              </span>
            </button>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Minimalist residential and commercial interiors crafted around calm proportion, tactile materials, and enduring craftsmanship.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { label: 'Instagram', icon: Instagram, target: 'contact' },
                { label: 'Facebook', icon: Facebook, target: 'contact' },
                { label: 'LinkedIn', icon: Linkedin, target: 'contact' },
                { label: 'Contact Inquiry', icon: Mail, target: 'contact' },
              ].map(({ label, icon: Icon, target }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigate(target)}
                  aria-label={label}
                  title={`${label} — connect via Contact section`}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/75 hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base text-white tracking-wide mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-white/70 hover:text-champagne transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base text-white tracking-wide mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-sm text-white/70 hover:text-champagne transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h4 className="font-serif text-base text-white tracking-wide mb-5">Contact</h4>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-champagne shrink-0 mt-1" />
                <span className="leading-relaxed">
                  Plot # 5 8/C, Opposite ARS Autos, Saeedabad Baldia Town Karachi
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-champagne shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5">
                  <a
                    href="tel:+923112910568"
                    className="hover:text-champagne transition-colors"
                  >
                    +92 311 2910568
                  </a>
                  <a
                    href="tel:+923462824312"
                    className="hover:text-champagne transition-colors"
                  >
                    0346-2824312
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs tracking-[0.12em] text-white/55">
          <p>© {new Date().getFullYear()} BILAL INTERIOR. All rights reserved.</p>
          <p className="text-champagne">Complete Interior Design &amp; Decoration</p>
        </div>
      </div>
    </footer>
  );
}
