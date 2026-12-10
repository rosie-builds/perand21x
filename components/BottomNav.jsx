'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconCart, IconGrid, IconHeart, IconHome } from './Icons';

const ITEMS = [
  { href: '/', label: 'Home', icon: IconHome },
  { href: '/categories', label: 'Categories', icon: IconGrid },
  { href: '/wishlist', label: 'Wishlist', icon: IconHeart },
  { href: '/cart', label: 'Cart', icon: IconCart },
];

export default function BottomNav() {
  const pathname = usePathname() || '/';
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const clean = base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
  const isActive = (href) => (href === '/' ? clean === '/' : clean.startsWith(href));

  return (
    <nav className="bottomnav" aria-label="Mobile navigation">
      {ITEMS.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className={isActive(href) ? 'active' : ''}>
          <Icon />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
