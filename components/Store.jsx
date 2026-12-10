'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '@/lib/products';
import { IconCheck } from './Icons';

const StoreCtx = createContext(null);
const CART_KEY = 'p21x.cart.v1';
const WISH_KEY = 'p21x.wish.v1';

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      const w = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
      if (Array.isArray(c)) setCart(c.filter((i) => i && getProduct(i.slug)));
      if (Array.isArray(w)) setWishlist(w.filter((s) => getProduct(s)));
    } catch (e) {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = (msg) => setToast({ msg, id: Date.now() });

  const addToCart = (product, size, qty = 1) => {
    const chosen = size || product.sizes[0];
    setCart((prev) => {
      const i = prev.findIndex((x) => x.slug === product.slug && x.size === chosen);
      if (i > -1) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { slug: product.slug, size: chosen, qty }];
    });
    notify(`${product.name} added to cart`);
  };

  const removeFromCart = (slug, size) =>
    setCart((prev) => prev.filter((x) => !(x.slug === slug && x.size === size)));

  const setQty = (slug, size, qty) =>
    setCart((prev) =>
      prev
        .map((x) => (x.slug === slug && x.size === size ? { ...x, qty: Math.max(0, qty) } : x))
        .filter((x) => x.qty > 0)
    );

  const clearCart = () => setCart([]);

  const toggleWish = (slug) => {
    setWishlist((prev) => {
      if (prev.includes(slug)) {
        notify('Removed from wishlist');
        return prev.filter((s) => s !== slug);
      }
      notify('Saved to wishlist');
      return [...prev, slug];
    });
  };

  const isWished = (slug) => wishlist.includes(slug);

  const detailed = useMemo(
    () =>
      cart
        .map((i) => ({ ...i, product: getProduct(i.slug) }))
        .filter((i) => i.product),
    [cart]
  );

  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = detailed.reduce((n, i) => n + i.product.price * i.qty, 0);

  const value = {
    cart,
    detailed,
    cartCount,
    subtotal,
    wishlist,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    toggleWish,
    isWished,
    notify,
  };

  return (
    <StoreCtx.Provider value={value}>
      {children}
      {toast && (
        <div className="toast" role="status">
          <IconCheck size={16} />
          <span>{toast.msg}</span>
        </div>
      )}
    </StoreCtx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
