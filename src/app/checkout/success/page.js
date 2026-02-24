'use client';

import Link from 'next/link';
import { Check, ArrowRight, Package, Mail } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function OrderSuccessPage() {
    const orderNumber = `MURLI${Date.now().toString().slice(-8)}`;

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            <section className="pt-28 pb-20 px-6 relative overflow-hidden">
                {/* Subtle background gradient */}
                <div className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage: 'radial-gradient(ellipse at 50% 30%, rgba(198, 161, 74, 0.08), transparent 60%)',
                    }}
                />

                <div className="max-w-2xl mx-auto text-center relative z-10">
                    {/* Success Icon */}
                    <div className="w-20 h-20 rounded-full bg-sage-green mx-auto mb-8 flex items-center justify-center animate-fade-in shadow-luxury">
                        <Check className="w-10 h-10 text-white" />
                    </div>

                    <h1 className="font-playfair text-4xl md:text-5xl text-text-dark mb-4 animate-fade-in">
                        Thank You!
                    </h1>
                    <p className="text-text-light text-lg mb-8 animate-fade-in-up">
                        Your order has been placed successfully. We&apos;re preparing your beautiful earrings with love and care.
                    </p>

                    {/* Order Details Card */}
                    <div className="bg-ivory rounded-3xl p-8 mb-8 text-left animate-fade-in-up shadow-luxury">
                        <div className="flex items-center justify-between mb-6 pb-6 border-b border-warm-brown/10">
                            <div>
                                <p className="text-text-light text-xs luxury-label">Order Number</p>
                                <p className="font-mono font-semibold text-text-dark text-lg mt-1">{orderNumber}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-text-light text-xs luxury-label">Date</p>
                                <p className="text-text-dark text-sm mt-1">{new Date().toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                })}</p>
                            </div>
                        </div>

                        {/* Status Timeline */}
                        <div className="space-y-4">
                            <h3 className="font-playfair text-lg text-text-dark mb-4">What&apos;s Next?</h3>

                            {[
                                { icon: <Check size={18} />, title: 'Order Confirmed', desc: "We've received your order", active: true, color: 'sage-green' },
                                { icon: <Package size={18} />, title: 'Being Prepared', desc: 'Your earrings are being carefully packed', active: true, color: 'kesari-gold' },
                                { icon: <Mail size={18} />, title: 'Shipping Soon', desc: "You'll receive tracking details via SMS", active: false, color: 'text-light' },
                            ].map((step, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${step.active ? `bg-${step.color}/20 text-${step.color}` : 'bg-cream text-text-light'
                                        }`}>
                                        {step.icon}
                                    </div>
                                    <div>
                                        <p className={`font-medium ${step.active ? 'text-text-dark' : 'text-text-light'}`}>{step.title}</p>
                                        <p className="text-text-light text-sm">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Help */}
                    <div className="bg-ivory rounded-2xl p-5 mb-8 animate-fade-in-up border border-warm-brown/10">
                        <p className="text-text-dark text-sm">
                            Need help? Call us at{' '}
                            <a href="tel:+919876543210" className="font-semibold text-kesari-gold hover:underline">
                                +91 98765 43210
                            </a>
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
                        <Link href="/earrings" className="btn-primary">
                            Continue Shopping
                            <ArrowRight size={18} />
                        </Link>
                        <Link href="/" className="btn-secondary">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
