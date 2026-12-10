import Link from 'next/link';
import { asset } from '@/lib/asset';
import { IconArrow } from './Icons';

export default function Hero() {
  return (
    <section className="hero">
      <img className="hero-img" src={asset('/images/hero.jpg')} alt="PERAND21X MAN campaign" />
      <div className="hero-veil" />
      <div className="hero-inner">
        <h1 className="hero-brand">
          <span className="hero-word">PERAND21X</span>
          <span className="hero-man">
            <i />
            <b>MAN</b>
            <i />
          </span>
        </h1>
        <p className="hero-tag">
          CASUAL FASHION <span>•</span> PREMIUM STYLE
        </p>
        <p className="hero-script">Be Different</p>
        <Link href="/shop" className="btn-gold">
          Shop Now <IconArrow size={15} />
        </Link>
      </div>
      <div className="hero-dots" aria-hidden="true">
        <span className="on" />
        <span />
        <span />
      </div>
    </section>
  );
}
