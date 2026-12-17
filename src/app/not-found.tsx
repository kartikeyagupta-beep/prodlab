import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-[clamp(2.6rem,7vw,5rem)]">this page didn&rsquo;t ship</h1>
      <p className="mt-5 max-w-md text-graphite-mute">The link may be old or mistyped.</p>
      <div className="mt-8 flex gap-3"><Link href="/" className="btn-primary">Home</Link><Link href="/cases" className="btn-ghost">Cases</Link></div>
    </section>
  );
}
