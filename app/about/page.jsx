import Link from 'next/link';
import TrustStrip from '@/components/TrustStrip';
import Newsletter from '@/components/Newsletter';
import { IconHeadset, IconReturn, IconShield, IconTruck } from '@/components/Icons';

export const metadata = { title: 'About — PERAND21X MAN' };

const PILLARS = [
  { icon: IconTruck, title: 'Fast delivery', text: 'Orders leave the warehouse the same day and reach most governorates in 2 to 4 days. Free over 1000 EGP.' },
  { icon: IconShield, title: 'Secure payment', text: 'Cash on delivery or card, with an encrypted checkout. No card details are ever stored on the site.' },
  { icon: IconReturn, title: 'Easy returns', text: 'Fourteen days to change your mind. Unworn, tags on, and we arrange the pickup.' },
  { icon: IconHeadset, title: 'Real support', text: 'A person answers on WhatsApp, 24/7, in Arabic or English.' },
];

export default function AboutPage() {
  return (
    <>
      <div className="wrap page">
        <div className="crumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>About</span>
        </div>
        <h1 className="page-title">More than just clothes. It&apos;s a lifestyle.</h1>
        <div className="prose" style={{ marginTop: 20 }}>
          <p>
            PERAND21X MAN started with a simple idea: menswear that looks expensive without asking you to spend like it does.
            Four ranges, jackets, hoodies, shirts and pants, each cut once and cut properly.
          </p>
          <p>
            We keep the collection small on purpose. Every piece has to work with the other three ranges, so a jacket bought
            this winter still sits right over a hoodie bought last year.
          </p>
          <p>
            The store is built to be quick on a phone, honest about stock, and easy to return from. Be different, quietly.
          </p>
        </div>

        <div className="sec-head">
          <h2 className="sec-title">What you get</h2>
        </div>
        <div className="info-grid">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div className="info-card" key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <TrustStrip />
      </div>
      <Newsletter />
    </>
  );
}
