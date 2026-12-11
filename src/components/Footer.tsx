import Link from "next/link";
import { Cat } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 font-medium text-foreground">
          <Cat aria-hidden="true" className="h-4 w-4 text-accent" />
          meowly
        </Link>
        <p className="max-w-lg leading-relaxed text-muted">A thoughtful place to discover stories. No hosted video, injected ads, or third-party tracking scripts.</p>
        <Link href="/about" className="w-fit rounded-sm text-muted underline-offset-4 transition hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">About Meowly</Link>
      </div>
    </footer>
  );
}
