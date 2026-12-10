'use client';
import { useState } from 'react';
import Link from 'next/link';
import TrustStrip from '@/components/TrustStrip';
import { IconCheck } from '@/components/Icons';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="wrap page">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Contact</span>
      </div>
      <h1 className="page-title">Contact &amp; FAQ</h1>
      <p className="page-sub">Support answers 24/7, in Arabic or English.</p>

      <div className="cart-grid" style={{ marginTop: 26 }}>
        <div className="summary">
          <h3>Send us a message</h3>
          {sent && (
            <div className="order-ok" style={{ marginBottom: 16 }}>
              <IconCheck size={18} />
              <div>
                <b>Message saved</b>
                <span>This demo store does not send email yet, so nothing left the page.</span>
              </div>
            </div>
          )}
          <form onSubmit={submit}>
            <div className="pdp-label" style={{ marginTop: 0 }}>Name</div>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <div className="pdp-label">Email</div>
            <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <div className="pdp-label">Message</div>
            <textarea
              className="input"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <button type="submit" className="btn-primary" style={{ marginTop: 18 }}>
              Send message
            </button>
          </form>
        </div>

        <aside className="summary">
          <h3>FAQ</h3>
          <div className="summary-row">
            <span>Delivery time</span>
            <span>2 to 4 days</span>
          </div>
          <div className="summary-row">
            <span>Free delivery over</span>
            <span>1000 EGP</span>
          </div>
          <div className="summary-row">
            <span>Returns window</span>
            <span>14 days</span>
          </div>
          <div className="summary-row">
            <span>Support hours</span>
            <span>24/7</span>
          </div>
          <p className="summary-note">
            Sizes run true. Between two sizes, take the larger one for jackets and the smaller one for hoodies.
          </p>
        </aside>
      </div>

      <TrustStrip />
    </div>
  );
}
