import { Award, Users, Home, TrendingUp, Phone, Mail } from 'lucide-react';
import { agents } from '@/data/properties';

export default function About() {
  return (
    <main className="bg-cream pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[280px] overflow-hidden">
        <img src="/images/property-06.jpg" alt="About" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="label-text text-gold block mb-3">Est. 2008</span>
            <h1 className="font-display text-5xl md:text-6xl text-white font-semibold">About EstatePrime</h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-20">
        <div className="section-container max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-charcoal font-semibold">Redefining Luxury Real Estate</h2>
          <p className="font-body text-sm text-warm leading-relaxed mt-5">
            EstatePrime was founded on a simple belief: that the world's finest properties deserve to be represented 
            with the same level of craftsmanship and attention to detail that went into creating them. For over seventeen 
            years, we have served as trusted advisors to the world's most discerning buyers and sellers.
          </p>
          <p className="font-body text-sm text-warm leading-relaxed mt-3">
            Our curated portfolio spans from Malibu oceanfront estates to Manhattan penthouses, from Aspen mountain 
            retreats to Palm Beach villas. Every property we represent meets our exacting standards of quality, location, 
            and architectural significance.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-ivory border-y border-sand">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Home, number: '450+', label: 'Properties Sold' },
              { icon: TrendingUp, number: '$2.4B', label: 'Total Sales Volume' },
              { icon: Users, number: '1,200+', label: 'Happy Clients' },
              { icon: Award, number: '17', label: 'Years of Excellence' },
            ].map(stat => (
              <div key={stat.label}>
                <stat.icon size={24} className="text-gold mx-auto mb-3" strokeWidth={1.5} />
                <p className="font-display text-3xl md:text-4xl text-charcoal font-semibold">{stat.number}</p>
                <p className="font-body text-[11px] text-warm uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section className="py-16 md:py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="label-text text-gold block mb-2">Our Team</span>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal font-semibold">Meet Our Advisors</h2>
            <p className="font-body text-sm text-warm mt-3 max-w-lg mx-auto">Each member of our team brings decades of experience and an unwavering commitment to client success.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {agents.map(agent => (
              <div key={agent.id} className="text-center">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-gold/20">
                  <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-display text-xl text-charcoal font-semibold mt-4">{agent.name}</h3>
                <p className="font-body text-xs text-gold uppercase tracking-wider font-semibold mt-1">{agent.title}</p>
                <div className="flex justify-center gap-4 mt-3">
                  <p className="font-body text-sm text-warm"><strong className="text-charcoal">{agent.sales}</strong> sales</p>
                  <p className="font-body text-sm text-warm"><strong className="text-charcoal">{agent.experience}</strong> years</p>
                </div>
                <div className="flex justify-center gap-3 mt-4">
                  <a href={`tel:${agent.phone}`} className="w-9 h-9 flex items-center justify-center rounded-full bg-sand hover:bg-gold/20 transition-colors">
                    <Phone size={14} className="text-gold" />
                  </a>
                  <a href={`mailto:${agent.email}`} className="w-9 h-9 flex items-center justify-center rounded-full bg-sand hover:bg-gold/20 transition-colors">
                    <Mail size={14} className="text-gold" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 md:py-20 bg-ivory">
        <div className="section-container">
          <h2 className="font-display text-3xl text-charcoal font-semibold text-center mb-10">Why EstatePrime</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Curated Portfolio', desc: 'Every property is personally vetted for quality, location, and architectural merit.' },
              { title: 'Market Expertise', desc: 'Deep data-driven insights ensure optimal pricing for buyers and sellers.' },
              { title: 'Global Network', desc: 'Connections with high-net-worth buyers and exclusive off-market properties worldwide.' },
              { title: 'White-Glove Service', desc: 'End-to-end support from first viewing to closing and beyond.' },
            ].map(item => (
              <div key={item.title} className="p-5 bg-white rounded-xl border border-sand text-center">
                <h3 className="font-display text-lg text-charcoal font-semibold mb-2">{item.title}</h3>
                <p className="font-body text-xs text-warm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
