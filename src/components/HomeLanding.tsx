import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Cat, Clapperboard, Compass, Film, Heart, Sparkles } from "lucide-react";

const moods = [
  {
    icon: Clapperboard,
    title: "Big-screen nights",
    description: "Stories made for a little extra popcorn.",
  },
  {
    icon: Sparkles,
    title: "Something unexpected",
    description: "Find a new favourite beyond the usual picks.",
  },
  {
    icon: Heart,
    title: "Comfort stories",
    description: "Familiar worlds worth coming back to.",
  },
  {
    icon: Film,
    title: "True-to-life tales",
    description: "Real people, remarkable moments.",
  },
];

export default function HomeLanding() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <section className="relative isolate flex min-h-[34rem] items-start overflow-hidden rounded-3xl border border-foreground/10 bg-background sm:min-h-[40rem] md:items-end">
        <Image
          src="/meowly-cinema.png"
          alt="An intimate cinema glowing with warm aisle lights"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1280px"
          className="-z-20 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/70 to-background/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-background/90 via-transparent to-background/10" />
        <div className="max-w-3xl px-6 pb-10 pt-14 sm:px-12 sm:pb-14 sm:pt-16 md:pt-24 lg:px-16">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/70 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-muted backdrop-blur">
            <Cat aria-hidden="true" className="h-4 w-4 text-accent" />
            A softer way to find a story
          </p>
          <h1 className="max-w-2xl text-balance font-sans text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-foreground md:text-7xl">
            Find your next <span className="font-serif italic text-accent">favourite</span> story.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-foreground/75 sm:text-lg">
            Meowly is a calm corner for exploring films and series by the feeling you&apos;re after. No noise. Just good stories to discover.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#discover"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Find a mood <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/20 bg-background/50 px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              About Meowly <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

      </section>

      <section id="discover" className="scroll-mt-24 pt-20 sm:pt-28">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">A place to begin</p>
            <h2 className="mt-3 text-balance font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              What sounds good tonight?
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Pick a feeling, follow a thread, and let curiosity do the rest.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {moods.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/35"
            >
              <div className="mb-10 flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 bg-background/70 text-accent">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 flex flex-col gap-6 rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-7 sm:mt-28 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="flex items-start gap-4">
          <div className="mt-1 rounded-full bg-accent/10 p-3 text-accent">
            <Compass aria-hidden="true" className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Discovery, without the detours.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Meowly helps you explore what to watch. We don&apos;t host or play video, and we don&apos;t load third-party ad or tracking scripts.
            </p>
          </div>
        </div>
        <Link href="/about" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent transition hover:text-foreground">
          How it works <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}
