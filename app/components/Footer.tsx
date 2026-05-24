import Link from 'next/link';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full px-6 sm:px-8 py-5 bg-paper border-t border-rule">
      <div className="mx-auto max-w-3xl flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-4 font-sans text-xs uppercase tracking-[0.14em] text-muted">
        <div>&copy; {currentYear} Enyu Rao</div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/about" className="hover:text-ink transition-colors">
            /about
          </Link>
          <a href="/linkedin" className="hover:text-ink transition-colors">
            /linkedin
          </a>
          <a href="/x" className="hover:text-ink transition-colors">
            /x
          </a>
          <a href="/playlists" className="hover:text-ink transition-colors">
            /playlists
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
