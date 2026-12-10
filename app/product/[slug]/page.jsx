import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';
import ProductCard from '@/components/ProductCard';
import TrustStrip from '@/components/TrustStrip';
import { products, getProduct, byCategory, categories } from '@/lib/products';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return {
    title: p ? `${p.name} — PERAND21X MAN` : 'PERAND21X MAN',
    description: p ? p.short : undefined,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const cat = categories.find((c) => c.slug === product.category);
  const related = byCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="wrap page">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href={`/category/${product.category}`}>{cat ? cat.name : 'Shop'}</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <ProductDetail product={product} />

      {related.length > 0 && (
        <>
          <div className="sec-head">
            <h2 className="sec-title">You may also like</h2>
            <Link className="sec-link" href={`/category/${product.category}`}>
              View all {cat ? cat.name : 'products'}
            </Link>
          </div>
          <div className="grid-products">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </>
      )}

      <TrustStrip />
    </div>
  );
}
