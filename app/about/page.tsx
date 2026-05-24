import Link from 'next/link';

const photos = [
  "/images/gallery/IMG_4AD58C67FF41-1.jpeg",
  "/images/gallery/IMG_8850A80FF71E-1.jpeg",
  "/images/gallery/image.png",
  "/images/gallery/image1.png",
  "/images/gallery/JPEG image.jpeg",
  "/images/gallery/DC9E6E81-113A-48A8-A0F4-96506D824164_1_105_c.jpeg",
  "/images/gallery/27DE5FD2-00EB-47B2-93B4-25919DC4E559.png",
  "/images/gallery/IMG_1041.jpg",
  "/images/gallery/IMG_0985.jpg",
  "/images/gallery/IMG_4622.JPG",
];

export const metadata = {
  title: 'About — Enyu Rao',
  description: 'A short biography.',
};

export default function About() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-24 pb-24 sm:pt-32 sm:px-8">
      <Link
        href="/"
        className="font-sans text-xs uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors"
      >
        ← back
      </Link>

      <div className="mt-16 space-y-6 font-serif text-lg leading-relaxed text-ink">
        <p>I was born <strong className="font-semibold">thrice</strong>.</p>

        <p>first, under Wushan (巫山)&apos;s mist-veiled peaks.</p>

        <p>again, after crossing an ocean and an entire continent to the States.</p>

        <p>and then, carving a thirty-day line across the Continental Divide.</p>

        <p>likely a fourth, a fifth&hellip; somewhere just ahead. I&apos;m waiting for them.</p>

        <p className="pt-4">
          I court stubborn riddles: code that bites back, communities that need kindling, ideas that wear a size too large.
        </p>

        <p>
          &ldquo;Why not?&rdquo; usually beats &ldquo;Why?&rdquo; in my playbook.
        </p>

        <p>
          I live on great music, stories, and company&mdash;<em>and if they don&apos;t dance, well, they&apos;re no friends of mine.</em>
        </p>
      </div>

      <div className="mt-20 -mx-6 sm:-mx-8">
        <div className="overflow-x-auto snap-x snap-mandatory">
          <div className="inline-flex gap-3 px-6 sm:px-8 pb-6">
            {photos.map((src) => (
              <figure key={src} className="shrink-0 h-[340px] sm:h-[440px] snap-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="block h-full w-auto"
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
