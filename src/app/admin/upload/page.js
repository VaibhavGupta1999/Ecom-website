'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Upload, X, Save, ImagePlus, LayoutDashboard, Package, Store } from 'lucide-react';
import productsData from '@/data/products.json';

export default function UploadProductPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-cream flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-2 border-kesari-gold/20 border-t-kesari-gold rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-text-light text-sm">Loading...</p>
                </div>
            </div>
        }>
            <UploadProductInner />
        </Suspense>
    );
}

function UploadProductInner() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams.get('edit');
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        name: '', price: '', description: '', category: 'Daily Wear',
        occasion: 'Daily', material: '', care: '',
        isNew: false, isBestseller: false, inStock: true,
    });
    const [imagePreview, setImagePreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editId) {
            const savedProducts = localStorage.getItem('murli-products');
            const products = savedProducts ? JSON.parse(savedProducts) : productsData.products;
            const product = products.find(p => p.id === editId);
            if (product) {
                setFormData({
                    name: product.name, price: product.price.toString(),
                    description: product.description, category: product.category,
                    occasion: product.occasion, material: product.material,
                    care: product.care, isNew: product.isNew,
                    isBestseller: product.isBestseller, inStock: product.inStock,
                });
                if (product.image) setImagePreview(product.image);
            }
        }
    }, [editId]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { alert('Image size should be less than 5MB'); return; }
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Product name is required';
        if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        if (!formData.material.trim()) newErrors.material = 'Material is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));

        const savedProducts = localStorage.getItem('murli-products');
        let products = savedProducts ? JSON.parse(savedProducts) : productsData.products;
        const newProduct = {
            id: editId || Date.now().toString(),
            name: formData.name, price: parseFloat(formData.price),
            description: formData.description, category: formData.category,
            occasion: formData.occasion, material: formData.material,
            care: formData.care || 'Store in a dry place. Avoid contact with water and perfumes.',
            image: imagePreview || null, isNew: formData.isNew,
            isBestseller: formData.isBestseller, inStock: formData.inStock,
        };

        if (editId) {
            products = products.map(p => p.id === editId ? newProduct : p);
        } else {
            products.unshift(newProduct);
        }

        localStorage.setItem('murli-products', JSON.stringify(products));
        setIsSubmitting(false);
        router.push('/admin');
    };

    return (
        <div className="min-h-screen bg-cream flex">
            {/* Dark Sidebar */}
            <aside className="hidden lg:flex w-64 bg-charcoal flex-col fixed h-full z-40">
                <div className="px-6 py-6 border-b border-white/5">
                    <Link href="/" className="flex items-center gap-3">
                        <span className="font-playfair text-xl font-bold text-white tracking-wider">MURLI</span>
                        <span className="text-[10px] bg-kesari-gold text-white px-2 py-0.5 rounded-full font-medium">Admin</span>
                    </Link>
                </div>
                <nav className="flex-1 px-4 py-6 space-y-1">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-colors text-sm">
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-colors text-sm">
                        <Package size={18} /> Products
                    </Link>
                    <Link href="/admin/upload" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 text-white text-sm">
                        <Upload size={18} /> Add Product
                    </Link>
                </nav>
                <div className="px-4 py-6 border-t border-white/5">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-kesari-gold transition-colors text-sm">
                        <Store size={18} /> View Store
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 lg:ml-64">
                {/* Mobile Header */}
                <header className="lg:hidden bg-ivory shadow-soft sticky top-0 z-50">
                    <div className="px-6 py-4 flex items-center gap-4">
                        <Link href="/admin" className="text-text-light hover:text-kesari-gold transition-colors">
                            <ArrowLeft size={22} />
                        </Link>
                        <h1 className="font-playfair text-lg text-text-dark">
                            {editId ? 'Edit Product' : 'Add New Product'}
                        </h1>
                    </div>
                </header>

                <main className="p-6 lg:p-10 max-w-4xl">
                    <div className="mb-8 hidden lg:block">
                        <Link href="/admin" className="inline-flex items-center gap-2 text-text-light hover:text-kesari-gold transition-colors text-sm mb-4">
                            <ArrowLeft size={16} /> Back to Dashboard
                        </Link>
                        <h1 className="font-playfair text-3xl text-text-dark">
                            {editId ? 'Edit Product' : 'Add New Product'}
                        </h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Image Upload */}
                        <div className="bg-ivory rounded-3xl p-8 shadow-soft">
                            <h2 className="font-playfair text-xl text-text-dark mb-6">Product Image</h2>
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="w-full md:w-64 aspect-square rounded-2xl overflow-hidden bg-cream flex items-center justify-center relative">
                                    {imagePreview ? (
                                        <>
                                            <Image src={imagePreview} alt="Product preview" fill className="object-cover" />
                                            <button type="button" onClick={removeImage}
                                                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors">
                                                <X size={16} />
                                            </button>
                                        </>
                                    ) : (
                                        <div className="text-center p-6">
                                            <ImagePlus size={40} className="mx-auto mb-3 text-text-light/30" />
                                            <p className="text-text-light text-xs">No image</p>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <div onClick={() => fileInputRef.current?.click()}
                                        className="border-2 border-dashed border-warm-brown/15 rounded-2xl p-8 text-center cursor-pointer hover:border-kesari-gold/30 transition-colors">
                                        <Upload size={28} className="mx-auto mb-3 text-kesari-gold" />
                                        <p className="text-text-dark font-medium text-sm mb-1">Click to upload</p>
                                        <p className="text-text-light text-xs">PNG, JPG up to 5MB</p>
                                    </div>
                                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                </div>
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="bg-ivory rounded-3xl p-8 shadow-soft">
                            <h2 className="font-playfair text-xl text-text-dark mb-6">Product Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="md:col-span-2">
                                    <label className="block text-text-dark text-sm font-medium mb-2">Product Name *</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.name ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm`}
                                        placeholder="e.g., Celestial Jhumka" />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-text-dark text-sm font-medium mb-2">Price (₹) *</label>
                                    <input type="number" name="price" value={formData.price} onChange={handleChange} min="0"
                                        className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.price ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm`}
                                        placeholder="e.g., 1499" />
                                    {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                                </div>
                                <div>
                                    <label className="block text-text-dark text-sm font-medium mb-2">Occasion</label>
                                    <select name="occasion" value={formData.occasion} onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl bg-cream focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm">
                                        {['Daily', 'Festive', 'Bridal'].map(o => <option key={o} value={o}>{o}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-text-dark text-sm font-medium mb-2">Category</label>
                                    <select name="category" value={formData.category} onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl bg-cream focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm">
                                        {['Daily Wear', 'Festive', 'Bridal'].map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-text-dark text-sm font-medium mb-2">Material *</label>
                                    <input type="text" name="material" value={formData.material} onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.material ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 text-sm`}
                                        placeholder="e.g., Gold-plated brass" />
                                    {errors.material && <p className="text-red-500 text-xs mt-1">{errors.material}</p>}
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-text-dark text-sm font-medium mb-2">Description *</label>
                                    <textarea name="description" value={formData.description} onChange={handleChange} rows={4}
                                        className={`w-full px-4 py-3 rounded-xl bg-cream border ${errors.description ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 resize-none text-sm`}
                                        placeholder="Describe your product..." />
                                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-text-dark text-sm font-medium mb-2">Care Instructions</label>
                                    <textarea name="care" value={formData.care} onChange={handleChange} rows={2}
                                        className="w-full px-4 py-3 rounded-xl bg-cream focus:outline-none focus:ring-2 focus:ring-kesari-gold/20 resize-none text-sm"
                                        placeholder="e.g., Store in a dry place." />
                                </div>
                            </div>

                            {/* Badges */}
                            <div className="mt-8 pt-8 border-t border-warm-brown/10">
                                <h3 className="font-medium text-text-dark text-sm mb-4">Product Badges</h3>
                                <div className="flex flex-wrap gap-6">
                                    {[
                                        { name: 'isNew', label: 'New Arrival' },
                                        { name: 'isBestseller', label: 'Bestseller' },
                                        { name: 'inStock', label: 'In Stock' },
                                    ].map(badge => (
                                        <label key={badge.name} className="flex items-center gap-3 cursor-pointer">
                                            <input type="checkbox" name={badge.name} checked={formData[badge.name]} onChange={handleChange}
                                                className="w-4 h-4 rounded border-warm-brown/30 text-kesari-gold focus:ring-kesari-gold/30 accent-kesari-gold" />
                                            <span className="text-text-dark text-sm">{badge.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="flex items-center justify-end gap-4">
                            <Link href="/admin" className="px-6 py-3 rounded-full text-text-light hover:text-text-dark transition-colors text-sm">
                                Cancel
                            </Link>
                            <button type="submit" disabled={isSubmitting} className="btn-primary text-sm disabled:opacity-50">
                                {isSubmitting ? (
                                    <>
                                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save size={16} />
                                        {editId ? 'Update Product' : 'Save Product'}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
}
