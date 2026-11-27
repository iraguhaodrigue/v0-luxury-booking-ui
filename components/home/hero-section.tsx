'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { MapPin, CalendarDays, Users, Search, Car, Home, Building2, Sparkles } from 'lucide-react'
import { RWANDA_LOCATIONS } from '@/lib/constants/rwanda-data'
import { hillPath } from './hills'
import { HERO_PHOTO } from '@/lib/constants/site-photos'

// The photo gives the far hills; these drawn hills rise in front of it
const LAYERS = [
  {
    fill: '#4F5A43',
    d: hillPath(430, [
      { amp: 44, len: 700, phase: 4.0 },
      { amp: 18, len: 260, phase: 2.6 },
    ]),
  },
  {
    fill: '#33503B',
    d: hillPath(480, [
      { amp: 38, len: 560, phase: 1.0 },
      { amp: 15, len: 190, phase: 3.3 },
    ]),
  },
  {
    fill: '#24503C',
    d: hillPath(530, [
      { amp: 30, len: 820, phase: 5.2 },
      { amp: 12, len: 230, phase: 0.9 },
    ]),
  },
]

const TABS = [
  { id: 'villa', label: 'Villas', icon: Home },
  { id: 'apartment', label: 'Apartments', icon: Building2 },
  { id: 'car', label: 'Cars', icon: Car },
  { id: 'service', label: 'Services', icon: Sparkles },
] as const
type TabId = (typeof TABS)[number]['id']

const ease = [0.22, 1, 0.36, 1] as const

export function HeroSection() {
  const router = useRouter()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180])

  const [tab, setTab] = useState<TabId>('villa')
  const [location, setLocation] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const today = new Date().toISOString().slice(0, 10)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (tab === 'car') return router.push('/car-rental')
    if (tab === 'service') return router.push('/services')
    const q = new URLSearchParams({ type: tab })
    if (location) q.set('location', location)
    if (checkIn) q.set('check_in', checkIn)
    if (checkOut) q.set('check_out', checkOut)
    if (guests) q.set('guests', guests)
    router.push(`/search?${q.toString()}`)
  }

  const isStay = tab === 'villa' || tab === 'apartment'
  const buttonText = isStay ? 'Search stays' : tab === 'car' ? 'Find a car' : 'Browse services'

  return (
    <section
      ref={ref}
      className="relative isolate w-full overflow-hidden min-h-[760px] md:min-h-[820px]"
      style={{ background: '#F2D3BC' }}
    >
      {/* Real photo: settles in with a slow zoom, then drifts slower than the page (parallax) */}
      <motion.div aria-hidden className="absolute inset-0 -z-10" style={{ y: photoY }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.8, ease }}
        >
          <Image
            src={HERO_PHOTO.src}
            alt=""
            fill
            priority
            fetchPriority="high"
            quality={70}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: HERO_PHOTO.focus }}
          />
        </motion.div>
        {/* Soft light behind the headline so it always reads well */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 18% 22%, rgba(255,243,232,0.62) 0%, rgba(255,243,232,0) 70%)',
          }}
        />
      </motion.div>

      {/* Hills */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[600px] md:h-[640px]">
        {LAYERS.map((layer, i) => (
          <HillLayer key={i} index={i} layer={layer} progress={scrollYProgress} reduce={!!reduce} />
        ))}
        {/* Morning mist between the hills */}
        <div className="mist-drift pointer-events-none absolute inset-x-[-10%] bottom-[200px] h-28 rounded-[50%] bg-[#FFE9D9]/50 blur-2xl" />
        <div className="mist-drift-slow pointer-events-none absolute inset-x-[-10%] bottom-[120px] h-20 rounded-[50%] bg-[#FFE9D9]/40 blur-2xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-4 pb-10 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <motion.h1
          className="max-w-3xl font-serif text-5xl leading-[1.02] text-[#17211C] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
        >
          Stay among a thousand hills
        </motion.h1>
        <motion.p
          className="mt-5 max-w-xl text-lg leading-relaxed text-[#17211C]/80 md:text-xl"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
        >
          Villas, apartments, cars and services across Rwanda, booked in one place.
        </motion.p>

        {/* Search panel */}
        <motion.form
          onSubmit={handleSearch}
          className="mt-[150px] w-full rounded-2xl bg-card/95 p-3 shadow-[0_24px_60px_-20px_rgba(23,33,28,0.45)] backdrop-blur sm:mt-[230px] md:mt-[300px] md:p-4"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
        >
          {/* Tabs */}
          <div role="tablist" aria-label="What are you booking?" className="mb-3 flex gap-1 overflow-x-auto">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  tab === id ? 'text-primary-foreground' : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                {tab === id && (
                  <motion.span
                    layoutId="hero-tab"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <Icon className="relative h-4 w-4" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={isStay ? 'stay' : tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-2 md:grid-cols-[1.4fr_1fr_1fr_0.8fr_auto]"
            >
              {tab === 'service' ? (
                <p className="flex items-center px-3 py-3 text-foreground/80 md:col-span-4">
                  Airport pick-up, private chefs, guides and more, added to any booking.
                </p>
              ) : (
                <>
                  <Field icon={MapPin} label={tab === 'car' ? 'Pick-up city' : 'Where'}>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-transparent text-base outline-none"
                    >
                      <option value="">Anywhere in Rwanda</option>
                      {RWANDA_LOCATIONS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field icon={CalendarDays} label={tab === 'car' ? 'From' : 'Check-in'}>
                    <input
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-transparent text-base outline-none"
                    />
                  </Field>
                  <Field icon={CalendarDays} label={tab === 'car' ? 'Until' : 'Check-out'}>
                    <input
                      type="date"
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-transparent text-base outline-none"
                    />
                  </Field>
                  {tab === 'car' ? (
                    <div className="hidden md:block" />
                  ) : (
                    <Field icon={Users} label="Guests">
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full bg-transparent text-base outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'guest' : 'guests'}
                          </option>
                        ))}
                      </select>
                    </Field>
                  )}
                </>
              )}
              <button
                type="submit"
                className="flex h-14 items-center justify-center gap-2 rounded-xl bg-accent px-7 font-semibold text-accent-foreground transition-[filter,transform] hover:brightness-105 active:scale-[0.98]"
              >
                <Search className="h-5 w-5" />
                {buttonText}
              </button>
            </motion.div>
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  )
}

function HillLayer({
  index,
  layer,
  progress,
  reduce,
}: {
  index: number
  layer: { fill: string; d: string }
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  reduce: boolean
}) {
  // Far hills move less than near hills when scrolling (parallax)
  const depth = (LAYERS.length - index) * 28
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : depth])
  return (
    <motion.div className="absolute inset-0" style={{ y }}>
      <motion.svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
        initial={reduce ? false : { y: 140 + index * 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.3, delay: 0.35 + index * 0.15, ease }}
      >
        <path d={layer.d} fill={layer.fill} />
      </motion.svg>
    </motion.div>
  )
}

function Field({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col rounded-xl px-3 py-2 transition-colors focus-within:bg-secondary hover:bg-secondary/70">
      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </span>
      {children}
    </label>
  )
}
