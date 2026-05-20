import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, Bed, Bath, Square, Calendar, Check, MapPin } from 'lucide-react';
import { getPropertyById, properties } from '@/data/properties';

function formatPrice(price: number, type: 'sale' | 'rent') {
  if (type === 'rent') return `$${price.toLocaleString()}/mo`;
  if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
  return `$${(price / 1000).toFixed(0)}K`;
}

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = getPropertyById(id || '');

  if (!property) {
    return (
      <main className="bg-cream pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-3xl text-charcoal">Property Not Found</p>
          <button onClick={() => navigate('/properties')} className="mt-4 px-6 py-3 bg-gold text-white font-body text-sm font-semibold rounded hover:bg-gold-dark transition-colors">
            Back to Properties
          </button>
        </div>
      </main>
    );
  }

  const related = properties.filter(p => p.category === property.category && p.id !== property.id).slice(0, 3);

  return (
    <main className="bg-cream pt-20 pb-20 min-h-screen">
      {/* Back */}
      <div className="section-container py-4">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-body text-sm text-warm hover:text-gold transition-colors">
          <ArrowLeft size={16} /> Back to Properties
        </button>
      </div>

      {/* Hero Image */}
      <div className="section-container">
        <div className="relative aspect-[21/9] rounded-2xl overflow-hidden">
          <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <span className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded ${property.type === 'sale' ? 'bg-gold text-white' : 'bg-charcoal text-white'}`}>
                For {property.type}
              </span>
              <h1 className="font-display text-3xl md:text-5xl text-white font-semibold mt-3">{property.title}</h1>
              <p className="font-body text-sm text-white/70 mt-1 flex items-center gap-1"><MapPin size={14} /> {property.address}, {property.city}, {property.state}</p>
            </div>
            <p className="font-display text-3xl md:text-4xl text-white font-semibold hidden sm:block">{formatPrice(property.price, property.type)}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="section-container mt-10">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          {/* Left */}
          <div>
            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { icon: Bed, label: 'Bedrooms', value: property.bedrooms },
                { icon: Bath, label: 'Bathrooms', value: property.bathrooms },
                { icon: Square, label: 'Square Feet', value: property.sqft.toLocaleString() },
                { icon: Calendar, label: 'Year Built', value: property.yearBuilt },
              ].map(s => (
                <div key={s.label} className="p-4 bg-white rounded-xl border border-sand text-center">
                  <s.icon size={18} className="text-gold mx-auto mb-2" strokeWidth={1.5} />
                  <p className="font-display text-xl font-semibold text-charcoal">{s.value}</p>
                  <p className="font-body text-[10px] text-warm uppercase tracking-wider mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl border border-sand p-6 mb-8">
              <h2 className="font-display text-2xl text-charcoal font-semibold mb-3">About This Property</h2>
              <p className="font-body text-sm text-warm leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl border border-sand p-6 mb-8">
              <h2 className="font-display text-2xl text-charcoal font-semibold mb-4">Features & Amenities</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {property.features.map(f => (
                  <div key={f} className="flex items-center gap-2">
                    <Check size={16} className="text-gold flex-shrink-0" />
                    <span className="font-body text-sm text-charcoal">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div className="bg-white rounded-xl border border-sand p-6">
              <h2 className="font-display text-2xl text-charcoal font-semibold mb-4">Gallery</h2>
              <div className="grid grid-cols-2 gap-3">
                {property.images.map((img, i) => (
                  <div key={i} className={`aspect-video rounded-lg overflow-hidden ${i === 0 ? 'col-span-2' : ''}`}>
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <div className="bg-white rounded-xl border border-sand p-6">
              <p className="font-body text-xs text-warm uppercase tracking-wider">Price</p>
              <p className="font-display text-4xl text-charcoal font-semibold mt-1">{formatPrice(property.price, property.type)}</p>
              {property.lotSize && (
                <p className="font-body text-sm text-warm mt-2">Lot Size: {property.lotSize}</p>
              )}
              <button className="w-full mt-5 py-3.5 bg-gold text-white font-body text-sm font-semibold rounded hover:bg-gold-dark transition-colors">
                Schedule a Tour
              </button>
              <button className="w-full mt-2 py-3.5 border border-charcoal/20 text-charcoal font-body text-sm font-medium rounded hover:bg-charcoal hover:text-white transition-colors">
                Make an Offer
              </button>
            </div>

            {/* Agent */}
            <div className="bg-white rounded-xl border border-sand p-6">
              <p className="label-text text-warm mb-4">Listing Agent</p>
              <div className="flex items-center gap-4">
                <img src={property.agentImage} alt={property.agent} className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <p className="font-body text-base font-semibold text-charcoal">{property.agent}</p>
                  <p className="font-body text-xs text-warm">EstatePrime Advisor</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <a href={`tel:${property.agentPhone}`} className="flex items-center gap-2 py-2.5 px-4 bg-sand/50 rounded-lg font-body text-sm text-charcoal hover:bg-sand transition-colors">
                  <Phone size={14} className="text-gold" /> {property.agentPhone}
                </a>
                <a href="mailto:info@estateprime.com" className="flex items-center gap-2 py-2.5 px-4 bg-sand/50 rounded-lg font-body text-sm text-charcoal hover:bg-sand transition-colors">
                  <Mail size={14} className="text-gold" /> Email Agent
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl text-charcoal font-semibold mb-6">Similar Properties</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map(p => (
                <button key={p.id} onClick={() => navigate(`/property/${p.id}`)} className="group text-left bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-3 left-3">
                      <p className="font-display text-xl font-semibold text-white">{formatPrice(p.price, p.type)}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg text-charcoal font-semibold group-hover:text-gold transition-colors">{p.title}</h3>
                    <p className="font-body text-xs text-warm mt-1">{p.city}, {p.state}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
