import React from 'react';
import { Product } from '../types';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.variants?.sizes?.[0], product.variants?.colors?.[0]);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="block">
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-col group relative h-full"
      >
        {/* Badges */}
        <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-[#8BE9A8] text-slate-800 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              NEW
            </span>
          )}
          {product.discount && (
            <span className="bg-[#EE4D91] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={handleWishlist}
          className={`absolute top-6 right-6 z-10 p-2 backdrop-blur-sm rounded-full transition-colors shadow-sm ${isWishlisted ? 'bg-[#EE4D91] text-white' : 'bg-white/80 text-slate-400 hover:text-[#EE4D91] hover:bg-white'}`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-slate-50">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Quick View overlay */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-white text-slate-900 font-bold px-6 py-2 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
              Quick View
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col flex-1">
          <div className="text-xs font-bold text-slate-400 mb-1">{product.brand}</div>
          <h3 className="font-bold text-slate-800 leading-tight mb-2 line-clamp-2 hover:text-[#EE4D91] cursor-pointer">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-1 mb-3">
            <Star className="w-4 h-4 fill-[#FFD93D] text-[#FFD93D]" />
            <span className="text-sm font-bold text-slate-700">{product.rating}</span>
            <span className="text-xs text-slate-400">({product.reviews})</span>
          </div>

          <div className="flex items-center gap-2 mb-4 text-xs font-medium text-slate-500">
            <span className="px-2 py-1 bg-slate-100 rounded-md">{product.age}</span>
            <span className="px-2 py-1 bg-slate-100 rounded-md">{product.category}</span>
          </div>

          <div className="mt-auto flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-extrabold text-xl text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              )}
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="w-12 h-12 bg-[#32B44A] hover:bg-[#2a993e] text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
