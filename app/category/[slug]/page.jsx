import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import TrustStrip from '@/components/TrustStrip';
import { categories, byCategory } from '@/lib/products';

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  return { title: cat ? `${cat.name} — PERAND21X MAN` : 'PERAND21X MAN' };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const items = byCategory(slug);

  return (
    <div className="wrap page">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/categories">Categories</Link>
        <span>/</span>
        <span>{cat.name}</span>
      </div>
      <h1 className="page-title">{cat.name}</h1>
      <p className="page-sub">{cat.blurb}</p>

      <div className="chips">
        <Link href="/shop" className="chip">
          All
        </Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} className={`chip${c.slug === slug ? ' on' : ''}`}>
            {c.name}
          </Link>
        ))}
      </div>

      <div className="grid-products">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      <TrustStrip />
    </div>
  );
}
