'use client';

import Footer from './Footer';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <main className="pb-24">{children}</main>
      <Footer />
    </div>
  );
}
