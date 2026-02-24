'use client';

import { useState, useEffect } from 'react';
import { Heart, Award, Users, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export default function AboutPage() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setTimeout(() => setIsVisible(true), 100);
    }, []);

    const values = [
        {
            icon: <Heart size={28} />,
            title: 'Heritage',
            description: 'Every piece carries centuries of Indian jewelry-making tradition, passed through generations of master artisans.',
        },
        {
            icon: <Award size={28} />,
            title: 'Craftsmanship',
            description: 'Handcrafted with meticulous attention to detail — from delicate Kundan settings to intricate Meenakari enamelwork.',
        },
        {
            icon: <Users size={28} />,
            title: 'Community',
            description: 'Supporting over 50 artisan families in Jaipur, preserving traditional techniques while creating sustainable livelihoods.',
        },
        {
            icon: <Sparkles size={28} />,
            title: 'Emotion',
            description: 'We believe jewelry is not an accessory — it\'s an emotion. Each piece is designed to make you feel extraordinary.',
        },
    ];

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Hero */}
            <section className="pt-28 pb-20 px-6 bg-charcoal relative overflow-hidden">
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(198, 161, 74, 0.15), transparent 70%)',
                    }}
                />
                <div className={`max-w-3xl mx-auto text-center relative z-10 transition-all duration-[1200ms] ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
                    }`}>
                    <span className="luxury-label text-kesari-gold/70 mb-4 block">Our Story</span>
                    <h1 className="font-playfair text-4xl md:text-6xl text-white mb-6">
                        Where Heritage Meets
                        <span className="block text-kesari-gold mt-2">Modern Elegance</span>
                    </h1>
                    <div className="w-16 h-[1px] bg-kesari-gold/30 mx-auto mb-6" />
                    <p className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto">
                        MURLI was born from a simple belief — that the beauty of India&apos;s centuries-old
                        jewelry-making traditions deserves to be celebrated and preserved for generations to come.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-ivory">
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream to-ivory">
                                <div className="text-center">
                                    <span className="text-8xl block mb-4">🪔</span>
                                    <p className="text-text-light/50 text-sm">Our Artisan Workshop</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <span className="luxury-label text-kesari-gold">The Beginning</span>
                            <h2 className="font-playfair text-3xl md:text-4xl text-text-dark leading-tight">
                                A Journey of
                                <span className="block">Heart and Heritage</span>
                            </h2>
                            <div className="gold-divider" />
                            <p className="text-text-light leading-relaxed">
                                What started as a tribute to India&apos;s timeless artistry has blossomed into a movement.
                                MURLI brings together the finest artisans of Jaipur — masters of Kundan, Meenakari,
                                and filigree — to create earrings that are not just jewelry, but poetry in metal.
                            </p>
                            <p className="text-text-light leading-relaxed">
                                We work directly with over 50 artisan families, ensuring fair wages, safe working
                                conditions, and the preservation of techniques that date back centuries. When you
                                wear MURLI, you carry a piece of India&apos;s soul.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 px-6 bg-ivory">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="luxury-label text-kesari-gold mb-3 block">What We Stand For</span>
                        <h2 className="font-playfair text-4xl text-text-dark mb-4">Our Values</h2>
                        <div className="gold-divider mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, idx) => (
                            <div key={idx} className="text-center p-6">
                                <div className="w-14 h-14 rounded-2xl bg-cream flex items-center justify-center mx-auto mb-5 text-kesari-gold">
                                    {value.icon}
                                </div>
                                <h3 className="font-playfair text-xl text-text-dark mb-3">{value.title}</h3>
                                <p className="text-text-light text-sm leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 px-6 bg-charcoal">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: '50+', label: 'Master Artisans' },
                            { value: '5,000+', label: 'Happy Customers' },
                            { value: '500+', label: 'Unique Designs' },
                            { value: '4.9★', label: 'Average Rating' },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center">
                                <p className="font-playfair text-3xl text-kesari-gold font-bold mb-2">{stat.value}</p>
                                <p className="text-white/40 text-sm">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <span className="luxury-label text-kesari-gold mb-3 block">Our Mission</span>
                    <h2 className="font-playfair text-3xl md:text-4xl text-text-dark mb-6 leading-tight">
                        To make every woman feel like royalty through the art of handcrafted jewelry.
                    </h2>
                    <div className="gold-divider mx-auto mb-6" />
                    <p className="text-text-light leading-relaxed">
                        We envision a world where traditional craftsmanship is valued, artisans are celebrated,
                        and every piece of jewelry tells a story worth passing on.
                    </p>
                </div>
            </section>

            <Footer />
            <Chatbot />
        </main>
    );
}
