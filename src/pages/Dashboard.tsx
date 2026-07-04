import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { LogOut, Package, Heart, Settings, User as UserIcon, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const { items: wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'settings'>('orders');

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center mb-6">
            <div className="w-20 h-20 rounded-full bg-[#C8A2FF]/20 flex items-center justify-center mb-4 text-[#C8A2FF]">
              {user.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="w-full h-full rounded-full object-cover" />
              ) : (
                <UserIcon className="w-10 h-10" />
              )}
            </div>
            <h2 className="font-bold text-slate-900 line-clamp-1">{user.displayName || 'Little Wonder'}</h2>
            <p className="text-xs text-slate-500 mt-1 line-clamp-1">{user.email}</p>
          </div>
          
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-colors ${
                activeTab === 'orders' ? 'bg-[#EE4D91]/10 text-[#EE4D91]' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Package className="w-5 h-5" />
              Orders
            </button>
            <button 
              onClick={() => setActiveTab('wishlist')}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-colors ${
                activeTab === 'wishlist' ? 'bg-[#EE4D91]/10 text-[#EE4D91]' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart className="w-5 h-5" />
              Wishlist
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-colors ${
                activeTab === 'settings' ? 'bg-[#EE4D91]/10 text-[#EE4D91]' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Settings className="w-5 h-5" />
              Settings
            </button>
            <div className="h-px bg-slate-100 my-2"></div>
            <button 
              onClick={handleSignOut}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-600 hover:text-red-500 hover:bg-red-50 font-bold text-sm transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-8 capitalize">{activeTab}</h1>
          
          <div className={`bg-white rounded-3xl p-8 shadow-sm border border-slate-100 min-h-[300px] ${
            activeTab === 'orders' || activeTab === 'settings' || (activeTab === 'wishlist' && wishlistItems.length === 0) 
              ? 'flex flex-col items-center justify-center text-center' 
              : ''
          }`}>
            {activeTab === 'orders' && (
              <>
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Package className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">No orders yet</h3>
                <p className="text-slate-500 mb-6">When you place an order, it will appear here.</p>
                <button 
                  onClick={() => navigate('/')}
                  className="bg-[#32B44A] hover:bg-[#2a993e] text-white px-6 py-2.5 rounded-full font-bold transition-colors"
                >
                  Start Shopping
                </button>
              </>
            )}

            {activeTab === 'settings' && (
              <>
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Settings className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Account Settings</h3>
                <p className="text-slate-500">Settings configuration coming soon.</p>
              </>
            )}

            {activeTab === 'wishlist' && wishlistItems.length === 0 && (
              <>
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Your wishlist is empty</h3>
                <p className="text-slate-500 mb-6">Save your favorite items here to buy later.</p>
                <button 
                  onClick={() => navigate('/')}
                  className="bg-[#32B44A] hover:bg-[#2a993e] text-white px-6 py-2.5 rounded-full font-bold transition-colors"
                >
                  Explore Products
                </button>
              </>
            )}

            {activeTab === 'wishlist' && wishlistItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {wishlistItems.map(product => (
                  <div key={product.id} className="flex gap-4 p-4 border border-slate-100 rounded-2xl bg-slate-50 relative group">
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-2 right-2 p-1.5 bg-white rounded-full text-slate-300 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-all z-10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <Link to={`/product/${product.id}`} className="w-24 h-24 flex-shrink-0 bg-white rounded-xl overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 mb-1">{product.brand}</div>
                        <Link to={`/product/${product.id}`} className="font-bold text-sm text-slate-800 line-clamp-2 hover:text-[#EE4D91]">
                          {product.name}
                        </Link>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-extrabold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                        <button 
                          onClick={() => addToCart(product, 1, product.variants?.sizes?.[0], product.variants?.colors?.[0])}
                          className="p-2 bg-[#32B44A] text-white rounded-lg hover:bg-[#2a993e] transition-colors"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
}
