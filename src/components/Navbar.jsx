'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const updateCart = () => {
            const cart = JSON.parse(localStorage.getItem('murli-cart') || '[]');
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            setCartCount(count);
        };

        updateCart();
        window.addEventListener('storage', updateCart);
        return () => window.removeEventListener('storage', updateCart);
    }, []);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Collection', href: '/earrings' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                        ? 'glass shadow-luxury py-3'
                        : 'bg-transparent py-5'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <span className="font-playfair text-2xl font-bold text-charcoal tracking-wider">
                            MURLI
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="luxury-label text-text-light hover:text-kesari-gold transition-colors duration-300"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-5">
                        {/* Cart */}
                        <Link href="/checkout" className="relative group">
                            <ShoppingBag
                                size={22}
                                className="text-text-dark group-hover:text-kesari-gold transition-colors duration-300"
                            />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-kesari-gold text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Mobile Toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden text-text-dark hover:text-kesari-gold transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />

                {/* Menu Panel */}
                <div
                    className={`absolute right-0 top-0 h-full w-72 bg-cream shadow-luxury-lg transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}
                >
                    <div className="p-8 pt-20 flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="luxury-label text-text-dark hover:text-kesari-gold transition-colors py-2 border-b border-warm-brown/10"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/checkout"
                            className="btn-primary mt-4 text-center"
                            onClick={() => setIsOpen(false)}
                        >
                            <ShoppingBag size={18} />
                            Cart ({cartCount})
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
