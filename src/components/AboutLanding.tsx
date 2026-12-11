import Link from "next/link";
import { ArrowLeft, Compass, EyeOff, Heart, ShieldCheck } from "lucide-react";

const principles = [
  {
    icon: Compass,
    title: "Discovery, not playback",
    description: "Meowly is a starting point for exploring films and series. It does not host video or embed third-party players.",
  },
  {
    icon: EyeOff,
    title: "A quieter experience",
    description: "No injected ad networks, pop-up prompts, or third-party analytics scripts are part of the site.",
  },
  {
    icon: ShieldCheck,
    title: "Keep it straightforward",
    description: "The interface is designed to be clear about what Meowly does—and what it does not do.",
  },
];

export default function AboutLanding() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2 text-sm text-muted transition hover:border-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back home
      </Link>

      <header className="max-w-4xl py-16 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">A little about us</p>
        <h1 className="mt-5 text-balance font-sans text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-foreground sm:text-7xl">
          Stories are better when finding them feels easy.
        </h1>
        <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          Meowly is a simple entertainment discovery experience. It helps you browse ideas and choose what you might enjoy next—without ads, video embeds, or unnecessary extras.
        </p>
      </header>

      <section aria-labelledby="principles-heading" className="border-t border-foreground/10 pt-10">
        <div className="mb-8 flex items-center gap-3">
          <Heart aria-hidden="true" className="h-5 w-5 text-accent" />
          <h2 id="principles-heading" className="text-2xl font-semibold tracking-tight text-foreground">What guides Meowly</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6 sm:p-8">
              <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
              <h3 className="mt-8 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 flex flex-col gap-4 rounded-3xl border border-accent/20 bg-accent/[0.06] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Ready to explore?</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">Head back to the home page and choose a mood.</p>
        </div>
        <Link href="/#discover" className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-background transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Explore Meowly
        </Link>
      </section>
    </main>
  );
}
