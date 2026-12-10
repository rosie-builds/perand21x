'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import SearchOverlay from './SearchOverlay';
import { useStore } from './Store';
import {
  IconCart,
  IconClose,
  IconHeadset,
  IconHeart,
  IconMenu,
  IconSearch,
  IconShield,
  IconTruck,
  IconUser,
} from './Icons';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/categories', label: 'Categories' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const clean = base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
  const isActive = (href) => (href === '/' ? clean === '/' : clean.startsWith(href));

  const { cartCount, wishlist } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="item">
            <IconTruck size={15} /> Free Delivery Over 1000 EGP
          </span>
          <span className="item">
            <IconShield size={15} /> Secure Payment
          </span>
          <span className="item">
            <IconHeadset size={15} /> 24/7 Support
          </span>
        </div>
      </div>

      <header className="hdr">
        <div className="wrap">
          <button className="icon-btn burger" onClick={() => setMenu(true)} aria-label="Open menu">
            <IconMenu />
          </button>

          <Logo />

          <nav className="nav">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={isActive(n.href) ? 'active' : ''}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="tools">
            <button className="search-pill" onClick={() => setSearch(true)} aria-label="Search">
              <IconSearch size={16} />
              <span>Search products...</span>
            </button>
            <button className="icon-btn only-sm" onClick={() => setSearch(true)} aria-label="Search">
              <IconSearch />
            </button>
            <Link href="/wishlist" className="icon-btn" aria-label="Wishlist">
              <IconHeart />
              {wishlist.length > 0 && <span className="badge-dot">{wishlist.length}</span>}
            </Link>
            <Link href="/cart" className="icon-btn" aria-label="Cart">
              <IconCart />
              {cartCount > 0 && <span className="badge-dot">{cartCount}</span>}
            </Link>
            <Link href="/contact" className="icon-btn hide-sm" aria-label="Account">
              <IconUser />
            </Link>
          </div>
        </div>
      </header>

      {menu && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer-top">
            <Logo size="sm" />
            <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu">
              <IconClose />
            </button>
          </div>
          <nav className="drawer-nav">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className={isActive(n.href) ? 'active' : ''}>
                {n.label}
              </Link>
            ))}
            <Link href="/wishlist" onClick={() => setMenu(false)}>
              Wishlist ({wishlist.length})
            </Link>
            <Link href="/cart" onClick={() => setMenu(false)}>
              Cart ({cartCount})
            </Link>
          </nav>
        </div>
      )}

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}
