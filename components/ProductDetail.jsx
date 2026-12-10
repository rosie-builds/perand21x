'use client';
import { useState } from 'react';
import { asset } from '@/lib/asset';
import { formatEGP } from '@/lib/products';
import { useStore } from './Store';
import { IconCart, IconHeart, IconMinus, IconPlus, IconReturn, IconShield, IconStar, IconTruck } from './Icons';

export default function ProductDetail({ product }) {
  const { addToCart, toggleWish, isWished } = useStore();
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const wished = isWished(product.slug);
  const save = product.oldPrice - product.price;

  return (
    <div className="pdp">
      <div className="pdp-media">
        <img src={asset(product.image)} alt={product.name} />
      </div>

      <div className="pdp-info">
        <span className="pdp-cat">{product.category}</span>
        <h1>{product.name}</h1>
        <div className="pdp-rating">
          <IconStar size={14} />
          <b>{product.rating}</b>
          <span>({product.reviews} reviews)</span>
        </div>

        <div className="pdp-price">
          <b>{formatEGP(product.price)}</b>
          <s>{formatEGP(product.oldPrice)}</s>
          {save > 0 && <span className="pdp-save">Save {formatEGP(save)}</span>}
        </div>

        <p className="pdp-desc">{product.description}</p>

        <div className="pdp-label">Size</div>
        <div className="sizes">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              className={`size-btn${s === size ? ' on' : ''}`}
              onClick={() => setSize(s)}
              aria-pressed={s === size}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="pdp-label">Quantity</div>
        <div className="pdp-actions">
          <div className="qty">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <IconMinus size={14} />
            </button>
            <span>{qty}</span>
            <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity">
              <IconPlus size={14} />
            </button>
          </div>
          <button type="button" className="btn-primary" onClick={() => addToCart(product, size, qty)}>
            <IconCart size={16} /> Add to Cart
          </button>
          <button type="button" className="btn-ghost" onClick={() => toggleWish(product.slug)} aria-pressed={wished}>
            <IconHeart size={16} filled={wished} /> {wished ? 'In Wishlist' : 'Wishlist'}
          </button>
        </div>

        <div className="pdp-perks">
          <div className="pdp-perk">
            <IconTruck size={18} /> Fast delivery across Egypt, free over 1000 EGP
          </div>
          <div className="pdp-perk">
            <IconShield size={18} /> Secure payment on delivery or card
          </div>
          <div className="pdp-perk">
            <IconReturn size={18} /> Easy return within 14 days
          </div>
        </div>

        <div className="pdp-label">Details</div>
        <ul className="detail-list">
          {product.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
