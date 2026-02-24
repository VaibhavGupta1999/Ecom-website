'use client';

import Link from 'next/link';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'Collection', href: '/earrings' },
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    const customerCare = [
        { name: 'Shipping Policy', href: '/contact' },
        { name: 'Returns & Exchange', href: '/contact' },
        { name: 'FAQ', href: '/contact' },
        { name: 'Size Guide', href: '/contact' },
    ];

    return (
        <footer className="bg-charcoal text-white/80">
            {/* Gold accent line */}
            <div className="h-[1px] bg-gradient-to-r from-transparent via-kesari-gold/40 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-6">
                            <span className="font-playfair text-2xl font-bold text-white tracking-wider">
                                MURLI
                            </span>
                        </Link>
                        <p className="text-white/50 text-sm leading-relaxed mb-6">
                            Handcrafted earrings that celebrate India&apos;s timeless artistry.
                            Each piece tells a story of heritage, passion, and soulful craftsmanship.
                        </p>
                        <div className="flex items-center gap-4">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-kesari-gold hover:text-kesari-gold transition-all duration-300"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="mailto:hello@murli.in"
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-kesari-gold hover:text-kesari-gold transition-all duration-300"
                            >
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="luxury-label text-kesari-gold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-kesari-gold transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div>
                        <h4 className="luxury-label text-kesari-gold mb-6">Customer Care</h4>
                        <ul className="space-y-3">
                            {customerCare.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-kesari-gold transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="luxury-label text-kesari-gold mb-6">Get in Touch</h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <Phone size={16} className="text-kesari-gold/60 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-white/50">+91 98765 43210</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail size={16} className="text-kesari-gold/60 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-white/50">hello@murli.in</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-kesari-gold/60 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-white/50">Jaipur, Rajasthan, India</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-white/30">
                            &copy; {currentYear} MURLI. All rights reserved. Crafted with love in India.
                        </p>
                        <div className="flex items-center gap-6">
                            <Link href="/contact" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/contact" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
