import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAdd }) {
  if (!products?.length) {
    return <div className="text-slate-600">No products found.</div>
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(p => (
        <ProductCard key={p._id} product={p} onAdd={onAdd}/>
      ))}
    </div>
  )
}
