/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Clock, Star, StarHalf, Navigation, Share2, Store, ShoppingBag } from 'lucide-react';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-[#F6B221]">
      {[...Array(Math.floor(rating))].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" />
      ))}
      {rating % 1 !== 0 && <StarHalf className="w-4 h-4 fill-current" />}
      {[...Array(5 - Math.ceil(rating))].map((_, i) => (
        <Star key={i + 10} className="w-4 h-4 text-slate-200" />
      ))}
    </div>
  );
}

function Logo() {
  return (
    <div className="flex flex-col items-start">
      <div className="font-extrabold tracking-tight text-4xl flex items-center leading-none">
        <span className="text-[#32B44A]">k</span>
        <span className="text-[#F6B221]">i</span>
        <span className="text-[#EE4D91]">d</span>
        <span className="text-[#32B44A]">d</span>
        <span className="text-[#F6B221]">o</span>
        <span className="text-[#EE4D91]">o</span>
      </div>
      <div className="text-xs font-semibold italic text-slate-700 tracking-wide mt-1">
        a newborn destination
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Logo />
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <a href="https://maps.app.goo.gl/ypyT6BcAoEnz7MUL6" target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-[#EE4D91] text-white rounded-full font-bold hover:bg-[#d44180] transition-colors shadow-sm">
                <Navigation className="w-4 h-4" />
                Directions
              </a>
              <a href="tel:08977884949" className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-[#32B44A] text-white rounded-full font-bold hover:bg-[#2a993e] transition-colors shadow-sm">
                <Phone className="w-4 h-4" />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Store Overview */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Kiddoo Baby Store</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xl font-bold text-slate-800">3.5</span>
              <StarRating rating={3.5} />
              <span className="text-slate-500 underline cursor-pointer hover:text-slate-700 font-medium">(8 reviews)</span>
            </div>
            
            <div className="space-y-4 text-slate-600 font-medium">
              <div className="flex gap-4 items-start">
                <Store className="w-5 h-5 text-[#32B44A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-900">Located in MGB Felicity Mall</p>
                  <p>Ambedkar Nagar, Nellore, Andhra Pradesh 524003</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-center">
                <Clock className="w-5 h-5 text-[#F6B221] shrink-0" />
                <div>
                  <span className="text-[#32B44A] font-bold">Open</span>
                  <span className="mx-2">&bull;</span>
                  <span>Closes 10 pm</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 w-full md:w-64 shrink-0">
            <img src="https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&q=80&w=400" alt="Store Interior" className="rounded-2xl object-cover h-32 w-full shadow-sm" />
            <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=400" alt="Toys" className="rounded-2xl object-cover h-32 w-full shadow-sm" />
          </div>
        </div>

        {/* Collections/Items */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <ShoppingBag className="w-6 h-6 text-[#EE4D91]" />
            <h2 className="text-2xl font-bold text-slate-800">Our Collections</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=800" alt="Baby Clothes" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-800">Newborn Apparel</h3>
                <p className="text-slate-500 text-sm mt-1">Soft, organic cotton clothing for the little ones.</p>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800" alt="Baby Toys" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-800">Educational Toys</h3>
                <p className="text-slate-500 text-sm mt-1">Safe and engaging toys for early development.</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=800" alt="Accessories" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-800">Baby Accessories</h3>
                <p className="text-slate-500 text-sm mt-1">Shoes, bibs, and essential gear for every day.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 mt-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">What Parents Say</h2>
              <div className="flex items-center gap-4 mt-3">
                <div className="text-4xl font-bold text-slate-900">3.5</div>
                <div>
                  <StarRating rating={3.5} />
                  <div className="text-sm font-medium text-slate-500 mt-1">Based on 8 Google reviews</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#e8f5e9] flex items-center justify-center font-bold text-[#32B44A]">
                  NR
                </div>
                <div>
                  <div className="font-bold text-slate-900">nishitha reddy</div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <StarRating rating={5} />
                    <span>4 years ago</span>
                  </div>
                </div>
              </div>
              <p className="text-slate-700 font-medium leading-relaxed">
                "Very fine collection with super good quality products which you can find all in one place for your kids"
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#fdf3e1] flex items-center justify-center font-bold text-[#F6B221]">
                  VK
                </div>
                <div>
                  <div className="font-bold text-slate-900 flex items-center gap-2">
                    vinay kumar
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <StarRating rating={5} />
                    <span>5 years ago</span>
                  </div>
                </div>
              </div>
              <p className="text-slate-700 font-medium leading-relaxed">
                "Super fine collection with great quality... must go for kiddoooooo"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

