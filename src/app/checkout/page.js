'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus, CreditCard, Smartphone, Building, ArrowLeft, Lock, Shield } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export default function CheckoutPage() {
    const router = useRouter();
    const [cart, setCart] = useState([]);
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        pincode: '',
        paymentMethod: 'upi',
    });
    const [errors, setErrors] = useState({});
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('murli-cart') || '[]');
        setCart(savedCart);
    }, []);

    const updateCart = (newCart) => {
        setCart(newCart);
        localStorage.setItem('murli-cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('storage'));
    };

    const updateQuantity = (id, delta) => {
        const newCart = cart.map(item => {
            if (item.id === id) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : null;
            }
            return item;
        }).filter(Boolean);
        updateCart(newCart);
    };

    const removeItem = (id) => {
        const newCart = cart.filter(item => item.id !== id);
        updateCart(newCart);
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 1499 ? 0 : 99;
    const total = subtotal + shipping;

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Enter valid 10-digit phone';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Enter valid 6-digit pincode';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        if (currentStep === 1) {
            setCurrentStep(2);
            return;
        }
        if (currentStep === 2) {
            if (!validateForm()) return;
            setCurrentStep(3);
            return;
        }
        if (cart.length === 0) return;

        setIsProcessing(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        localStorage.removeItem('murli-cart');
        window.dispatchEvent(new Event('storage'));
        router.push('/checkout/success');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const steps = [
        { num: 1, label: 'Cart' },
        { num: 2, label: 'Details' },
        { num: 3, label: 'Payment' },
    ];

    if (cart.length === 0) {
        return (
            <main className="min-h-screen bg-cream">
                <Navbar />
                <div className="pt-28 pb-20 px-6">
                    <div className="max-w-2xl mx-auto text-center bg-ivory rounded-3xl p-16">
                        <span className="text-7xl mb-6 block">🛒</span>
                        <h2 className="font-playfair text-3xl text-text-dark mb-4">Your Cart is Empty</h2>
                        <p className="text-text-light mb-8">
                            Discover our handcrafted collection and find your perfect pair.
                        </p>
                        <Link href="/earrings" className="btn-primary">
                            Explore Collection
                        </Link>
                    </div>
                </div>
                <Footer />
                <Chatbot />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            <section className="pt-28 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Back Button */}
                    <Link
                        href="/earrings"
                        className="inline-flex items-center gap-2 text-text-light hover:text-kesari-gold mb-8 transition-colors text-sm"
                    >
                        <ArrowLeft size={18} />
                        Continue Shopping
                    </Link>

                    {/* Step Progress Indicator */}
                    <div className="flex items-center justify-center gap-0 mb-12 max-w-md mx-auto">
                        {steps.map((step, idx) => (
                            <div key={step.num} className="flex items-center flex-1">
                                <div className="flex flex-col items-center flex-1">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${currentStep >= step.num
                                            ? 'bg-kesari-gold text-white'
                                            : 'bg-ivory text-text-light border border-warm-brown/15'
                                        }`}>
                                        {step.num}
                                    </div>
                                    <span className={`text-[11px] mt-2 font-medium ${currentStep >= step.num ? 'text-kesari-gold' : 'text-text-light'
                                        }`}>
                                        {step.label}
                                    </span>
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className={`h-[1px] w-full -mt-5 ${currentStep > step.num ? 'bg-kesari-gold' : 'bg-warm-brown/10'
                                        }`} />
                                )}
                            </div>
                        ))}
                    </div>

                    <h1 className="font-playfair text-3xl md:text-4xl text-text-dark mb-8 text-center">Checkout</h1>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items & Form */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Cart Items — always visible */}
                            <div className="bg-ivory rounded-3xl p-6">
                                <h2 className="font-playfair text-xl text-text-dark mb-6">Your Cart ({cart.length})</h2>
                                <div className="space-y-4">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex gap-4 p-4 bg-cream rounded-2xl">
                                            <div className="w-20 h-20 rounded-xl bg-ivory flex items-center justify-center text-3xl flex-shrink-0">
                                                💎
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-medium text-text-dark text-sm">{item.name}</h3>
                                                <p className="text-text-light text-xs">{item.category}</p>
                                                <p className="text-kesari-gold font-semibold mt-1 text-sm">
                                                    ₹{item.price?.toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-text-light hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                <div className="flex items-center border border-warm-brown/15 rounded-full">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="w-8 h-8 flex items-center justify-center text-text-dark hover:text-kesari-gold"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-7 text-center text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-text-dark hover:text-kesari-gold"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Shipping Form — Step 2+ */}
                            {currentStep >= 2 && (
                                <div className="bg-ivory rounded-3xl p-6 animate-fade-in-up">
                                    <h2 className="font-playfair text-xl text-text-dark mb-6">Shipping Details</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-text-dark text-sm font-medium mb-2">Full Name *</label>
                                            <input type="text" name="name" value={formData.name} onChange={handleChange}
                                                className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.name ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm`}
                                                placeholder="Enter your name" />
                                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-text-dark text-sm font-medium mb-2">Phone Number *</label>
                                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                                className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.phone ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm`}
                                                placeholder="10-digit phone number" />
                                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-text-dark text-sm font-medium mb-2">Email (Optional)</label>
                                            <input type="email" name="email" value={formData.email} onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl bg-cream focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm"
                                                placeholder="For order updates" />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-text-dark text-sm font-medium mb-2">Address *</label>
                                            <textarea name="address" value={formData.address} onChange={handleChange} rows={3}
                                                className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.address ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 resize-none text-sm`}
                                                placeholder="House/Flat No., Street, Landmark" />
                                            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-text-dark text-sm font-medium mb-2">City *</label>
                                            <input type="text" name="city" value={formData.city} onChange={handleChange}
                                                className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.city ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm`}
                                                placeholder="City" />
                                            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-text-dark text-sm font-medium mb-2">Pincode *</label>
                                            <input type="text" name="pincode" value={formData.pincode} onChange={handleChange}
                                                className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.pincode ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm`}
                                                placeholder="6-digit pincode" />
                                            {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Payment Method — Step 3 */}
                            {currentStep >= 3 && (
                                <div className="bg-ivory rounded-3xl p-6 animate-fade-in-up">
                                    <div className="flex items-center gap-2 mb-6">
                                        <Lock size={18} className="text-kesari-gold" />
                                        <h2 className="font-playfair text-xl text-text-dark">Payment Method</h2>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {[
                                            { id: 'upi', label: 'UPI', icon: <Smartphone size={22} />, sublabel: 'GPay, PhonePe, Paytm' },
                                            { id: 'card', label: 'Card', icon: <CreditCard size={22} />, sublabel: 'Credit/Debit Card' },
                                            { id: 'netbanking', label: 'Net Banking', icon: <Building size={22} />, sublabel: 'All Banks' },
                                        ].map((method) => (
                                            <label
                                                key={method.id}
                                                className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 ${formData.paymentMethod === method.id
                                                        ? 'bg-kesari-gold/10 border-2 border-kesari-gold'
                                                        : 'bg-cream border-2 border-transparent hover:border-kesari-gold/20'
                                                    }`}
                                            >
                                                <input type="radio" name="paymentMethod" value={method.id}
                                                    checked={formData.paymentMethod === method.id}
                                                    onChange={handleChange} className="hidden" />
                                                <div className={formData.paymentMethod === method.id ? 'text-kesari-gold' : 'text-text-light'}>
                                                    {method.icon}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-text-dark text-sm">{method.label}</p>
                                                    <p className="text-xs text-text-light">{method.sublabel}</p>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-2 mt-6 text-xs text-text-light">
                                        <Shield size={14} className="text-sage-green" />
                                        <span>Your payment is 100% secure and encrypted</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Order Summary Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-ivory rounded-3xl p-6 sticky top-28">
                                <h2 className="font-playfair text-xl text-text-dark mb-6">Order Summary</h2>

                                <div className="space-y-3 pb-6 border-b border-warm-brown/10">
                                    <div className="flex justify-between text-text-light text-sm">
                                        <span>Subtotal</span>
                                        <span>₹{subtotal.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-text-light text-sm">
                                        <span>Shipping</span>
                                        <span className={shipping === 0 ? 'text-sage-green font-medium' : ''}>
                                            {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                        </span>
                                    </div>
                                    {shipping > 0 && (
                                        <p className="text-xs text-sage-green">
                                            Add ₹{(1499 - subtotal).toLocaleString('en-IN')} more for free shipping
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-between py-6 border-b border-warm-brown/10">
                                    <span className="font-semibold text-text-dark">Total</span>
                                    <span className="font-playfair font-bold text-kesari-gold text-xl">
                                        ₹{total.toLocaleString('en-IN')}
                                    </span>
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={isProcessing}
                                    className="w-full btn-primary mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isProcessing ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                            Processing...
                                        </span>
                                    ) : currentStep === 1 ? (
                                        'Proceed to Details'
                                    ) : currentStep === 2 ? (
                                        'Proceed to Payment'
                                    ) : (
                                        `Place Order • ₹${total.toLocaleString('en-IN')}`
                                    )}
                                </button>

                                {/* Testimonial */}
                                <div className="mt-6 pt-6 border-t border-warm-brown/10">
                                    <p className="text-xs text-text-light italic leading-relaxed">
                                        &ldquo;The most beautiful earrings I&apos;ve ever owned. The craftsmanship is truly extraordinary.&rdquo;
                                    </p>
                                    <p className="text-xs text-kesari-gold mt-2 font-medium">— Priya S., Mumbai</p>
                                </div>

                                {/* Trust Badges */}
                                <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-warm-brown/10">
                                    <div className="flex items-center gap-1.5 text-text-light">
                                        <Lock size={14} className="text-kesari-gold" />
                                        <span className="text-[10px]">Secure</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-text-light">
                                        <CreditCard size={14} className="text-kesari-gold" />
                                        <span className="text-[10px]">Encrypted</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-text-light">
                                        <Shield size={14} className="text-kesari-gold" />
                                        <span className="text-[10px]">Protected</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <Chatbot />
        </main>
    );
}
