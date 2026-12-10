'use client';
import { useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import TrustStrip from '@/components/TrustStrip';
import { products, categories } from '@/lib/products';
import { IconArrow } from '@/components/Icons';

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'rating', label: 'Top rated' },
];

export default function ShopPage() {
  const [sort, setSort] = useState('featured');

  const list = [...products];
  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  return (
    <div className="wrap page">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Shop</span>
      </div>
      <h1 className="page-title">All Products</h1>
      <p className="page-sub">Ten pieces, one wardrobe. Prices in EGP.</p>

      <div className="chips">
        <Link href="/shop" className="chip on">
          All
        </Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} className="chip">
            {c.name}
          </Link>
        ))}
      </div>

      <div className="toolbar">
        <span>{list.length} products</span>
        <label>
          Sort{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid-products">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      <TrustStrip />

      <div className="sec-head">
        <h2 className="sec-title">Browse by category</h2>
      </div>
      <div className="chips" style={{ marginTop: 0 }}>
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} className="chip">
            {c.name} <IconArrow size={12} />
          </Link>
        ))}
      </div>
    </div>
  );
}
