import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 card-hover">
      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover"/>
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-semibold line-clamp-1">{product.title}</h3>
        <p className="text-sm text-slate-600 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <div>
            <div className="font-bold text-lg">₹{product.price.toLocaleString()}</div>
            <div className="text-xs text-slate-500">{product.category}</div>
          </div>
          <button onClick={()=>onAdd(product._id, 1)} className="rounded-xl bg-black text-white px-4 py-2 hover:opacity-90">
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
