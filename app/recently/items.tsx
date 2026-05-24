import type { ReactNode } from 'react';

export type RecentlyItem = {
  slug?: string;
  href?: string;
  date: string;
  title: string;
  body?: ReactNode;
  images?: { src: string; alt?: string }[];
};

export const recently: RecentlyItem[] = [
  {
    href: "https://x.com/0xhappier/status/2054611959967064517?s=20",
    date: "May 2026",
    title: "wrapped truck, free ice cream, all over sf",
  },
  {
    href: "https://x.com/0xhappier/status/2056028283201114566?s=20",
    date: "May 2026",
    title: "instigated bay-to-breakers stunt",
  },
  {
    slug: "bos-sf-road-trip",
    date: "Dec 2025",
    title: "cross country road trip, bos → sf",
  },
  {
    href: "https://yardwork.launchyard.xyz/",
    date: "Apr 2025",
    title: "yard work hackathon",
  },
];

export function getItemBySlug(slug: string) {
  return recently.find((item) => item.slug === slug);
}
