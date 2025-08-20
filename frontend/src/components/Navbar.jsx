import React from 'react';

export default function Navbar({ totalQty, onCartClick, query, setQuery, onSearch, sort, setSort }) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-black flex items-center justify-center text-white font-bold">SE</div>
          <span className="font-semibold tracking-tight text-lg">ShopEasy</span>
        </div>
        <form onSubmit={onSearch} className="hidden md:flex items-center gap-3">
          <div className="relative">
            <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search products..." className="w-72 rounded-xl border border-slate-300 px-4 py-2 outline-none focus:ring-2 focus:ring-slate-400"/>
          </div>
          <select value={sort} onChange={(e)=>setSort(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2">
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <button className="rounded-xl px-4 py-2 bg-black text-white hover:opacity-90">Search</button>
        </form>
        <div className="flex items-center gap-4">
          <button onClick={onCartClick} className="relative rounded-xl border border-slate-300 px-3 py-2 hover:bg-slate-100">
            <span className="material-icons align-middle">shopping_bag</span>
            <span className="ml-1">Cart</span>
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">{totalQty}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
