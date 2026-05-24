import { Newsreader, Inter_Tight } from 'next/font/google';

export const serif = Newsreader({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const sans = Inter_Tight({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});
