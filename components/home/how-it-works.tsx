import Link from 'next/link'

const STEPS = [
  {
    title: 'Choose a place and dates',
    text: 'Search villas, apartments or cars. Every price is in Rwandan francs, with no hidden fees.',
  },
  {
    title: 'Book and pay online',
    text: 'Pay securely with mobile money or card. Your booking is confirmed by email right away.',
  },
  {
    title: 'Arrive and settle in',
    text: 'Message your host from your dashboard, add airport pick-up or a chef, and enjoy your stay.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-secondary py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-xl font-serif text-4xl text-foreground md:text-5xl">Booking takes three steps</h2>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-xl text-primary-foreground">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && <span aria-hidden className="hidden h-px flex-1 bg-primary/25 md:block" />}
              </div>
              <h3 className="mt-5 font-sans text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>

        <Link
          href="/search"
          className="mt-12 inline-block rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Start your search
        </Link>
      </div>
    </section>
  )
}
