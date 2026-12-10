'use client';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { formatEGP } from '@/lib/products';
import { useStore } from './Store';
import { IconCart, IconHeart, IconStar } from './Icons';

const BADGE = { new: 'New', start: 'Start', sale: 'Sale' };

export default function ProductCard({ product }) {
  const { addToCart, toggleWish, isWished } = useStore();
  const wished = isWished(product.slug);

  return (
    <article className="pcard">
      <div className="pcard-img">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <img src={asset(product.image)} alt={product.name} loading="lazy" />
        </Link>
        {product.badge && <span className={`pbadge ${product.badge}`}>{BADGE[product.badge]}</span>}
        <button
          type="button"
          className={`heart${wished ? ' on' : ''}`}
          onClick={() => toggleWish(product.slug)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wished}
        >
          <IconHeart size={16} filled={wished} />
        </button>
      </div>
      <div className="pcard-body">
        <Link href={`/product/${product.slug}`}>
          <h3 className="pname">{product.name}</h3>
        </Link>
        <div className="rating">
          <IconStar />
          <b>{product.rating}</b>
          <span>({product.reviews})</span>
        </div>
        <div className="price">
          {formatEGP(product.price)}
          <s>{formatEGP(product.oldPrice)}</s>
        </div>
        <button type="button" className="addbtn" onClick={() => addToCart(product)}>
          <IconCart size={15} />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  );
}
