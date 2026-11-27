'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { hillPath, volcanoPath } from './hills'
import { DESTINATION_PHOTOS } from '@/lib/constants/site-photos'

type Place = {
  name: string
  line: string
  travel: string
  sky: [string, string]
}

const PLACES: Place[] = [
  {
    name: 'Kigali',
    line: 'The capital. Art galleries, Kimironko market, rooftop dinners and the Kigali Genocide Memorial.',
    travel: 'Kigali International Airport is right here.',
    sky: ['#BFD6DC', '#F1E5C3'],
  },
  {
    name: 'Musanze',
    line: 'Gateway to Volcanoes National Park and mountain gorilla trekking.',
    travel: 'About 2 hours by road from Kigali.',
    sky: ['#AFC4CC', '#E6E9DA'],
  },
  {
    name: 'Rubavu',
    line: 'Sandy beaches and long sunsets on the shore of Lake Kivu.',
    travel: 'About 3½ hours by road from Kigali.',
    sky: ['#E9B98A', '#F6E3B8'],
  },
  {
    name: 'Huye',
    line: 'A calm university town in the south, home to the Ethnographic Museum and on the road to Nyungwe Forest.',
    travel: 'About 2.5 hours by road from Kigali.',
    sky: ['#C8DAD2', '#EFE8CB'],
  },
]

const ease = [0.22, 1, 0.36, 1] as const

export function Destinations() {
  const [active, setActive] = useState(0)
  const place = PLACES[active]

  return (
    <section className="bg-[#17211C] py-20 text-[#EDF1EC] md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 lg:px-8">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl">Where will you wake up?</h2>
          <p className="mt-3 max-w-md text-lg text-[#EDF1EC]/70">
            Four towns, four very different mornings. Pick one to see what it is like.
          </p>

          <ul className="-mx-4 mt-8 flex gap-6 overflow-x-auto px-4 lg:mx-0 lg:mt-10 lg:block lg:space-y-1 lg:px-0" role="tablist" aria-label="Destinations">
            {PLACES.map((p, i) => (
              <li key={p.name}>
                <button
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group flex shrink-0 items-baseline gap-3 py-2 text-left font-serif text-3xl transition-colors md:text-5xl lg:w-full lg:gap-4 ${
                    active === i ? 'text-[#EDF1EC]' : 'text-[#EDF1EC]/35 hover:text-[#EDF1EC]/70'
                  }`}
                >
                  {p.name}
                  {active === i && (
                    <motion.span layoutId="dest-dot" className="mb-2 h-2.5 w-2.5 self-center rounded-full bg-accent" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <PhotoStack active={active} />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={place.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
            >
              <div className="max-w-md">
                <p className="text-lg leading-relaxed">{place.line}</p>
                <p className="mt-1 text-[#EDF1EC]/60">{place.travel}</p>
              </div>
              <Link
                href={`/search?location=${encodeURIComponent(place.name)}`}
                className="shrink-0 rounded-full bg-accent px-6 py-3 text-center font-semibold text-accent-foreground transition-[filter] hover:brightness-105"
              >
                See stays in {place.name}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

// Silhouettes drawn in the page colour, so each photo looks like it sits behind the hills
const FRONT: Record<string, string> = {
  Kigali: hillPath(
    830,
    [
      { amp: 26, len: 640, phase: 1.2 },
      { amp: 10, len: 200, phase: 0.4 },
    ],
    1440,
    900,
  ),
  Musanze: volcanoPath(
    860,
    [
      { x: 360, h: 120, r: 300 },
      { x: 1050, h: 90, r: 260 },
    ],
    1440,
    900,
  ),
  Rubavu: hillPath(845, [{ amp: 20, len: 900, phase: 3.0 }], 1440, 900),
  Huye: hillPath(
    830,
    [
      { amp: 30, len: 520, phase: 4.6 },
      { amp: 12, len: 180, phase: 1.7 },
    ],
    1440,
    900,
  ),
}

function PhotoStack({ active }: { active: number }) {
  const reduce = useReducedMotion()
  const name = PLACES[active].name
  const photo = DESTINATION_PHOTOS[name]

  return (
    <figure className="relative">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#17211C]">
        {/* All four photos are stacked; only the chosen one is visible, so switching is instant */}
        {PLACES.map((p, i) => {
          const ph = DESTINATION_PHOTOS[p.name]
          const on = i === active
          return (
            <motion.div
              key={p.name}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: on ? 1 : 0, scale: on || reduce ? 1 : 1.08 }}
              transition={{ opacity: { duration: 0.7 }, scale: { duration: 1.6, ease } }}
              aria-hidden={!on}
            >
              <Image
                src={ph.src}
                alt={on ? ph.alt : ''}
                fill
                quality={70}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
                style={{ objectPosition: ph.focus }}
              />
            </motion.div>
          )
        })}

        {/* Hill line in front of the photo, in the page colour */}
        <svg
          aria-hidden
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <AnimatePresence initial={false}>
            <motion.path
              key={name}
              d={FRONT[name]}
              fill="#17211C"
              initial={reduce ? false : { y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: 80, opacity: 0 }}
              transition={{ duration: 0.8, ease }}
            />
          </AnimatePresence>
        </svg>
      </div>
      <figcaption className="mt-2 text-xs text-[#EDF1EC]/50">{photo.credit}</figcaption>
    </figure>
  )
}
