import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <main className="bg-cream pt-24 min-h-screen">
      <div className="section-container py-12 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="label-text text-gold block mb-3">Get in Touch</span>
          <h1 className="font-display text-4xl md:text-5xl text-charcoal font-semibold">Contact Us</h1>
          <p className="font-body text-sm text-warm mt-2 max-w-lg mx-auto">
            Whether you are buying, selling, or simply exploring the market, our team is here to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10">
          {/* Info */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: 'Office', desc: '9876 Wilshire Blvd, Suite 400\nBeverly Hills, CA 90210' },
              { icon: Phone, title: 'Phone', desc: '(310) 555-0142' },
              { icon: Mail, title: 'Email', desc: 'info@estateprime.com' },
              { icon: Clock, title: 'Hours', desc: 'Mon-Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 4:00 PM' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 p-4 bg-white rounded-xl border border-sand">
                <item.icon size={20} className="text-gold flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h3 className="font-body text-sm font-semibold text-charcoal">{item.title}</h3>
                  <p className="font-body text-xs text-warm mt-0.5 whitespace-pre-line leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border border-sand p-6">
            {sent ? (
              <div className="text-center py-14">
                <CheckCircle size={40} className="text-gold mx-auto mb-3" />
                <h3 className="font-display text-2xl text-charcoal font-semibold">Message Sent</h3>
                <p className="font-body text-xs text-warm mt-1">One of our advisors will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label-text text-warm block mb-1.5">Full Name</label>
                    <input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand rounded-lg text-charcoal font-body text-sm placeholder:text-warm/50 focus:border-gold focus:outline-none transition-colors" placeholder="John Smith" />
                  </div>
                  <div>
                    <label className="label-text text-warm block mb-1.5">Email</label>
                    <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand rounded-lg text-charcoal font-body text-sm placeholder:text-warm/50 focus:border-gold focus:outline-none transition-colors" placeholder="john@email.com" />
                  </div>
                </div>
                <div>
                  <label className="label-text text-warm block mb-1.5">Phone</label>
                  <input value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand rounded-lg text-charcoal font-body text-sm placeholder:text-warm/50 focus:border-gold focus:outline-none transition-colors" placeholder="(310) 555-0123" />
                </div>
                <div>
                  <label className="label-text text-warm block mb-1.5">Message</label>
                  <textarea required rows={4} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand rounded-lg text-charcoal font-body text-sm placeholder:text-warm/50 focus:border-gold focus:outline-none transition-colors resize-none" placeholder="I am interested in..." />
                </div>
                <button type="submit" className="w-full py-3.5 bg-gold text-white font-body text-sm font-semibold rounded hover:bg-gold-dark transition-colors flex items-center justify-center gap-2">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
