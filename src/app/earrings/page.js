'use client';

import { useState, useEffect } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import Chatbot from '@/components/Chatbot';
import productsData from '@/data/products.json';

export default function EarringsPage() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [activeFilter, setActiveFilter] = useState('All');
    const [sortBy, setSortBy] = useState('default');

    const filterOptions = ['All', 'Daily', 'Festive', 'Bridal'];

    useEffect(() => {
        setProducts(productsData.products);
        setFilteredProducts(productsData.products);
    }, []);

    useEffect(() => {
        let result = [...products];

        // Filter by occasion
        if (activeFilter !== 'All') {
            result = result.filter(p => p.occasion === activeFilter);
        }

        // Sort
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        setFilteredProducts(result);
    }, [activeFilter, sortBy, products]);

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Page Header */}
            <section className="pt-28 pb-12 px-6 bg-ivory">
                <div className="max-w-7xl mx-auto text-center">
                    <span className="luxury-label text-kesari-gold mb-3 block">Our Collection</span>
                    <h1 className="font-playfair text-4xl md:text-5xl text-text-dark mb-4">
                        Earrings
                    </h1>
                    <div className="gold-divider mx-auto mb-4" />
                    <p className="text-text-light max-w-xl mx-auto">
                        Discover handcrafted earrings for every occasion — from everyday elegance to bridal grandeur.
                    </p>
                </div>
            </section>

            {/* Filters & Products */}
            <section className="py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Filter Bar */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
                        {/* Filter Pills */}
                        <div className="flex items-center gap-3 flex-wrap">
                            {filterOptions.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                                            ? 'bg-kesari-gold text-white shadow-luxury-gold'
                                            : 'bg-ivory text-text-light hover:bg-cream border border-warm-brown/10 hover:border-kesari-gold/30'
                                        }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>

                        {/* Sort & Count */}
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-text-light">
                                {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} Found
                            </span>
                            <div className="flex items-center gap-2">
                                <SlidersHorizontal size={16} className="text-text-light" />
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="bg-ivory border border-warm-brown/10 text-text-dark text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-kesari-gold/30 cursor-pointer"
                                >
                                    <option value="default">Sort By</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Products Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <span className="text-6xl mb-4 block">🔍</span>
                            <h3 className="font-playfair text-2xl text-text-dark mb-2">No products found</h3>
                            <p className="text-text-light mb-6">Try adjusting your filters</p>
                            <button
                                onClick={() => { setActiveFilter('All'); setSortBy('default'); }}
                                className="btn-secondary"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
            <Chatbot />
        </main>
    );
}
