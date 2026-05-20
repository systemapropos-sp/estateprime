import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Properties', href: '/properties' },
  { label: 'Agents', href: '/about' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}>
        <div className="section-container flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2">
            <span className={`font-display text-2xl md:text-3xl font-semibold tracking-wide transition-colors ${
              scrolled || location.pathname !== '/' ? 'text-charcoal' : 'text-white'
            }`}>
              Estate<span className="text-gold">Prime</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`px-4 py-2 font-body text-[13px] font-medium tracking-wide transition-colors rounded ${
                  location.pathname === link.href
                    ? 'text-gold'
                    : scrolled || location.pathname !== '/'
                      ? 'text-charcoal/70 hover:text-charcoal'
                      : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+13105550142" className={`flex items-center gap-2 font-body text-sm font-medium transition-colors ${
              scrolled || location.pathname !== '/' ? 'text-charcoal' : 'text-white'
            }`}>
              <Phone size={14} />
              (310) 555-0142
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden transition-colors ${scrolled || location.pathname !== '/' ? 'text-charcoal' : 'text-white'}`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-cream pt-20 lg:hidden">
          <div className="flex flex-col p-8 gap-2">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className="font-display text-2xl text-charcoal hover:text-gold transition-colors py-2"
              >
                {link.label}
              </Link>
            ))}
            <a href="tel:+13105550142" className="flex items-center gap-2 mt-4 font-body text-sm text-warm">
              <Phone size={16} />
              (310) 555-0142
            </a>
          </div>
        </div>
      )}
    </>
  );
}
