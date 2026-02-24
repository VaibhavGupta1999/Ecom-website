'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Heart, ArrowLeft, Check, Truck, RefreshCw, Shield, ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import Chatbot from '@/components/Chatbot';
import productsData from '@/data/products.json';

export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [openAccordion, setOpenAccordion] = useState(null);

    useEffect(() => {
        const foundProduct = productsData.products.find(p => p.id === params.id);
        if (foundProduct) {
            setProduct(foundProduct);
            const related = productsData.products
                .filter(p => p.id !== params.id && p.occasion === foundProduct.occasion)
                .slice(0, 4);
            setRelatedProducts(related);
        }
    }, [params.id]);

    const addToCart = () => {
        if (!product) return;

        const cart = JSON.parse(localStorage.getItem('murli-cart') || '[]');
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }

        localStorage.setItem('murli-cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('storage'));

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const buyNow = () => {
        addToCart();
        router.push('/checkout');
    };

    const toggleAccordion = (section) => {
        setOpenAccordion(openAccordion === section ? null : section);
    };

    if (!product) {
        return (
            <main className="min-h-screen bg-cream">
                <Navbar />
                <div className="pt-28 pb-20 px-6 text-center">
                    <span className="text-6xl mb-4 block">🔍</span>
                    <h2 className="font-playfair text-3xl text-text-dark mb-4">Product Not Found</h2>
                    <Link href="/earrings" className="btn-primary">
                        Browse Collection
                    </Link>
                </div>
                <Footer />
            </main>
        );
    }

    const accordionSections = [
        {
            id: 'materials',
            title: 'Materials & Craftsmanship',
            content: product.material || 'Premium handcrafted materials',
        },
        {
            id: 'care',
            title: 'Care Instructions',
            content: product.care || 'Store in a dry place. Avoid contact with water and perfumes.',
        },
        {
            id: 'shipping',
            title: 'Shipping & Returns',
            content: 'Free shipping on orders above ₹1,499. Delivery within 5–7 business days. 7-day easy returns with full refund or exchange.',
        },
    ];

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Breadcrumb */}
            <div className="pt-24 pb-4 px-6 bg-ivory">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center gap-2 text-sm">
                        <Link href="/" className="text-text-light hover:text-kesari-gold transition-colors">
                            Home
                        </Link>
                        <span className="text-warm-brown/30">/</span>
                        <Link href="/earrings" className="text-text-light hover:text-kesari-gold transition-colors">
                            Earrings
                        </Link>
                        <span className="text-warm-brown/30">/</span>
                        <span className="text-text-dark">{product.name}</span>
                    </div>
                </div>
            </div>

            {/* Product Section */}
            <section className="py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Image Gallery */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="aspect-square rounded-3xl overflow-hidden bg-ivory relative group">
                                {product.image ? (
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream to-ivory">
                                        <span className="text-9xl">💎</span>
                                    </div>
                                )}

                                {/* Badges */}
                                {product.isNew && (
                                    <span className="absolute top-6 left-6 bg-charcoal text-white luxury-label px-4 py-2 rounded-full">
                                        New Arrival
                                    </span>
                                )}
                                {product.isBestseller && (
                                    <span className="absolute top-6 left-6 bg-kesari-gold text-white luxury-label px-4 py-2 rounded-full">
                                        Bestseller
                                    </span>
                                )}

                                {/* Wishlist */}
                                <button className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-text-dark hover:text-red-500 transition-colors shadow-luxury">
                                    <Heart size={22} />
                                </button>
                            </div>

                            {/* Thumbnails */}
                            <div className="grid grid-cols-4 gap-3">
                                {[0, 1, 2, 3].map((idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`aspect-square rounded-xl overflow-hidden bg-ivory border-2 transition-all duration-300 ${selectedImage === idx
                                                ? 'border-kesari-gold shadow-luxury-gold'
                                                : 'border-transparent hover:border-kesari-gold/30'
                                            }`}
                                    >
                                        <div className="w-full h-full flex items-center justify-center text-3xl">
                                            💎
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="space-y-6">
                            {/* Category */}
                            <span className="luxury-label text-kesari-gold">
                                {product.category} Collection
                            </span>

                            {/* Title */}
                            <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-text-dark">
                                {product.name}
                            </h1>

                            {/* Price */}
                            <div className="flex items-baseline gap-3">
                                <span className="font-playfair text-3xl font-bold text-kesari-gold">
                                    ₹{product.price?.toLocaleString('en-IN')}
                                </span>
                                <span className="text-text-light line-through text-sm">
                                    ₹{Math.round(product.price * 1.2).toLocaleString('en-IN')}
                                </span>
                                <span className="text-sage-green text-xs font-medium bg-sage-green/10 px-2 py-1 rounded-full">
                                    20% OFF
                                </span>
                            </div>

                            {/* Gold Divider */}
                            <div className="gold-divider" />

                            {/* Description */}
                            <p className="text-text-light leading-relaxed">
                                {product.description}
                            </p>

                            {/* Microcopy */}
                            <p className="text-xs text-kesari-gold/70 italic">
                                ✦ Handcrafted using traditional techniques
                            </p>

                            {/* Accordion */}
                            <div className="border-t border-warm-brown/10">
                                {accordionSections.map((section) => (
                                    <div key={section.id} className="border-b border-warm-brown/10">
                                        <button
                                            onClick={() => toggleAccordion(section.id)}
                                            className="w-full flex items-center justify-between py-4 text-left text-text-dark hover:text-kesari-gold transition-colors"
                                        >
                                            <span className="text-sm font-medium">{section.title}</span>
                                            <ChevronDown
                                                size={18}
                                                className={`text-text-light transition-transform duration-300 ${openAccordion === section.id ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        </button>
                                        <div
                                            className={`overflow-hidden transition-all duration-300 ${openAccordion === section.id ? 'max-h-40 pb-4' : 'max-h-0'
                                                }`}
                                        >
                                            <p className="text-text-light text-sm leading-relaxed">{section.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Quantity */}
                            <div className="flex items-center gap-4">
                                <span className="text-text-dark text-sm font-medium">Quantity</span>
                                <div className="flex items-center border border-warm-brown/15 rounded-full">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-10 h-10 flex items-center justify-center text-text-dark hover:text-kesari-gold transition-colors"
                                    >
                                        −
                                    </button>
                                    <span className="w-10 text-center text-text-dark font-medium text-sm">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-10 h-10 flex items-center justify-center text-text-dark hover:text-kesari-gold transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={addToCart}
                                    disabled={isAdded}
                                    className={`flex-1 py-4 rounded-full font-medium flex items-center justify-center gap-2 transition-all duration-300 text-sm ${isAdded
                                            ? 'bg-sage-green text-white'
                                            : 'bg-transparent border-2 border-kesari-gold text-kesari-gold hover:bg-kesari-gold hover:text-white'
                                        }`}
                                    style={{ letterSpacing: '0.05em' }}
                                >
                                    {isAdded ? (
                                        <>
                                            <Check size={18} />
                                            Added to Cart
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingBag size={18} />
                                            Add to Cart
                                        </>
                                    )}
                                </button>
                                <button
                                    onClick={buyNow}
                                    className="flex-1 btn-dark py-4"
                                >
                                    Buy Now
                                </button>
                            </div>

                            {/* Trust Badges */}
                            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-warm-brown/10">
                                {[
                                    { icon: <Truck size={20} />, title: 'Free Shipping', subtitle: 'Above ₹1,499' },
                                    { icon: <RefreshCw size={20} />, title: '7-Day Returns', subtitle: 'Easy Exchange' },
                                    { icon: <Shield size={20} />, title: 'Quality Assured', subtitle: 'Handcrafted' },
                                ].map((badge, idx) => (
                                    <div key={idx} className="text-center">
                                        <div className="w-10 h-10 rounded-full bg-ivory flex items-center justify-center mx-auto mb-2 text-kesari-gold">
                                            {badge.icon}
                                        </div>
                                        <p className="text-xs font-medium text-text-dark">{badge.title}</p>
                                        <p className="text-[10px] text-text-light">{badge.subtitle}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="py-24 px-6 bg-ivory">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <span className="luxury-label text-kesari-gold mb-3 block">Complete the Look</span>
                            <h2 className="font-playfair text-3xl md:text-4xl text-text-dark">
                                You May Also Love
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((item) => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* JSON-LD Product Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Product',
                        name: product.name,
                        description: product.description,
                        image: product.image || '',
                        brand: {
                            '@type': 'Brand',
                            name: 'MURLI',
                        },
                        offers: {
                            '@type': 'Offer',
                            price: product.price,
                            priceCurrency: 'INR',
                            availability: 'https://schema.org/InStock',
                            seller: {
                                '@type': 'Organization',
                                name: 'MURLI',
                            },
                        },
                        category: product.category,
                        material: product.material,
                    }),
                }}
            />

            <Footer />
            <Chatbot />
        </main>
    );
}
