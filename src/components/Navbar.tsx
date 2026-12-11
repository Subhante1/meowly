import Link from "next/link";
import { Cat } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Meowly home" className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <Cat aria-hidden="true" className="h-5 w-5 text-accent" />
          <span className="font-sans text-lg font-semibold tracking-tight text-foreground">
            meowly<span className="text-accent">.</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-6">
          <Link href="/" className="rounded-full px-3 py-2 text-sm text-muted transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Home</Link>
          <Link href="/about" className="rounded-full px-3 py-2 text-sm text-muted transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">About</Link>
        </nav>
      </div>
    </header>
  );
}
