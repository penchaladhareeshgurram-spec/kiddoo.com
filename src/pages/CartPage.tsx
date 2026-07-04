import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, cartTotal, tax, shipping, finalTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-4xl">🛍️</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 text-center max-w-sm">
          Looks like you haven't added any little wonders to your cart yet.
        </p>
        <Link 
          to="/"
          className="bg-[#EE4D91] hover:bg-[#d63d7d] text-white px-8 py-3 rounded-full font-bold transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Your Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map(item => (
            <div key={item.id} className="flex gap-4 p-4 border border-slate-200 rounded-3xl bg-white shadow-sm">
              <Link to={`/product/${item.product.id}`} className="w-24 h-24 flex-shrink-0 bg-slate-50 rounded-2xl overflow-hidden">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </Link>
              
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-xs font-bold text-slate-400 mb-1">{item.product.brand}</div>
                    <Link to={`/product/${item.product.id}`} className="font-bold text-slate-800 line-clamp-1 hover:text-[#EE4D91]">
                      {item.product.name}
                    </Link>
                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 font-medium">
                      {item.selectedSize && <span className="bg-slate-100 px-2 py-0.5 rounded-md">Size: {item.selectedSize}</span>}
                      {item.selectedColor && <span className="bg-slate-100 px-2 py-0.5 rounded-md">Color: {item.selectedColor}</span>}
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-300 hover:text-red-500 p-1 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex justify-between items-end">
                  <div className="font-extrabold text-lg text-slate-900">
                    ₹{item.product.price.toLocaleString('en-IN')}
                  </div>
                  
                  <div className="flex items-center bg-slate-100 rounded-xl p-1">
                    <button 
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-white rounded-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-white rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm font-medium text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (5%)</span>
                <span className="font-bold text-slate-900">₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-slate-900">
                  {shipping === 0 ? <span className="text-[#32B44A]">Free</span> : `₹${shipping.toLocaleString('en-IN')}`}
                </span>
              </div>
            </div>
            
            <div className="pt-6 border-t border-slate-200 mb-8">
              <div className="flex justify-between items-end">
                <span className="font-bold text-slate-900">Total</span>
                <span className="text-2xl font-extrabold text-slate-900">₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <button className="w-full bg-[#32B44A] hover:bg-[#2a993e] text-white font-bold py-4 rounded-full flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#32B44A]/30">
              Proceed to Checkout
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
