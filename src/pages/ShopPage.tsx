import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/mockData';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryQuery = searchParams.get('category');
  const ageQuery = searchParams.get('age');
  const saleQuery = searchParams.get('sale');

  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    let result = products;

    if (categoryQuery) {
      result = result.filter(p => p.category.toLowerCase() === categoryQuery.toLowerCase());
    }
    
    if (ageQuery) {
      // Very basic age matching for demo
      if (ageQuery === '0-2') {
        result = result.filter(p => p.age.includes('0-') || p.age.includes('1-') || p.age.includes('Mos'));
      } else if (ageQuery === '2-5') {
        result = result.filter(p => p.age.includes('2-') || p.age.includes('3-') || p.age.includes('4-'));
      } else if (ageQuery === '5-10') {
        result = result.filter(p => p.age.includes('5-') || p.age.includes('6-') || p.age.includes('7-') || p.age.includes('8-') || p.age.includes('9-') || p.age.includes('10-'));
      }
    }

    if (saleQuery === 'true') {
      result = result.filter(p => p.discount);
    }

    setFilteredProducts(result);
  }, [categoryQuery, ageQuery, saleQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 capitalize">
            {categoryQuery ? `${categoryQuery}` : ageQuery ? `Age ${ageQuery}` : saleQuery ? 'Sale' : 'All Products'}
          </h1>
          <p className="text-slate-500 mt-2">Showing {filteredProducts.length} products</p>
        </div>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-slate-500 font-medium">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
