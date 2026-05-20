import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Phone, Users, Home as HomeIcon, TrendingUp } from 'lucide-react';
import { properties, testimonials } from '@/data/properties';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function formatPrice(price: number, type: 'sale' | 'rent') {
  if (type === 'rent') return `$${price.toLocaleString()}/mo`;
  if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
  return `$${(price / 1000).toFixed(0)}K`;
}

export default function Home() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-text', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.3 });
      gsap.fromTo('.animate-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });
    });
    return () => ctx.revert();
  }, []);

  const featured = properties.filter(p => p.type === 'sale').slice(0, 3);
  const forRent = properties.filter(p => p.type === 'rent').slice(0, 2);

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/property-01.jpg" alt="Luxury Estate" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/20" />
        </div>
        <div className="relative z-10 section-container w-full py-28">
          <div className="max-w-xl">
            <span className="hero-text label-text text-gold block mb-4">Beverly Hills, CA</span>
            <h1 className="hero-text font-display text-5xl sm:text-6xl md:text-7xl text-white leading-[0.95] font-semibold">
              Exceptional<br />
              <em className="text-gold">Properties</em>,<br />
              Exceptional<br />
              Lives.
            </h1>
            <p className="hero-text font-body text-base text-white/70 mt-6 max-w-md leading-relaxed font-light">
              Curating the world's finest luxury homes for discerning buyers. Over $2 billion in sales and an unmatched portfolio of extraordinary properties.
            </p>
            <div className="hero-text flex flex-wrap gap-3 mt-8">
              <Link to="/properties" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-white font-body text-sm font-semibold tracking-wide rounded hover:bg-gold-dark transition-colors">
                View Properties <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/25 text-white font-body text-sm font-medium tracking-wide rounded hover:bg-white/5 transition-colors">
                <Phone size={16} /> Contact Us
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="hero-text absolute bottom-10 right-10 hidden lg:grid grid-cols-3 gap-6 bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10">
            {[
              { value: '$2.4B+', label: 'In Sales' },
              { value: '450+', label: 'Properties Sold' },
              { value: '17', label: 'Years Experience' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="font-display text-2xl font-semibold text-white">{s.value}</p>
                <p className="font-body text-[10px] text-white/50 uppercase tracking-wider mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section ref={sectionRef} className="py-20 md:py-28 bg-cream">
        <div className="section-container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="label-text text-gold block mb-2">Featured</span>
              <h2 className="font-display text-4xl md:text-5xl text-charcoal font-semibold">Properties for Sale</h2>
            </div>
            <Link to="/properties" className="hidden sm:inline-flex items-center gap-1 font-body text-sm text-warm hover:text-gold transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(prop => (
              <Link to={`/property/${prop.id}`} key={prop.id} className="animate-card group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={prop.image} alt={prop.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gold text-white text-[11px] font-semibold uppercase tracking-wider rounded">For Sale</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <p className="font-display text-2xl font-semibold text-white">{formatPrice(prop.price, 'sale')}</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl text-charcoal font-semibold group-hover:text-gold transition-colors">{prop.title}</h3>
                  <p className="font-body text-sm text-warm mt-1">{prop.address}, {prop.city}</p>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-sand">
                    <span className="font-body text-xs text-warm"><strong className="text-charcoal">{prop.bedrooms}</strong> Beds</span>
                    <span className="font-body text-xs text-warm"><strong className="text-charcoal">{prop.bathrooms}</strong> Baths</span>
                    <span className="font-body text-xs text-warm"><strong className="text-charcoal">{prop.sqft.toLocaleString()}</strong> Sq Ft</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <img src="/images/interior-01.jpg" alt="Interior" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="label-text text-gold block mb-3">About EstatePrime</span>
              <h2 className="font-display text-4xl md:text-5xl text-charcoal font-semibold leading-tight">A Legacy of<br />Luxury Real Estate</h2>
              <p className="font-body text-sm text-warm leading-relaxed mt-5">
                For over seventeen years, EstatePrime has represented the most prestigious properties across the United States. 
                Our team of seasoned advisors combines deep market expertise with an unwavering commitment to client service.
              </p>
              <p className="font-body text-sm text-warm leading-relaxed mt-3">
                From Malibu oceanfront estates to Manhattan penthouses, we curate opportunities that match 
                the extraordinary lifestyles of our clientele.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-8">
                {[
                  { icon: HomeIcon, stat: '450+', label: 'Properties' },
                  { icon: Users, stat: '3', label: 'Expert Agents' },
                  { icon: TrendingUp, stat: '$2.4B', label: 'In Sales' },
                ].map(item => (
                  <div key={item.label} className="text-center">
                    <item.icon size={20} className="text-gold mx-auto mb-2" strokeWidth={1.5} />
                    <p className="font-display text-xl font-semibold text-charcoal">{item.stat}</p>
                    <p className="font-body text-[10px] text-warm uppercase tracking-wider">{item.label}</p>
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 mt-8 font-body text-sm font-medium text-charcoal hover:text-gold transition-colors border-b border-charcoal/20 pb-1 hover:border-gold">
                Meet Our Team <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* For Rent */}
      {forRent.length > 0 && (
        <section className="py-20 md:py-28 bg-cream">
          <div className="section-container">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="label-text text-gold block mb-2">Premium Rentals</span>
                <h2 className="font-display text-4xl md:text-5xl text-charcoal font-semibold">For Rent</h2>
              </div>
              <Link to="/properties?type=rent" className="hidden sm:inline-flex items-center gap-1 font-body text-sm text-warm hover:text-gold transition-colors">
                View All <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {forRent.map(prop => (
                <Link to={`/property/${prop.id}`} key={prop.id} className="animate-card group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col sm:flex-row">
                  <div className="relative sm:w-1/2 aspect-[4/3] sm:aspect-auto overflow-hidden">
                    <img src={prop.image} alt={prop.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-charcoal text-white text-[11px] font-semibold uppercase tracking-wider rounded">For Rent</span>
                    </div>
                  </div>
                  <div className="p-5 sm:w-1/2 flex flex-col justify-center">
                    <p className="font-display text-2xl font-semibold text-charcoal">{formatPrice(prop.price, 'rent')}</p>
                    <h3 className="font-display text-lg text-charcoal font-semibold mt-1 group-hover:text-gold transition-colors">{prop.title}</h3>
                    <p className="font-body text-xs text-warm mt-1">{prop.address}, {prop.city}</p>
                    <div className="flex items-center gap-3 mt-3 pt-3 border-t border-sand">
                      <span className="font-body text-xs text-warm"><strong className="text-charcoal">{prop.bedrooms}</strong> Beds</span>
                      <span className="font-body text-xs text-warm"><strong className="text-charcoal">{prop.bathrooms}</strong> Baths</span>
                      <span className="font-body text-xs text-warm"><strong className="text-charcoal">{prop.sqft.toLocaleString()}</strong> Sq Ft</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="label-text text-gold block mb-2">Testimonials</span>
            <h2 className="font-display text-4xl md:text-5xl text-white font-semibold">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="animate-card p-6 bg-charcoal-light rounded-xl border border-white/5">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="font-body text-sm text-white/80 leading-relaxed italic">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <p className="font-body text-sm font-semibold text-white">{t.name}</p>
                  <p className="font-body text-xs text-warm-light">{t.property}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="section-container text-center max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl text-charcoal font-semibold">Ready to Find Your<br /><span className="text-gold">Dream Home?</span></h2>
          <p className="font-body text-sm text-warm mt-4 leading-relaxed">
            Let our luxury specialists guide you through the most exclusive listings on the market. 
            Private viewings and discreet service guaranteed.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link to="/properties" className="px-8 py-3.5 bg-gold text-white font-body text-sm font-semibold rounded hover:bg-gold-dark transition-colors">
              Browse Properties
            </Link>
            <Link to="/contact" className="px-8 py-3.5 border border-charcoal/20 text-charcoal font-body text-sm font-medium rounded hover:bg-charcoal hover:text-white transition-colors">
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
