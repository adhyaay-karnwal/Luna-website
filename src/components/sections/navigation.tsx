import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const Navigation = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-8 sm:px-10">
        <Link href="/" aria-label="Luna Home Page">
          <span className="text-2xl font-light tracking-[0.1em] text-text-primary">
            Luna
          </span>
        </Link>
        <a
          href="https://x.com/thatslunabased"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 text-text-primary/70 hover:text-text-primary transition-colors duration-300 rounded-full border border-text-primary/10 hover:border-text-primary/20 text-sm font-light tracking-wide"
        >
          Twitter
          <ArrowUpRight size={14} strokeWidth={1} />
        </a>
      </div>
    </header>
  );
};

export default Navigation;