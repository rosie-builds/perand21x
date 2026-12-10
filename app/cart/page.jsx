'use client';
import { useState } from 'react';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { formatEGP } from '@/lib/products';
import { useStore } from '@/components/Store';
import TrustStrip from '@/components/TrustStrip';
import { IconCart, IconCheck, IconMinus, IconPlus } from '@/components/Icons';

const DELIVERY_FREE_OVER = 1000;
const DELIVERY_FEE = 60;

export default function CartPage() {
  const { detailed, cartCount, subtotal, setQty, removeFromCart, clearCart } = useStore();
  const [step, setStep] = useState('cart');
  const [order, setOrder] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', address: '' });

  const delivery = subtotal >= DELIVERY_FREE_OVER || subtotal === 0 ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  const placeOrder = (e) => {
    e.preventDefault();
    const id = 'P21X-' + String(Math.floor(100000 + Math.random() * 899999));
    setOrder({ id, total, items: cartCount, name: form.name });
    clearCart();
    setStep('done');
  };

  if (step === 'done' && order) {
    return (
      <div className="wrap page">
        <h1 className="page-title">Order placed</h1>
        <div className="order-ok" style={{ marginTop: 20 }}>
          <IconCheck size={20} />
          <div>
            <b>Order {order.id} received{order.name ? ', ' + order.name : ''}</b>
            <span>
              {order.items} item{order.items === 1 ? '' : 's'} · {formatEGP(order.total)} · demo checkout, no payment was taken.
            </span>
          </div>
        </div>
        <p className="page-sub" style={{ maxWidth: 560 }}>
          This storefront is a design build: the order flow is real, but no payment provider is connected yet, so nothing was
          charged and nothing ships.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
          <Link href="/shop" className="btn-primary">
            Continue shopping
          </Link>
          <Link href="/" className="btn-ghost">
            Back home
          </Link>
        </div>
        <TrustStrip />
      </div>
    );
  }

  return (
    <div className="wrap page">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Cart</span>
      </div>
      <h1 className="page-title">Your Cart</h1>
      <p className="page-sub">{cartCount} item{cartCount === 1 ? '' : 's'} in your bag</p>

      {detailed.length === 0 ? (
        <div className="empty" style={{ marginTop: 26 }}>
          <h3>Your cart is empty</h3>
          <p>Add a jacket, a hoodie or a pair of joggers to get started.</p>
          <Link href="/shop" className="btn-primary">
            <IconCart size={16} /> Shop the collection
          </Link>
        </div>
      ) : step === 'cart' ? (
        <div className="cart-grid" style={{ marginTop: 24 }}>
          <div className="cart-list">
            {detailed.map(({ product, size, qty }) => (
              <div className="cart-row" key={product.slug + '-' + size}>
                <Link href={'/product/' + product.slug} className="cart-thumb">
                  <img src={asset(product.image)} alt={product.name} />
                </Link>
                <div>
                  <Link href={'/product/' + product.slug} className="cart-name">
                    {product.name}
                  </Link>
                  <div className="cart-meta">
                    Size {size} · {product.colors.join(', ')}
                  </div>
                  <div className="cart-line-price">{formatEGP(product.price * qty)}</div>
                </div>
                <div className="cart-actions">
                  <div className="qty">
                    <button type="button" onClick={() => setQty(product.slug, size, qty - 1)} aria-label="Decrease quantity">
                      <IconMinus size={13} />
                    </button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setQty(product.slug, size, qty + 1)} aria-label="Increase quantity">
                      <IconPlus size={13} />
                    </button>
                  </div>
                  <button type="button" className="cart-remove" onClick={() => removeFromCart(product.slug, size)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h3>Order summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatEGP(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>{delivery === 0 ? 'Free' : formatEGP(delivery)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <b>{formatEGP(total)}</b>
            </div>
            <button type="button" className="btn-primary" onClick={() => setStep('checkout')}>
              Proceed to Checkout
            </button>
            <p className="summary-note">
              {subtotal >= DELIVERY_FREE_OVER
                ? 'Free delivery applied on orders over 1000 EGP.'
                : 'Add ' + formatEGP(DELIVERY_FREE_OVER - subtotal) + ' more for free delivery.'}{' '}
              Demo checkout: no payment is taken.
            </p>
          </aside>
        </div>
      ) : (
        <div className="cart-grid" style={{ marginTop: 24 }}>
          <form className="summary" onSubmit={placeOrder}>
            <h3>Delivery details</h3>
            <div className="pdp-label" style={{ marginTop: 0 }}>Full name</div>
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              required
            />
            <div className="pdp-label">Phone</div>
            <input
              className="input"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="01xxxxxxxxx"
              required
            />
            <div className="pdp-label">Address</div>
            <input
              className="input"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Street, city, governorate"
              required
            />
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 20 }}>
              Place order · {formatEGP(total)}
            </button>
            <p className="summary-note">Demo checkout: no payment is taken and nothing ships.</p>
            <button type="button" className="cart-remove" style={{ marginTop: 10 }} onClick={() => setStep('cart')}>
              Back to cart
            </button>
          </form>

          <aside className="summary">
            <h3>{cartCount} item{cartCount === 1 ? '' : 's'}</h3>
            {detailed.map(({ product, size, qty }) => (
              <div className="summary-row" key={product.slug + '-' + size}>
                <span>
                  {product.name} <small style={{ color: '#7d776d' }}>({size}) x{qty}</small>
                </span>
                <span>{formatEGP(product.price * qty)}</span>
              </div>
            ))}
            <div className="summary-row">
              <span>Delivery</span>
              <span>{delivery === 0 ? 'Free' : formatEGP(delivery)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <b>{formatEGP(total)}</b>
            </div>
          </aside>
        </div>
      )}

      <TrustStrip />
    </div>
  );
}
