import React, { useEffect } from 'react';

export default function CartPanel({ open, onClose, cart, totalPrice, updateQty, removeItem, clearCart }) {
  useEffect(()=>{
    const handler = (e)=> { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return ()=> window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className={"fixed inset-0 z-50 " + (open ? "" : "pointer-events-none")}>
      {/* Backdrop */}
      <div onClick={onClose} className={"absolute inset-0 bg-black/40 transition-opacity " + (open ? "opacity-100" : "opacity-0")} />
      {/* Panel */}
      <div className={"absolute right-0 top-0 h-full w-full sm:w-[460px] bg-white shadow-2xl transition-transform duration-300 " + (open ? "translate-x-0" : "translate-x-full")}>
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-xl font-semibold">Your Cart</h2>
          <button onClick={onClose} className="rounded-lg border px-3 py-1">Close</button>
        </div>
        <div className="p-4 overflow-y-auto h-[calc(100%-160px)] space-y-4">
          {cart?.items?.length ? cart.items.map(({product, qty}) => (
            <div key={product._id} className="flex gap-3 border rounded-xl p-3">
              <img src={product.image} alt={product.title} className="w-20 h-20 object-cover rounded-lg"/>
              <div className="flex-1">
                <div className="font-medium line-clamp-1">{product.title}</div>
                <div className="text-sm text-slate-600">₹{product.price.toLocaleString()}</div>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={()=>updateQty(product._id, Math.max(1, qty-1))} className="rounded-lg border px-2">-</button>
                  <span className="px-2">{qty}</span>
                  <button onClick={()=>updateQty(product._id, qty+1)} className="rounded-lg border px-2">+</button>
                  <button onClick={()=>removeItem(product._id)} className="ml-auto text-red-600 hover:underline text-sm">Remove</button>
                </div>
              </div>
            </div>
          )) : <div className="text-slate-600">Your cart is empty.</div>}
        </div>
        <div className="p-4 border-t">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-600">Subtotal</span>
            <span className="font-semibold">₹{(totalPrice || 0).toLocaleString()}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={clearCart} className="flex-1 rounded-xl border px-4 py-2">Clear</button>
            <button className="flex-1 rounded-xl bg-black text-white px-4 py-2">Checkout</button>
          </div>
          <p className="text-xs text-slate-500 mt-2">Checkout is a demo. Add auth/payment to make it production-ready.</p>
        </div>
      </div>
    </div>
  )
}
