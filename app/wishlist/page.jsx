'use client';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import TrustStrip from '@/components/TrustStrip';
import { useStore } from '@/components/Store';
import { getProduct } from '@/lib/products';
import { IconHeart } from '@/components/Icons';

export default function WishlistPage() {
  const { wishlist, addToCart } = useStore();
  const items = wishlist.map(getProduct).filter(Boolean);

  return (
    <div className="wrap page">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Wishlist</span>
      </div>
      <h1 className="page-title">Wishlist</h1>
      <p className="page-sub">
        {items.length} saved piece{items.length === 1 ? '' : 's'}
      </p>

      {items.length === 0 ? (
        <div className="empty" style={{ marginTop: 26 }}>
          <h3>Nothing saved yet</h3>
          <p>Tap the heart on any product to keep it here.</p>
          <Link href="/shop" className="btn-primary">
            <IconHeart size={16} /> Find something you like
          </Link>
        </div>
      ) : (
        <>
          <div style={{ marginTop: 22, marginBottom: 6 }}>
            <button type="button" className="btn-ghost" onClick={() => items.forEach((p) => addToCart(p))}>
              Add all to cart
            </button>
          </div>
          <div className="grid-products" style={{ marginTop: 18 }}>
            {items.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </>
      )}

      <TrustStrip />
    </div>
  );
}
