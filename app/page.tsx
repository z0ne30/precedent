'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { recently } from './recently/items';

const ScramblingText = dynamic(() => import('./components/ScramblingText'), { ssr: false });

const subtitles = [
  "founding ops/growth @ judgment",
  "ex magician @ orbit",
  "chaser of uphill problems",
];

const currently = [
  { label: "building", body: "Judgment Labs — continuous improvement for AI agents", href: "https://judgmentlabs.ai" },
  { label: "reading", body: "The Art of Doing Science and Engineering - Richard W. Hamming" },
  { label: "chewing on", body: "how to compound exceptional people? how to find more?" },
];

const previously = [
  {
    name: "Orbit",
    body: (
      <>
        a non-invasive neural interface,{" "}
        <a
          href="/orbit"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-rule underline-offset-4 hover:decoration-ink transition-colors"
        >
          ∅ = {`{x | x is an intractable problem}`}
        </a>
      </>
    ),
  },
  {
    name: "NH 48",
    body: <>24 of 48 four-thousand-footers in 3 weeks. the rest can wait.</>,
  },
];

export default function Home() {
  return (
    <article className="mx-auto max-w-3xl px-6 pt-24 pb-16 sm:pt-32 sm:px-8">
      <header className="mb-20 sm:mb-24">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink">
          Enyu Rao
        </h1>
        <div className="mt-2 font-sans text-base text-muted" style={{ textIndent: '-0.03em' }}>
          <ScramblingText texts={subtitles} interval={3200} />
        </div>
      </header>

      <Section title="Currently">
        <dl className="space-y-3">
          {currently.map((item) => (
            <div key={item.label} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-6">
              <dt className="font-sans text-xs uppercase tracking-[0.14em] text-muted sm:w-28 sm:shrink-0">
                {item.label}
              </dt>
              <dd className="font-serif text-lg leading-snug text-ink">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-ink transition-colors">
                    {item.body}
                  </a>
                ) : item.body}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Previously">
        <ul className="space-y-4">
          {previously.map((item) => (
            <li key={item.name} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-6">
              <span className="font-sans text-xs uppercase tracking-[0.14em] text-muted sm:w-28 sm:shrink-0">
                {item.name}
              </span>
              <p className="font-serif text-lg leading-snug text-ink">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Recently">
        <ul className="space-y-4">
          {recently.map((item, i) => {
            const showDate = i === 0 || recently[i - 1].date !== item.date;
            return (
              <li key={item.slug ?? `${item.date}-${item.title}`} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-6">
                <span className="font-sans text-xs uppercase tracking-[0.14em] text-muted sm:w-28 sm:shrink-0">
                  {showDate ? item.date : ''}
                </span>
                <p className="font-serif text-lg leading-snug text-ink">
                  {item.slug ? (
                    <Link href={`/recently/${item.slug}`} className="underline decoration-rule underline-offset-4 hover:decoration-ink transition-colors">
                      {item.title}
                    </Link>
                  ) : item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-ink transition-colors">
                      {item.title}
                    </a>
                  ) : item.title}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <h2 className="font-sans text-xs uppercase tracking-[0.18em] text-muted mb-6 border-t border-rule pt-4">
        {title}
      </h2>
      {children}
    </section>
  );
}
