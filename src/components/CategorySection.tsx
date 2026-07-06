import React from 'react';
import { Category } from '../types';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  categories: Category[];
}

export default function CategorySection({ categories }: Props) {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900 mb-10">
          Shop by Category
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => {
            // @ts-ignore - dynamic icon access
            const Icon = Icons[category.iconName] || Icons.HelpCircle;
            
            return (
              <Link 
                key={category.id} 
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="flex flex-col items-center group"
              >
                <div className={`w-24 h-24 md:w-32 md:h-32 rounded-[2rem] ${category.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-lg relative overflow-hidden`}>
                  {/* Background Pattern/Icon overlay could go here */}
                  <Icon className="w-10 h-10 md:w-12 md:h-12 text-slate-800 opacity-90 relative z-10" />
                </div>
                <span className="font-bold text-slate-700 text-sm md:text-base group-hover:text-[#EE4D91] transition-colors">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
