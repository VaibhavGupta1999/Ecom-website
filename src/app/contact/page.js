'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Clock, Send } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', subject: '', message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const contactInfo = [
        { icon: <Phone size={20} />, title: 'Call Us', detail: '+91 98765 43210', subtitle: 'Mon–Sat, 10AM–7PM IST' },
        { icon: <Mail size={20} />, title: 'Email Us', detail: 'hello@murli.in', subtitle: 'We reply within 24 hours' },
        { icon: <MapPin size={20} />, title: 'Visit Us', detail: 'Jaipur, Rajasthan', subtitle: 'India 302001' },
        { icon: <Clock size={20} />, title: 'Hours', detail: 'Mon–Sat', subtitle: '10:00 AM – 7:00 PM' },
    ];

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Hero */}
            <section className="pt-28 pb-16 px-6 bg-ivory">
                <div className="max-w-3xl mx-auto text-center">
                    <span className="luxury-label text-kesari-gold mb-3 block">Reach Out</span>
                    <h1 className="font-playfair text-4xl md:text-5xl text-text-dark mb-4">
                        Get in Touch
                    </h1>
                    <div className="gold-divider mx-auto mb-4" />
                    <p className="text-text-light max-w-xl mx-auto">
                        Whether you have a question about our collection, need styling advice, or want to discuss
                        a custom order — we&apos;re here to help.
                    </p>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-12 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, idx) => (
                            <div key={idx} className="bg-ivory rounded-2xl p-6 text-center shadow-soft hover:shadow-luxury transition-shadow duration-300">
                                <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center mx-auto mb-4 text-kesari-gold">
                                    {info.icon}
                                </div>
                                <h3 className="font-medium text-text-dark text-sm mb-1">{info.title}</h3>
                                <p className="text-text-dark font-semibold text-sm">{info.detail}</p>
                                <p className="text-text-light text-xs mt-1">{info.subtitle}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="py-16 px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="bg-ivory rounded-3xl p-8 md:p-12 shadow-luxury">
                        <div className="text-center mb-8">
                            <h2 className="font-playfair text-2xl text-text-dark mb-2">Send Us a Message</h2>
                            <p className="text-text-light text-sm">We&apos;d love to hear from you</p>
                        </div>

                        {isSubmitted ? (
                            <div className="text-center py-12 animate-fade-in">
                                <span className="text-5xl mb-4 block">✨</span>
                                <h3 className="font-playfair text-xl text-text-dark mb-2">Message Sent!</h3>
                                <p className="text-text-light text-sm">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-text-dark text-sm font-medium mb-2">Name *</label>
                                        <input type="text" required value={formData.name}
                                            onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                            className="w-full px-4 py-3 rounded-xl bg-cream border border-transparent focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm"
                                            placeholder="Your name" />
                                    </div>
                                    <div>
                                        <label className="block text-text-dark text-sm font-medium mb-2">Email *</label>
                                        <input type="email" required value={formData.email}
                                            onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                            className="w-full px-4 py-3 rounded-xl bg-cream border border-transparent focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm"
                                            placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-text-dark text-sm font-medium mb-2">Phone</label>
                                        <input type="tel" value={formData.phone}
                                            onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                            className="w-full px-4 py-3 rounded-xl bg-cream border border-transparent focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm"
                                            placeholder="Phone number" />
                                    </div>
                                    <div>
                                        <label className="block text-text-dark text-sm font-medium mb-2">Subject</label>
                                        <input type="text" value={formData.subject}
                                            onChange={e => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                                            className="w-full px-4 py-3 rounded-xl bg-cream border border-transparent focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm"
                                            placeholder="What's this about?" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-text-dark text-sm font-medium mb-2">Message *</label>
                                    <textarea required rows={5} value={formData.message}
                                        onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                                        className="w-full px-4 py-3 rounded-xl bg-cream border border-transparent focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 resize-none text-sm"
                                        placeholder="Tell us how we can help..." />
                                </div>
                                <button type="submit" className="btn-primary w-full md:w-auto">
                                    <Send size={16} />
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* Social */}
            <section className="py-16 px-6 bg-ivory">
                <div className="max-w-2xl mx-auto text-center">
                    <span className="luxury-label text-kesari-gold mb-3 block">Follow Us</span>
                    <h2 className="font-playfair text-3xl text-text-dark mb-6">Connect With MURLI</h2>
                    <div className="flex justify-center gap-4">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full border border-warm-brown/15 flex items-center justify-center text-text-light hover:border-kesari-gold hover:text-kesari-gold transition-all duration-300">
                            <Instagram size={20} />
                        </a>
                        <a href="mailto:hello@murli.in"
                            className="w-12 h-12 rounded-full border border-warm-brown/15 flex items-center justify-center text-text-light hover:border-kesari-gold hover:text-kesari-gold transition-all duration-300">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
            <Chatbot />
        </main>
    );
}
