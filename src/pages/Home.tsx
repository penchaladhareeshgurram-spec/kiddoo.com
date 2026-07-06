import React from 'react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductGrid from '../components/ProductGrid';
import { products, categories } from '../data/mockData';

import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      <Hero />
      <CategorySection categories={categories} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        <ProductGrid title="Best Sellers" products={products.slice(0, 4)} />
        <ProductGrid title="Trending Products" products={products.slice(4, 8)} />
        
        <div className="rounded-[2.5rem] bg-[#C8A2FF]/20 overflow-hidden relative flex flex-col md:flex-row items-center p-8 md:p-12 shadow-sm border border-[#C8A2FF]/30">
          <div className="flex-1 z-10 text-center md:text-left mb-8 md:mb-0">
            <span className="inline-block py-1 px-3 rounded-full bg-white text-[#C8A2FF] font-bold text-xs uppercase tracking-wider mb-4">
              Special Offer
            </span>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
              Bundle & Save on <br /> Newborn Essentials
            </h3>
            <p className="text-lg text-slate-700 mb-8 max-w-md mx-auto md:mx-0">
              Get everything you need for your little one's first months and save up to 30%.
            </p>
            <Link to="/shop?sale=true" className="inline-block px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-md">
              Shop Bundles
            </Link>
          </div>
          <div className="flex-1 relative w-full max-w-md">
            <img 
              src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800" 
              alt="Baby essentials" 
              className="rounded-[2rem] shadow-xl rotate-3 border-4 border-white w-full object-cover aspect-square"
            />
          </div>
        </div>

        <ProductGrid title="New Arrivals" products={products.slice(8, 12)} />
        <ProductGrid title="Educational Toys" products={products.filter(p => p.category === 'Toys')} />
        <ProductGrid title="Baby Essentials" products={products.filter(p => ['Baby Care', 'Feeding', 'Furniture', 'Gifts'].includes(p.category)).slice(0, 4)} />
      </div>
    </main>
  );
}
