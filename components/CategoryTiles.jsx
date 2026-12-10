import Link from 'next/link';
import { asset } from '@/lib/asset';
import { categories } from '@/lib/products';
import { IconArrow, IconHoodie, IconJacket, IconPants, IconShirt } from './Icons';

const ICONS = { jackets: IconJacket, hoodies: IconHoodie, shirts: IconShirt, pants: IconPants };

export default function CategoryTiles() {
  return (
    <section className="cats" aria-label="Shop by category">
      {categories.map((c) => {
        const Icon = ICONS[c.slug];
        return (
          <Link key={c.slug} href={`/category/${c.slug}`} className="cat">
            <img src={asset(c.image)} alt={c.name} loading="lazy" />
            <div className="cat-body">
              <Icon className="cat-icon" />
              <h3>{c.name}</h3>
              <span>
                Explore <IconArrow size={12} />
              </span>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
