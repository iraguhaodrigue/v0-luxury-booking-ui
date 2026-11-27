'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { MapPin, Users, Gauge } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils/currency'

type Item = {
  id: number
  href: string
  title: string
  place: string
  price: number
  unit: string
  image: string | null
  meta?: string
}

const TABS = [
  { id: 'villa', label: 'Villas' },
  { id: 'apartment', label: 'Apartments' },
  { id: 'car', label: 'Cars' },
] as const
type TabId = (typeof TABS)[number]['id']

const MORE_LINKS: Record<TabId, { href: string; text: string }> = {
  villa: { href: '/search?type=villa', text: 'See all villas' },
  apartment: { href: '/search?type=apartment', text: 'See all apartments' },
  car: { href: '/car-rental', text: 'See all cars' },
}

export function FeaturedShowcase() {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState<TabId>('villa')
  const [data, setData] = useState<Record<TabId, Item[] | null>>({ villa: null, apartment: null, car: null })

  useEffect(() => {
    const supabase = createClient()
    const loadProps = async (type: 'villa' | 'apartment') => {
      try {
        const { data: rows, error } = await supabase
          .from('properties')
          .select('*')
          .eq('property_type', type)
          .limit(5)
        if (error) throw error
        setData((d) => ({
          ...d,
          [type]: (rows || []).map((p: any) => ({
            id: p.id,
            href: `/property/${p.id}`,
            title: p.name,
            place: p.location,
            price: p.base_price_per_night,
            unit: 'night',
            image: p.images?.[0] ?? null,
            meta: (p.max_guests ?? p.capacity) ? `Up to ${p.max_guests ?? p.capacity} guests` : undefined,
          })),
        }))
      } catch {
        setData((d) => ({ ...d, [type]: [] }))
      }
    }
    const loadCars = async () => {
      try {
        const { data: rows, error } = await supabase
          .from('cars')
          .select('id,make,model,year,price_per_day,capacity,transmission,image_url,images,status')
          .eq('status', 'available')
          .limit(5)
        if (error) throw error
        setData((d) => ({
          ...d,
          car: (rows || []).map((c: any) => ({
            id: c.id,
            href: `/car/${c.id}`,
            title: `${c.make} ${c.model}`,
            place: `${c.year} · ${c.transmission ?? 'Automatic'}`,
            price: c.price_per_day,
            unit: 'day',
            image: c.images?.[0] ?? c.image_url ?? null,
            meta: c.capacity ? `${c.capacity} seats` : undefined,
          })),
        }))
      } catch {
        setData((d) => ({ ...d, car: [] }))
      }
    }
    loadProps('villa')
    loadProps('apartment')
    loadCars()
  }, [])

  const items = data[tab]

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl">Places worth the trip</h2>
            <p className="mt-3 max-w-lg text-lg text-muted-foreground">
              Hand-picked stays and cars, checked by our team before they go live.
            </p>
          </div>

          <div role="tablist" aria-label="Show featured" className="flex w-fit gap-1 rounded-full bg-secondary p-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  tab === t.id ? 'text-primary-foreground' : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="showcase-tab"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            {items === null ? (
              <SkeletonGrid />
            ) : items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
                <p className="text-lg text-foreground">
                  No {tab === 'car' ? 'cars' : tab === 'villa' ? 'villas' : 'apartments'} are listed yet.
                </p>
                <p className="mt-1 text-muted-foreground">Owners can add one from their dashboard.</p>
                <Link href="/owner/dashboard" className="mt-5 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                  List your {tab === 'car' ? 'car' : 'property'}
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
                {items.map((item, i) => (
                  <ShowcaseCard key={item.id} item={item} large={i === 0} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8">
          <Link href={MORE_LINKS[tab].href} className="font-medium text-kivu underline-offset-4 hover:underline">
            {MORE_LINKS[tab].text}
          </Link>
        </div>
      </div>
    </section>
  )
}

function ShowcaseCard({ item, large }: { item: Item; large: boolean }) {
  return (
    <Link
      href={item.href}
      className={`group relative block overflow-hidden rounded-2xl bg-[#3B6A50] ${
        large ? 'aspect-[4/3] sm:col-span-2 sm:aspect-[16/11] lg:row-span-2 lg:aspect-auto' : 'aspect-[4/3]'
      }`}
    >
      {item.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#5E8B70] to-[#24503C]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#17211C]/85 via-[#17211C]/20 to-transparent" />

      <div className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
        {formatPrice(item.price)} / {item.unit}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className={`font-serif leading-tight ${large ? 'text-3xl md:text-4xl' : 'text-xl'}`}>{item.title}</h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/85">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {item.place}
          </span>
          {item.meta && (
            <span className="flex items-center gap-1">
              {item.unit === 'day' ? <Gauge className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
              {item.meta}
            </span>
          )}
        </p>
      </div>
    </Link>
  )
}

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={`animate-pulse rounded-2xl bg-secondary ${
            i === 0 ? 'aspect-[4/3] sm:col-span-2 sm:aspect-[16/11] lg:row-span-2 lg:aspect-auto' : 'aspect-[4/3]'
          }`}
        />
      ))}
    </div>
  )
}
