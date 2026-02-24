'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Users, Palette, Truck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import Chatbot from '@/components/Chatbot';
import productsData from '@/data/products.json';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
    setFeaturedProducts(productsData.products.slice(0, 8));
  }, []);

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      {/* ═══════════════════════════════════════════
                HERO SECTION — Cinematic Dark
            ═══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        {/* Subtle radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-charcoal" />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 50% 30%, rgba(198, 161, 74, 0.15), transparent 70%)',
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className={`transition-all duration-[1200ms] ease-out flex flex-col items-center ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
            }`}>
            {/* Brand Mark */}
            <div className="mb-8">
              <span className="luxury-label text-kesari-gold/70 mb-4 block">Est. Heritage Collection</span>
              <div className="w-12 h-[1px] bg-kesari-gold/30 mx-auto" />
            </div>

            {/* Headline */}
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-[72px] text-white leading-[1.1] mb-6">
              Jewelry That Reaches
              <span className="block text-kesari-gold mt-2">Every Soul</span>
            </h1>

            {/* Subtitle */}
            <p className="text-white/50 text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-light">
              Handcrafted earrings inspired by India&apos;s timeless heritage.
              Each piece tells a story of tradition, artistry, and devotion.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/earrings" className="btn-primary px-10 py-4 text-base">
                Shop Collection
                <ArrowRight size={18} />
              </Link>
              <Link href="/about" className="btn-secondary border-white/20 text-white/70 hover:text-white hover:border-white/40 px-10 py-4 text-base">
                Explore the Craft
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'
          }`}>
          <div className="w-[1px] h-12 bg-gradient-to-b from-kesari-gold/40 to-transparent mx-auto mb-2" />
          <span className="luxury-label text-white/30 text-[9px]">Scroll</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
                FEATURED PRODUCTS
            ═══════════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="luxury-label text-kesari-gold mb-3 block">Curated For You</span>
            <h2 className="font-playfair text-4xl md:text-5xl text-text-dark mb-4">
              Our Collection
            </h2>
            <div className="gold-divider mx-auto" />
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* View All */}
          <div className="text-center mt-14">
            <Link href="/earrings" className="btn-secondary">
              View All Earrings
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
                THE CRAFT — Editorial Section
            ═══════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — Artisan Image */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-cream">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream to-ivory">
                <div className="text-center">
                  <span className="text-8xl block mb-4">🪔</span>
                  <p className="text-text-light/50 text-sm">Artisan at work</p>
                </div>
              </div>
              {/* Decorative corner accent */}
              <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-kesari-gold/20 rounded-br-3xl" />
            </div>

            {/* Right — Story */}
            <div className="space-y-8">
              <div>
                <span className="luxury-label text-kesari-gold mb-4 block">The Story Behind Every Piece</span>
                <h2 className="font-playfair text-4xl md:text-5xl text-text-dark leading-tight mb-4">
                  50+ Artisans.
                  <span className="block">One Heritage.</span>
                </h2>
                <div className="gold-divider" />
              </div>

              <p className="text-text-light text-lg leading-relaxed">
                Every MURLI earring is born from India&apos;s centuries-old jewelry-making tradition.
                Our master artisans in Jaipur pour their soul into each piece — from delicate Kundan
                settings to intricate Meenakari enamelwork.
              </p>

              <p className="text-text-light leading-relaxed">
                What makes MURLI different is not just what we create, but how we create it.
                We believe jewelry is not an accessory — it&apos;s an emotion. It&apos;s heritage you carry.
                It&apos;s a tradition you pass on. Each piece is a bridge between the artisan&apos;s
                devotion and your special moments.
              </p>

              <Link href="/about" className="btn-secondary inline-flex">
                Our Heritage
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
                SOCIAL PROOF STRIP
            ═══════════════════════════════════════════ */}
      <section className="py-16 px-6 bg-charcoal">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Star size={22} />, value: '4.9★', label: 'Customer Rating' },
              { icon: <Users size={22} />, value: '5,000+', label: 'Happy Customers' },
              { icon: <Palette size={22} />, value: '500+', label: 'Unique Designs' },
              { icon: <Truck size={22} />, value: 'Free', label: 'Shipping Above ₹1,499' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-kesari-gold mb-3 flex justify-center">{stat.icon}</div>
                <p className="font-playfair text-2xl text-white font-bold mb-1">{stat.value}</p>
                <p className="text-white/40 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
                NEWSLETTER
            ═══════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-ivory">
        <div className="max-w-2xl mx-auto text-center">
          <span className="luxury-label text-kesari-gold mb-3 block">Stay Connected</span>
          <h2 className="font-playfair text-4xl text-text-dark mb-4">
            Join the MURLI Family
          </h2>
          <p className="text-text-light mb-8">
            Be the first to discover new collections, artisan stories, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 rounded-full bg-cream border border-warm-brown/10 text-text-dark placeholder:text-text-light/50 focus:outline-none focus:ring-2 focus:ring-kesari-gold/20"
            />
            <button className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="text-text-light/50 text-xs mt-4">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </main>
  );
}
