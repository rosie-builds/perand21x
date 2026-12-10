import Link from 'next/link';
import Hero from '@/components/Hero';
import CategoryTiles from '@/components/CategoryTiles';
import ProductCard from '@/components/ProductCard';
import TrustStrip from '@/components/TrustStrip';
import Newsletter from '@/components/Newsletter';
import { bestSellers } from '@/lib/products';
import { IconArrow } from '@/components/Icons';

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <CategoryTiles />
        <div className="sec-head">
          <h2 className="sec-title">Best Sellers</h2>
          <Link className="sec-link" href="/shop">
            View All Products <IconArrow size={14} />
          </Link>
        </div>
        <div className="grid-products">
          {bestSellers.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <TrustStrip />
      </div>
      <Newsletter />
    </>
  );
}
