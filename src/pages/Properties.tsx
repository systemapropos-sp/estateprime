import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Bed, Bath, Square } from 'lucide-react';
import { properties } from '@/data/properties';

function formatPrice(price: number, type: 'sale' | 'rent') {
  if (type === 'rent') return `$${price.toLocaleString()}/mo`;
  if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
  return `$${(price / 1000).toFixed(0)}K`;
}

export default function Properties() {
  const [searchParams] = useSearchParams();
  const urlType = searchParams.get('type');

  const [typeFilter, setTypeFilter] = useState<'all' | 'sale' | 'rent'>(urlType === 'rent' ? 'rent' : 'all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...properties];
    if (typeFilter !== 'all') result = result.filter(p => p.type === typeFilter);
    if (categoryFilter !== 'all') result = result.filter(p => p.category === categoryFilter);
    if (priceFilter !== 'all') {
      const [min, max] = priceFilter.split('-').map(Number);
      result = result.filter(p => p.price >= min && (max ? p.price <= max : true));
    }
    return result;
  }, [typeFilter, categoryFilter, priceFilter]);

  const clearFilters = () => {
    setTypeFilter('all');
    setCategoryFilter('all');
    setPriceFilter('all');
  };

  const categories = ['all', 'house', 'penthouse', 'villa', 'estate', 'townhouse'];
  const priceRanges = [
    { value: 'all', label: 'Any Price' },
    { value: '0-5000000', label: 'Under $5M' },
    { value: '5000000-20000000', label: '$5M - $20M' },
    { value: '20000000-50000000', label: '$20M - $50M' },
    { value: '50000000-999999999', label: '$50M+' },
  ];

  return (
    <main className="bg-cream pt-24 pb-20 min-h-screen">
      <div className="section-container">
        {/* Header */}
        <div className="mb-8">
          <span className="label-text text-gold block mb-2">Portfolio</span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="font-display text-4xl md:text-5xl text-charcoal font-semibold">
              {typeFilter === 'rent' ? 'Properties for Rent' : 'All Properties'}
            </h1>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-sand rounded-lg font-body text-xs font-semibold uppercase tracking-wider text-warm hover:border-gold transition-colors"
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mb-8 p-5 bg-white rounded-xl border border-sand shadow-sm">
            <div className="flex flex-wrap items-start gap-6">
              <div>
                <span className="label-text text-warm block mb-2">Type</span>
                <div className="flex gap-2">
                  {(['all', 'sale', 'rent'] as const).map(t => (
                    <button key={t} onClick={() => setTypeFilter(t)}
                      className={`px-4 py-2 rounded-lg font-body text-xs font-semibold uppercase tracking-wider transition-colors ${
                        typeFilter === t ? 'bg-gold text-white' : 'bg-sand text-warm hover:text-charcoal'
                      }`}>
                      {t === 'all' ? 'All' : t === 'sale' ? 'For Sale' : 'For Rent'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="label-text text-warm block mb-2">Category</span>
                <div className="flex gap-2 flex-wrap">
                  {categories.map(c => (
                    <button key={c} onClick={() => setCategoryFilter(c)}
                      className={`px-4 py-2 rounded-lg font-body text-xs font-semibold uppercase tracking-wider transition-colors capitalize ${
                        categoryFilter === c ? 'bg-gold text-white' : 'bg-sand text-warm hover:text-charcoal'
                      }`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="label-text text-warm block mb-2">Price</span>
                <div className="flex gap-2 flex-wrap">
                  {priceRanges.map(r => (
                    <button key={r.value} onClick={() => setPriceFilter(r.value)}
                      className={`px-4 py-2 rounded-lg font-body text-xs font-semibold uppercase tracking-wider transition-colors ${
                        priceFilter === r.value ? 'bg-gold text-white' : 'bg-sand text-warm hover:text-charcoal'
                      }`}>
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={clearFilters} className="ml-auto text-warm hover:text-charcoal"><X size={18} /></button>
            </div>
          </div>
        )}

        {/* Count */}
        <p className="font-body text-xs text-warm uppercase tracking-wider mb-6">{filtered.length} properties found</p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(prop => (
            <Link to={`/property/${prop.id}`} key={prop.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={prop.image} alt={prop.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded ${prop.type === 'sale' ? 'bg-gold text-white' : 'bg-charcoal text-white'}`}>
                    For {prop.type}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <p className="font-display text-2xl font-semibold text-white">{formatPrice(prop.price, prop.type)}</p>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-charcoal font-semibold group-hover:text-gold transition-colors">{prop.title}</h3>
                <p className="font-body text-sm text-warm mt-1">{prop.address}, {prop.city}</p>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-sand">
                  <span className="flex items-center gap-1 font-body text-xs text-warm"><Bed size={13} /><strong className="text-charcoal ml-0.5">{prop.bedrooms}</strong></span>
                  <span className="flex items-center gap-1 font-body text-xs text-warm"><Bath size={13} /><strong className="text-charcoal ml-0.5">{prop.bathrooms}</strong></span>
                  <span className="flex items-center gap-1 font-body text-xs text-warm"><Square size={13} /><strong className="text-charcoal ml-0.5">{prop.sqft.toLocaleString()}</strong> sqft</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-warm">No properties match your criteria.</p>
            <button onClick={clearFilters} className="mt-4 px-6 py-3 bg-gold text-white font-body text-sm font-semibold rounded hover:bg-gold-dark transition-colors">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
