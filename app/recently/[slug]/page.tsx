import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { recently, getItemBySlug } from '../items';

export function generateStaticParams() {
  return recently
    .filter((item) => item.slug)
    .map((item) => ({ slug: item.slug! }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const item = getItemBySlug(params.slug);
  if (!item) return { title: 'Not found — Enyu Rao' };
  return {
    title: `${item.title} — Enyu Rao`,
    description: `${item.date} · ${item.title}`,
  };
}

export default function RecentlyItem({ params }: { params: { slug: string } }) {
  const item = getItemBySlug(params.slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 pt-24 pb-24 sm:pt-32 sm:px-8">
      <Link
        href="/"
        className="font-sans text-xs uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors"
      >
        ← back
      </Link>

      <header className="mt-12 mb-12">
        <div className="font-sans text-xs uppercase tracking-[0.18em] text-muted mb-4">
          {item.date}
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink">
          {item.title}
        </h1>
      </header>

      {item.body && (
        <div className="font-serif text-lg leading-relaxed text-ink space-y-6">
          {item.body}
        </div>
      )}

      {item.images && item.images.length > 0 && (
        <div className="mt-12 space-y-8">
          {item.images.map((img) => (
            <figure key={img.src}>
              <Image
                src={img.src}
                alt={img.alt ?? ''}
                width={1600}
                height={1067}
                className="w-full h-auto"
                sizes="(max-width: 768px) 100vw, 768px"
              />
              {img.alt && (
                <figcaption className="mt-2 font-sans text-xs uppercase tracking-[0.14em] text-muted">
                  {img.alt}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}
