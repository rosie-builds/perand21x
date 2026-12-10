import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap page" style={{ minHeight: '50vh' }}>
      <h1 className="page-title">Page not found</h1>
      <p className="page-sub">That link does not exist in this store.</p>
      <div style={{ marginTop: 22 }}>
        <Link href="/" className="btn-primary">
          Back home
        </Link>
      </div>
    </div>
  );
}
