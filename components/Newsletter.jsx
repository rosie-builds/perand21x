'use client';
import { useState } from 'react';
import Logo from './Logo';
import {
  IconArrow,
  IconFacebook,
  IconInstagram,
  IconTelegram,
  IconTikTok,
  IconYoutube,
} from './Icons';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail('');
  };

  return (
    <section className="news">
      <div className="wrap">
        <div className="news-brand">
          <Logo size="sm" />
          <p>More than just clothes ... It&apos;s a lifestyle.</p>
          <div className="socials">
            <a href="#" aria-label="Instagram"><IconInstagram /></a>
            <a href="#" aria-label="TikTok"><IconTikTok /></a>
            <a href="#" aria-label="Facebook"><IconFacebook /></a>
            <a href="#" aria-label="YouTube"><IconYoutube /></a>
            <a href="#" aria-label="Telegram"><IconTelegram /></a>
          </div>
        </div>
        <div className="news-form-wrap">
          <h3>Subscribe to Our Newsletter</h3>
          <p>Get the latest trends, offers and more!</p>
          <form className="news-form" onSubmit={submit}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              required
            />
            <button type="submit">
              {done ? 'Subscribed' : 'Subscribe'}
              <IconArrow size={15} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
