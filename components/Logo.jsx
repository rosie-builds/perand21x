import Link from 'next/link';

export default function Logo({ size = 'md' }) {
  return (
    <Link href="/" className={`logo logo-${size}`} aria-label="PERAND21X MAN home">
      <span className="l1">PERAND21X</span>
      <span className="l2">
        <i />
        <b>MAN</b>
        <i />
      </span>
    </Link>
  );
}
