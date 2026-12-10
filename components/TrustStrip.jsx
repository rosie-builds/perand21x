import { IconHeadset, IconReturn, IconShield, IconTruck } from './Icons';

const ITEMS = [
  { icon: IconTruck, title: 'Fast Delivery', sub: 'Across Egypt' },
  { icon: IconShield, title: 'Secure Payment', sub: '100% Secure' },
  { icon: IconReturn, title: 'Easy Return', sub: 'Within 14 Days', extra: 'hide-sm' },
  { icon: IconHeadset, title: '24/7 Support', sub: "We're Here to Help" },
];

export default function TrustStrip({ compact = false }) {
  const items = compact ? ITEMS.filter((i) => i.title !== 'Easy Return') : ITEMS;
  return (
    <section className={`trust${compact ? ' trust-compact' : ''}`} aria-label="Store guarantees">
      {items.map(({ icon: Icon, title, sub, extra }) => (
        <div className={`trust-item ${extra || ''}`} key={title}>
          <Icon size={compact ? 18 : 24} />
          <div>
            <b>{title}</b>
            <span>{sub}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
