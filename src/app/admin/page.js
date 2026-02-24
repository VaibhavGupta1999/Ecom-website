'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, Package, TrendingUp, Users, ShoppingBag, LayoutDashboard, Upload, Store, AlertTriangle } from 'lucide-react';
import productsData from '@/data/products.json';

export default function AdminDashboard() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const savedProducts = localStorage.getItem('murli-products');
        if (savedProducts) {
            setProducts(JSON.parse(savedProducts));
        } else {
            setProducts(productsData.products);
            localStorage.setItem('murli-products', JSON.stringify(productsData.products));
        }
    }, []);

    const deleteProduct = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            const newProducts = products.filter(p => p.id !== id);
            setProducts(newProducts);
            localStorage.setItem('murli-products', JSON.stringify(newProducts));
        }
    };

    const lowStockCount = products.filter(p => !p.inStock).length;

    const stats = [
        { label: 'Total Products', value: products.length, icon: <Package size={22} />, color: 'bg-kesari-gold' },
        { label: 'Total Revenue', value: '₹1,25,000', icon: <TrendingUp size={22} />, color: 'bg-sage-green' },
        { label: 'Total Orders', value: '48', icon: <ShoppingBag size={22} />, color: 'bg-charcoal' },
        { label: 'Customers', value: '156', icon: <Users size={22} />, color: 'bg-warm-brown' },
    ];

    return (
        <div className="min-h-screen bg-cream flex">
            {/* Dark Sidebar */}
            <aside className="hidden lg:flex w-64 bg-charcoal flex-col fixed h-full z-40">
                {/* Logo */}
                <div className="px-6 py-6 border-b border-white/5">
                    <Link href="/" className="flex items-center gap-3">
                        <span className="font-playfair text-xl font-bold text-white tracking-wider">MURLI</span>
                        <span className="text-[10px] bg-kesari-gold text-white px-2 py-0.5 rounded-full font-medium">Admin</span>
                    </Link>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 px-4 py-6 space-y-1">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 text-white text-sm">
                        <LayoutDashboard size={18} />
                        Dashboard
                    </Link>
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-colors text-sm">
                        <Package size={18} />
                        Products
                    </Link>
                    <Link href="/admin/upload" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-colors text-sm">
                        <Upload size={18} />
                        Add Product
                    </Link>
                </nav>

                {/* Bottom Section */}
                <div className="px-4 py-6 border-t border-white/5">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-kesari-gold transition-colors text-sm">
                        <Store size={18} />
                        View Store
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 lg:ml-64">
                {/* Mobile Header */}
                <header className="lg:hidden bg-ivory shadow-soft sticky top-0 z-50">
                    <div className="px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="font-playfair text-xl font-bold text-text-dark">MURLI</span>
                            <span className="text-[10px] bg-kesari-gold text-white px-2 py-0.5 rounded-full font-medium">Admin</span>
                        </div>
                        <Link href="/admin/upload" className="btn-primary text-xs py-2 px-4">
                            <Plus size={16} /> Add
                        </Link>
                    </div>
                </header>

                <main className="p-6 lg:p-10">
                    {/* Page Title */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="font-playfair text-3xl text-text-dark">Dashboard</h1>
                            <p className="text-text-light text-sm mt-1">Welcome back to your store overview</p>
                        </div>
                        <Link href="/admin/upload" className="hidden lg:flex btn-primary text-sm py-2.5 px-5">
                            <Plus size={16} /> Add Product
                        </Link>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-ivory rounded-2xl p-6 shadow-soft hover:shadow-luxury transition-shadow duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`w-11 h-11 rounded-xl ${stat.color} flex items-center justify-center text-white`}>
                                        {stat.icon}
                                    </div>
                                </div>
                                <p className="text-text-light text-xs luxury-label">{stat.label}</p>
                                <p className="font-playfair text-2xl font-bold text-text-dark mt-1">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Low Stock Alert */}
                    {lowStockCount > 0 && (
                        <div className="bg-amber-50 border border-amber-200/50 rounded-2xl p-4 mb-8 flex items-center gap-3">
                            <AlertTriangle size={20} className="text-amber-600 flex-shrink-0" />
                            <p className="text-amber-800 text-sm">
                                <span className="font-semibold">{lowStockCount} product{lowStockCount > 1 ? 's' : ''}</span> are currently out of stock.
                            </p>
                        </div>
                    )}

                    {/* Products Table */}
                    <div className="bg-ivory rounded-3xl shadow-soft overflow-hidden">
                        <div className="p-6 border-b border-warm-brown/10 flex items-center justify-between">
                            <h2 className="font-playfair text-xl text-text-dark">Products</h2>
                            <Link
                                href="/admin/upload"
                                className="text-kesari-gold hover:text-gold-dark text-sm font-medium transition-colors flex items-center gap-1"
                            >
                                <Plus size={16} />
                                Add New
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-cream/50">
                                    <tr>
                                        <th className="text-left py-4 px-6 luxury-label text-text-light">Product</th>
                                        <th className="text-left py-4 px-6 luxury-label text-text-light">Category</th>
                                        <th className="text-left py-4 px-6 luxury-label text-text-light">Price</th>
                                        <th className="text-left py-4 px-6 luxury-label text-text-light">Status</th>
                                        <th className="text-right py-4 px-6 luxury-label text-text-light">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product.id} className="border-t border-warm-brown/5 hover:bg-cream/30 transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center text-xl flex-shrink-0">
                                                        💎
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-text-dark text-sm">{product.name}</p>
                                                        <p className="text-text-light text-xs">ID: {product.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-text-dark text-sm">{product.occasion}</span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-kesari-gold font-semibold text-sm">
                                                    ₹{product.price?.toLocaleString('en-IN')}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${product.inStock
                                                        ? 'bg-sage-green/15 text-sage-green'
                                                        : 'bg-red-100 text-red-600'
                                                    }`}>
                                                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Link href={`/earrings/${product.id}`}
                                                        className="p-2 rounded-lg hover:bg-cream transition-colors text-text-light hover:text-kesari-gold" title="View">
                                                        <Eye size={16} />
                                                    </Link>
                                                    <Link href={`/admin/upload?edit=${product.id}`}
                                                        className="p-2 rounded-lg hover:bg-cream transition-colors text-text-light hover:text-kesari-gold" title="Edit">
                                                        <Edit size={16} />
                                                    </Link>
                                                    <button onClick={() => deleteProduct(product.id)}
                                                        className="p-2 rounded-lg hover:bg-red-50 transition-colors text-text-light hover:text-red-500" title="Delete">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {products.length === 0 && (
                            <div className="text-center py-16">
                                <span className="text-5xl mb-4 block">📦</span>
                                <p className="text-text-light mb-4">No products yet</p>
                                <Link href="/admin/upload" className="btn-primary text-sm">
                                    Add First Product
                                </Link>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
