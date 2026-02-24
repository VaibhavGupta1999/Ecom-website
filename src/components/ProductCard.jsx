'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Eye } from 'lucide-react';
import { useState } from 'react';

export default function ProductCard({ product }) {
    const [isAdded, setIsAdded] = useState(false);

    const addToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();

        const cart = JSON.parse(localStorage.getItem('murli-cart') || '[]');
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('murli-cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('storage'));

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1500);
    };

    return (
        <Link href={`/earrings/${product.id}`}>
            <div className="product-card group bg-ivory rounded-2xl overflow-hidden border border-transparent cursor-pointer">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-cream">
                    {product.image ? (
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover product-image transition-transform duration-700 ease-out"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream to-ivory">
                            <span className="text-7xl">💎</span>
                        </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-500 flex items-center justify-center gap-3">
                        <button
                            onClick={addToCart}
                            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-text-dark hover:text-kesari-gold hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 shadow-luxury"
                            title="Add to Cart"
                        >
                            <ShoppingBag size={20} />
                        </button>
                        <span className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-text-dark hover:text-kesari-gold hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 delay-100 shadow-luxury">
                            <Eye size={20} />
                        </span>
                    </div>

                    {/* Badges */}
                    {product.isNew && (
                        <span className="absolute top-4 left-4 bg-charcoal text-white luxury-label px-3 py-1.5 rounded-full">
                            New Arrival
                        </span>
                    )}
                    {product.isBestseller && (
                        <span className="absolute top-4 left-4 bg-kesari-gold text-white luxury-label px-3 py-1.5 rounded-full">
                            Bestseller
                        </span>
                    )}
                </div>

                {/* Content */}
                <div className="p-5">
                    <p className="luxury-label text-text-light mb-1.5">{product.category}</p>
                    <h3 className="font-playfair text-lg text-text-dark mb-2 group-hover:text-kesari-gold transition-colors duration-300">
                        {product.name}
                    </h3>
                    <p className="font-playfair text-kesari-gold font-bold text-lg">
                        ₹{product.price?.toLocaleString('en-IN')}
                    </p>
                </div>

                {/* Added to Cart Toast */}
                {isAdded && (
                    <div className="absolute bottom-4 left-4 right-4 bg-charcoal text-white text-sm py-2.5 px-4 rounded-xl text-center animate-fade-in-up shadow-luxury">
                        ✓ Added to cart
                    </div>
                )}
            </div>
        </Link>
    );
}
