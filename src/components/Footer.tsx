import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Heart, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#2e1413] text-[#ffe9e7] mt-24 border-t border-[#ffdad7]/10" id="contact-info">
      <div className="max-w-7xl mx-auto px-5 md:px-20 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Information */}
        <div className="space-y-6">
          <span className="font-serif text-3xl font-bold tracking-tight text-[#ffb1c1] block">
            CherryOnTop
          </span>
          <p className="text-[#ffe9e7]/75 font-sans leading-relaxed text-sm">
            Handcrafting sweet memories with premium organic ingredients, award-winning baking processes, and custom edible gold finishes since 2012.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-[#ffb1c1]">
            <span>BAKED FRESH DAILY</span>
            <span>•</span>
            <span>100% ORGANIC</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#ffb1c1] mb-6">Our Boutique</h4>
          <ul className="space-y-3 font-sans text-sm text-[#ffe9e7]/80">
            <li>
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#ffb1c1] transition-colors cursor-pointer text-left">
                Main Catalogue
              </button>
            </li>
            <li>
              <a href="#custom-design" className="hover:text-[#ffb1c1] transition-colors text-left block">
                Custom Cake Designs
              </a>
            </li>
            <li>
              <a href="#about-philosophy" className="hover:text-[#ffb1c1] transition-colors text-left block">
                Our Bakery Philosophy
              </a>
            </li>
            <li>
              <a href="#reviews-section" className="hover:text-[#ffb1c1] transition-colors text-left block">
                Patron Testimonials
              </a>
            </li>
          </ul>
        </div>

        {/* Contact/Hours */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-semibold text-[#ffb1c1] mb-6">Boutique Details</h4>
          <div className="flex items-start gap-3 text-sm text-[#ffe9e7]/80">
            <MapPin className="w-5 h-5 text-[#ffb1c1] shrink-0 mt-0.5" />
            <p>Jhanjirmagala, Near Mangala temple, Cuttack, Odisha 753009</p>
          </div>
          <div className="flex items-center gap-3 text-sm text-[#ffe9e7]/80">
            <Phone className="w-5 h-5 text-[#ffb1c1] shrink-0" />
            <p>+91 70086 98752</p>
          </div>
          <div className="flex items-start gap-3 text-sm text-[#ffe9e7]/80">
            <Clock className="w-5 h-5 text-[#ffb1c1] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">Mon–Sun: 9:30 AM – 9:30 PM</p>
            </div>
          </div>
        </div>

        {/* Newsletter subscription */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg font-semibold text-[#ffb1c1]">The Sugar Letter</h4>
          <p className="text-[#ffe9e7]/75 font-sans text-sm leading-relaxed">
            Join the inner circle and receive exclusive seasonal flavors list, masterclass invitations, and 10% off your next bespoke custom cake.
          </p>

          <form onSubmit={handleSubscribe} className="relative flex items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full bg-white/10 border border-white/20 rounded-full py-3.5 pl-5 pr-12 text-[#ffe9e7] placeholder-[#ffe9e7]/40 outline-none focus:border-[#ffb1c1] transition-all font-sans text-sm"
              required
            />
            <button
              type="submit"
              className="absolute right-1.5 bg-[#b01c52] hover:bg-[#90113f] text-white p-2.5 rounded-full transition-all cursor-pointer hover:scale-105"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {isSubscribed && (
            <p className="text-emerald-400 font-sans text-xs font-semibold animate-pulse">
              ✓ Successfully added! Thank you for joining us. Check your inbox for cherry surprises!
            </p>
          )}
        </div>
      </div>

      {/* Copyright block */}
      <div className="border-t border-white/10 py-8 bg-[#220d0c]">
        <div className="max-w-7xl mx-auto px-5 md:px-20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-[#ffe9e7]/55">
          <p>© {new Date().getFullYear()} CherryOnTop Patisserie LLC. All rights preserved.</p>
          <p className="flex items-center gap-1">
            Carefully crafted with <Heart className="w-3.5 h-3.5 text-primary-brand fill-primary-brand inline" /> in Odisha
          </p>
        </div>
      </div>
    </footer>
  );
}
