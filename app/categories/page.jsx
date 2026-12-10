import Link from 'next/link';
import CategoryTiles from '@/components/CategoryTiles';
import TrustStrip from '@/components/TrustStrip';
import { categories, byCategory, formatEGP } from '@/lib/products';
import { IconArrow } from '@/components/Icons';

export const metadata = { title: 'Categories — PERAND21X MAN' };

export default function CategoriesPage() {
  return (
    <div className="wrap page">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Categories</span>
      </div>
      <h1 className="page-title">Shop by Category</h1>
      <p className="page-sub">Four ranges, built to layer together.</p>
      <CategoryTiles />

      <div className="sec-head">
        <h2 className="sec-title">Ranges</h2>
      </div>
      <div className="info-grid">
        {categories.map((c) => {
          const items = byCategory(c.slug);
          const from = Math.min(...items.map((p) => p.price));
          return (
            <Link key={c.slug} href={`/category/${c.slug}`} className="info-card">
              <h3>{c.name}</h3>
              <p>{c.blurb}</p>
              <p style={{ marginTop: 10, color: '#c8a96b', fontSize: 12.5 }}>
                {items.length} pieces &middot; from {formatEGP(from)}
              </p>
              <p style={{ marginTop: 12, color: '#e6d2a6', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                Explore <IconArrow size={12} />
              </p>
            </Link>
          );
        })}
      </div>
      <TrustStrip />
    </div>
  );
}
