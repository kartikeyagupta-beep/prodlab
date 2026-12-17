export function PageHead({ eyebrow, title, body, children }: { eyebrow: string; title: string; body?: string; children?: React.ReactNode }) {
  return (
    <section className="wrap pb-10 pt-14 sm:pt-20">
      <p className="eyebrow reveal">{eyebrow}</p>
      <h1 className="display reveal reveal-d1 mt-4 max-w-[16ch] text-[clamp(2.6rem,7vw,5.4rem)]">{title}</h1>
      {body && <p className="reveal reveal-d2 mt-6 max-w-2xl text-[17px] leading-relaxed text-graphite-soft">{body}</p>}
      {children}
    </section>
  );
}
