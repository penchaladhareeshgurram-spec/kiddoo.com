import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { products } from '../data/mockData';
import { Star, Heart, ShoppingCart, Minus, Plus, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.variants?.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.variants?.colors?.[0]);
  const [selectedImage, setSelectedImage] = useState<string | undefined>(product?.image);

  if (!product) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-[#EE4D91] hover:underline"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const allImages = [product.image, ...(product.images || [])];

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    // Optional: show a toast or slide out cart
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Images Column */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 relative">
            <img 
              src={selectedImage || product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            {product.isNew && (
              <span className="absolute top-6 left-6 bg-[#8BE9A8] text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                NEW
              </span>
            )}
            {product.discount && (
              <span className="absolute top-6 left-6 bg-[#EE4D91] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                -{product.discount}%
              </span>
            )}
          </div>
          
          {allImages.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {allImages.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    selectedImage === img ? 'border-[#C8A2FF]' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details Column */}
        <div className="flex flex-col">
          <div className="mb-6">
            <div className="text-sm font-bold text-slate-400 mb-2">{product.brand}</div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-[#FFD93D] text-[#FFD93D]" />
                <span className="text-base font-bold text-slate-700">{product.rating}</span>
                <span className="text-sm text-slate-400">({product.reviews} reviews)</span>
              </div>
              <div className="text-slate-300">|</div>
              <span className="text-sm font-bold text-[#32B44A]">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <div className="flex items-end gap-4 mb-8">
              <span className="text-4xl font-extrabold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <span className="text-xl text-slate-400 line-through mb-1">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              )}
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed mb-8">
            {product.description || "Designed with love and care, this product offers the perfect blend of comfort, safety, and style for your little one. Made from premium materials that are gentle on baby's skin and durable enough for everyday adventures."}
          </p>

          {/* Variants */}
          {product.variants?.sizes && (
            <div className="mb-6">
              <h3 className="font-bold text-slate-900 mb-3">Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.variants.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                      selectedSize === size 
                        ? 'bg-[#C8A2FF] text-white shadow-md' 
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.variants?.colors && (
            <div className="mb-8">
              <h3 className="font-bold text-slate-900 mb-3">Color</h3>
              <div className="flex flex-wrap gap-3">
                {product.variants.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                      selectedColor === color 
                        ? 'bg-slate-800 text-white shadow-md' 
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-6 mb-10">
            <div className="flex items-center bg-slate-100 rounded-2xl p-2">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-white rounded-xl transition-colors"
                disabled={quantity <= 1}
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-12 text-center font-bold text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-white rounded-xl transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            
            <button 
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-[#EE4D91] hover:bg-[#d63d7d] disabled:bg-slate-300 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#EE4D91]/30"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            
            <button 
              onClick={() => toggleWishlist(product)}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors border ${
                isWishlisted 
                  ? 'bg-[#EE4D91]/10 border-[#EE4D91] text-[#EE4D91]' 
                  : 'bg-white border-slate-200 text-slate-400 hover:border-[#EE4D91] hover:text-[#EE4D91]'
              }`}
            >
              <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-200">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 bg-[#6EC6FF]/20 text-[#6EC6FF] rounded-full flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-600">Free Delivery<br/>over ₹999</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 bg-[#8BE9A8]/30 text-[#32B44A] rounded-full flex items-center justify-center">
                <RotateCcw className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-600">30 Days<br/>Return</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 bg-[#FFD93D]/30 text-[#f5a623] rounded-full flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-600">100% Secure<br/>Checkout</span>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
