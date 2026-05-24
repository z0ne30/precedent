import "./globals.css";
import cx from "classnames";
import { serif, sans } from "./fonts";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import ClientLayout from './components/ClientLayout';

export const metadata = {
  title: "Enyu Rao",
  description: "Operator, builder, storyteller.",
  metadataBase: new URL("https://enyurao.com/"),
  keywords: ["Enyu Rao", "Enyu", "Rao", "Launch Yard", "Orbit", "founder"],
  authors: [{ name: "Enyu Rao" }],
  creator: "Enyu Rao",
  publisher: "Enyu Rao",
  openGraph: {
    title: "Enyu Rao",
    description: "Operator, builder, storyteller.",
    url: "https://enyurao.com/",
    siteName: "Enyu Rao",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enyu Rao",
    description: "Operator, builder, storyteller.",
    creator: "@enyurao",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cx(serif.variable, sans.variable, "h-full")}>
      <body className="bg-paper text-ink h-full">
        <ClientLayout>{children}</ClientLayout>
        <VercelAnalytics />
      </body>
    </html>
  );
}
