import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>© 2026 PERAND21X MAN. All rights reserved.</span>
        <nav>
          <Link href="/about">Privacy Policy</Link>
          <Link href="/about">Terms &amp; Conditions</Link>
          <Link href="/contact">FAQ</Link>
        </nav>
      </div>
    </footer>
  );
}
