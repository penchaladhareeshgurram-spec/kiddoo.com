import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="relative bg-[#6EC6FF]/10 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-[#FFD93D] opacity-50">
        <Sparkles className="w-12 h-12" />
      </div>
      <div className="absolute bottom-20 right-20 text-[#EE4D91] opacity-50">
        <Sparkles className="w-16 h-16" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col md:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1.5 px-4 rounded-full bg-[#FFB6C1]/30 text-[#EE4D91] font-bold text-sm mb-6">
                New Summer Collection
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                Everything Your <br className="hidden md:block" />
                <span className="text-[#32B44A]">Little One</span> Loves
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-lg mx-auto md:mx-0">
                Discover the best toys, clothes, and essentials for babies and kids from 0-10 years. Safe, fun, and adorable!
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                <Link to="/shop" className="w-full sm:w-auto px-8 py-4 bg-[#EE4D91] text-white rounded-full font-bold text-lg hover:bg-[#d44180] transition-colors shadow-lg shadow-[#EE4D91]/30 flex items-center justify-center gap-2">
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/shop?category=Toys" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-800 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-md flex items-center justify-center">
                  Explore Toys
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <div className="flex-1 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800" 
                alt="Happy child playing" 
                className="w-full h-auto object-cover"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-[#FFD93D] text-slate-900 font-bold py-3 px-6 rounded-full shadow-lg transform -rotate-12 border-4 border-white">
                Loved by Parents!
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
