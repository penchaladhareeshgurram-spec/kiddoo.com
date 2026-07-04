import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      {/* Newsletter Section */}
      <div className="bg-[#6EC6FF]/10 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Join the Little Wonders Family!
          </h3>
          <p className="text-slate-600 mb-8 font-medium">
            Subscribe to our newsletter for exclusive offers, parenting tips, and new arrival alerts.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full pl-12 pr-4 py-4 rounded-full bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#EE4D91] transition-shadow"
                required
              />
            </div>
            <button 
              type="submit"
              className="px-8 py-4 bg-[#EE4D91] text-white font-bold rounded-full hover:bg-[#d44180] transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="font-extrabold tracking-tight text-3xl flex items-center leading-none">
              <span className="text-[#6EC6FF]">L</span>
              <span className="text-[#FFB6C1]">i</span>
              <span className="text-[#8BE9A8]">t</span>
              <span className="text-[#FFD93D]">t</span>
              <span className="text-[#C8A2FF]">l</span>
              <span className="text-[#6EC6FF]">e</span>
              <span className="text-[#FFB6C1] ml-1.5">W</span>
              <span className="text-[#8BE9A8]">o</span>
              <span className="text-[#FFD93D]">n</span>
              <span className="text-[#C8A2FF]">d</span>
              <span className="text-[#6EC6FF]">e</span>
              <span className="text-[#FFB6C1]">r</span>
              <span className="text-[#8BE9A8]">s</span>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed">
              Everything your little one loves. Premium toys, clothing, and essentials for babies and kids 0-10 years.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#EE4D91] hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#EE4D91] hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#EE4D91] hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#EE4D91] hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 text-lg mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Babies (0-2 Yrs)</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Toddlers (2-5 Yrs)</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Kids (5-10 Yrs)</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Educational Toys</a></li>
              <li><a href="#" className="text-[#EE4D91] hover:text-[#d44180] font-bold transition-colors">Flash Sale</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-lg mb-6">Customer Care</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Track Your Order</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Gift Cards</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 text-lg mb-6">About Us</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Our Story</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Parenting Blog</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-[#EE4D91] font-medium transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} Little Wonders. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Payment methods placeholders */}
            <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center text-xs font-bold text-slate-400">VISA</div>
            <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center text-xs font-bold text-slate-400">MC</div>
            <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center text-xs font-bold text-slate-400">PAYPAL</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
