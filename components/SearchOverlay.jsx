'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { products, formatEGP } from '@/lib/products';
import { asset } from '@/lib/asset';
import { IconClose, IconSearch } from './Icons';

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQ('');
      const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!open) return null;

  const term = q.trim().toLowerCase();
  const results = term
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.includes(term) ||
          p.short.toLowerCase().includes(term)
      )
    : products.slice(0, 4);

  return (
    <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="search-modal-bar">
        <div className="search-field">
          <IconSearch size={18} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search jackets, hoodies, pants..."
            aria-label="Search products"
          />
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close search">
          <IconClose size={20} />
        </button>
      </div>
      <div className="search-results">
        <p className="search-hint">{term ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Popular right now'}</p>
        {results.map((p) => (
          <Link key={p.slug} href={`/product/${p.slug}`} className="search-row" onClick={onClose}>
            <img src={asset(p.image)} alt={p.name} />
            <span className="search-row-name">{p.name}</span>
            <span className="search-row-price">{formatEGP(p.price)}</span>
          </Link>
        ))}
        {term && results.length === 0 && <p className="search-empty">Nothing matched that. Try "jacket" or "hoodie".</p>}
      </div>
    </div>
  );
}
