import React from 'react';
import { Search, ShoppingCart, Heart, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';

function Logo() {
  return (
    <div className="flex flex-col items-start cursor-pointer">
      <div className="font-extrabold tracking-tight text-2xl md:text-3xl flex items-center leading-none">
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
      <div className="text-[10px] font-semibold italic text-slate-500 tracking-wide mt-1">
        Everything Your Little One Loves
      </div>
    </div>
  );
}

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user } = useAuth();

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      {/* Top Bar */}
      <div className="bg-[#C8A2FF] text-white text-xs md:text-sm font-medium text-center py-2 px-4">
        Free shipping on orders over ₹999! 🎉 Use code: WONDERS10 for 10% off
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for toys, clothes, diapers..."
                className="w-full pl-12 pr-4 py-3 rounded-full bg-slate-100 border-none focus:ring-2 focus:ring-[#6EC6FF] text-slate-900 placeholder:text-slate-500 transition-shadow"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <Link to={user ? "/dashboard" : "/login"} className="hidden sm:flex flex-col items-center p-2 text-slate-600 hover:text-[#EE4D91] transition-colors">
              <User className="w-6 h-6" />
              <span className="text-[10px] font-bold mt-1">{user ? 'Dashboard' : 'Account'}</span>
            </Link>
            <Link to="/dashboard" className="hidden sm:flex flex-col items-center p-2 text-slate-600 hover:text-[#EE4D91] transition-colors relative">
              <Heart className="w-6 h-6" />
              <span className="text-[10px] font-bold mt-1">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#FFD93D] text-[#EE4D91] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="flex flex-col items-center p-2 text-slate-600 hover:text-[#EE4D91] transition-colors relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="hidden sm:block text-[10px] font-bold mt-1">Cart</span>
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#EE4D91] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 pb-4">
          <Link to="/" className="text-slate-800 font-bold hover:text-[#EE4D91] transition-colors">Home</Link>
          <Link to="/shop" className="text-slate-600 font-bold hover:text-[#EE4D91] transition-colors">Shop All</Link>
          <Link to="/shop?age=0-2" className="text-slate-600 font-bold hover:text-[#EE4D91] transition-colors">Babies (0-2)</Link>
          <Link to="/shop?age=2-5" className="text-slate-600 font-bold hover:text-[#EE4D91] transition-colors">Toddlers (2-5)</Link>
          <Link to="/shop?age=5-10" className="text-slate-600 font-bold hover:text-[#EE4D91] transition-colors">Kids (5-10)</Link>
          <Link to="/shop?sale=true" className="text-[#EE4D91] font-bold hover:text-[#d44180] transition-colors">Sale %</Link>
        </nav>
      </div>
    </header>
  );
}
