import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { api } from './api';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import CartPanel from './components/CartPanel';
import Footer from './components/Footer';
import Login from './pages/Login';
import Signup from './pages/Signup';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(null);
  const [openCart, setOpenCart] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');
  const [user, setUser] = useState(null); // store logged-in user

  const fetchProducts = async () => {
    const res = await api.get('/products', { params: { q: query, sort } });
    setProducts(res.data);
  };
  const fetchCart = async () => {
    const res = await api.get('/cart');
    setCart(res.data);
  };

  useEffect(() => { fetchProducts(); }, [sort]);
  useEffect(() => { fetchProducts(); }, []);
  useEffect(() => { fetchCart(); }, []);

  const totalQty = useMemo(() => cart?.items?.reduce((s,i)=>s+i.qty,0) || 0, [cart]);
  const totalPrice = useMemo(() => cart?.items?.reduce((s,i)=>s+i.qty * i.product.price,0) || 0, [cart]);

  async function addToCart(productId, qty=1) {
    const res = await api.post('/cart/items', { productId, qty });
    setCart(res.data);
    setOpenCart(true);
  }
  async function updateQty(productId, qty) {
    const res = await api.patch(`/cart/items/${productId}`, { qty });
    setCart(res.data);
  }
  async function removeItem(productId) {
    const res = await api.delete(`/cart/items/${productId}`);
    setCart(res.data);
  }
  async function clearCart() {
    const res = await api.delete('/cart');
    setCart(res.data);
  }

  async function onSearch(e) {
    e.preventDefault();
    await fetchProducts();
  }

  // handle login success (from Login/Signup pages)
  function handleLogin(userData) {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  }

  function handleLogout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  // keep user logged in after refresh
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {user && (
          <Navbar
            totalQty={totalQty}
            onCartClick={()=>setOpenCart(true)}
            query={query}
            setQuery={setQuery}
            onSearch={onSearch}
            sort={sort}
            setSort={setSort}
            onLogout={handleLogout}
          />
        )}

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
          <Routes>
            {!user ? (
              <>
                <Route path="/login" element={<Login setUser={setUser} />} />
                <Route path="/signup" element={<Signup setUser={setUser} />} />
                <Route path="*" element={<Navigate to="/login" />} />
              </>
            ) : (
              <>
                <Route
                  path="/"
                  element={
                    <>
                      <div className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight">Discover premium picks</h1>
                        <p className="text-slate-600">Curated essentials with elegant design.</p>
                      </div>
                      <ProductGrid products={products} onAdd={addToCart} />
                    </>
                  }
                />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Routes>
        </main>

        {user && <Footer />}

        <CartPanel
          open={openCart}
          onClose={()=>setOpenCart(false)}
          cart={cart}
          totalPrice={totalPrice}
          updateQty={updateQty}
          removeItem={removeItem}
          clearCart={clearCart}
        />
      </div>
    </Router>
  )
}
