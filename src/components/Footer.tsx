import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="font-display text-2xl font-semibold tracking-wide">
              Estate<span className="text-gold">Prime</span>
            </span>
            <p className="font-body text-sm text-warm-light mt-3 leading-relaxed">
              Curating the world's finest properties for discerning clients since 2008.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="tel:+13105550142" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-gold/20 transition-colors">
                <Phone size={14} className="text-gold" />
              </a>
              <a href="mailto:info@estateprime.com" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-gold/20 transition-colors">
                <Mail size={14} className="text-gold" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="label-text text-gold mb-4">Properties</h4>
            <ul className="space-y-2.5">
              {['For Sale', 'For Rent', 'New Developments', 'Recently Sold'].map(item => (
                <li key={item}>
                  <Link to="/properties" className="font-body text-sm text-warm-light hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-text text-gold mb-4">Company</h4>
            <ul className="space-y-2.5">
              {['About Us', 'Our Agents', 'Careers', 'Press'].map(item => (
                <li key={item}>
                  <Link to="/about" className="font-body text-sm text-warm-light hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-text text-gold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-gold mt-1 flex-shrink-0" />
                <p className="font-body text-sm text-warm-light">9876 Wilshire Blvd, Suite 400<br />Beverly Hills, CA 90210</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gold flex-shrink-0" />
                <p className="font-body text-sm text-warm-light">(310) 555-0142</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-gold flex-shrink-0" />
                <p className="font-body text-sm text-warm-light">info@estateprime.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="section-container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-[11px] text-warm">&copy; 2025 EstatePrime. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="font-body text-[11px] text-warm hover:text-white transition-colors">Privacy</a>
            <a href="#" className="font-body text-[11px] text-warm hover:text-white transition-colors">Terms</a>
            <a href="#" className="font-body text-[11px] text-warm hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
