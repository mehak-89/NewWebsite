'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { address, articles, call, categories, phone, properties, services, website, whatsapp, type Property } from './estate-data'
import { button, Eyebrow, Footer, Header, Icon, LeadForm, MapFrame, Modal, outline, Photo, WhatsApp, wrap } from './estate-ui'

const heading = 'mt-3 text-[clamp(1.9rem,4vw,2.65rem)] leading-[1.12] font-bold tracking-[-.047em] text-ink'
const locations = [...new Set(properties.map(item => item.location))]
const empty = { location: '', type: '', budget: '' }
const modes = ['Buy', 'Rent', 'Sell'] as const
type Mode = (typeof modes)[number]

function SelectField({ label, icon, value, options, onChange }: { label: string; icon: string; value: string; options: [string, string][]; onChange: (value: string) => void }) {
  return <label className="group relative flex min-h-15 items-center gap-3 rounded-lg border border-[#e9e5e2] px-3 text-brand sm:border-0 sm:px-4">
    <Icon name={icon} size={20} /><span className="min-w-0 flex-1"><span className="block text-sm font-bold text-ink">{label}</span>
    <select value={value} onChange={e => onChange(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-lg bg-transparent text-transparent focus-visible:outline-brand [&>option]:text-ink"><option value="">{options[0][1]}</option>{options.slice(1).map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>
    <span aria-hidden="true" className="mt-0.5 block truncate text-sm text-brown">{options.find(([key]) => key === value)?.[1]}</span></span><Icon name="down" size={16} />
  </label>
}

function ListingCard({ item }: { item: Property }) {
  const [saved, setSaved] = useState(false)
  return <article className="group overflow-hidden rounded-xl border border-[#e8e4e1] bg-white shadow-[0_4px_16px_#211e1c08] transition hover:-translate-y-1 hover:shadow-[0_10px_26px_#211e1c13] motion-reduce:transform-none">
    <div className="relative aspect-[1.7] overflow-hidden bg-paper"><Photo name={item.image} alt={item.title} className="transition duration-500 group-hover:scale-105 motion-reduce:transform-none" />
      <span className={`absolute top-4 left-4 rounded-md px-2.5 py-1.5 text-xs font-bold tracking-wide ${item.badge === 'FEATURED' ? 'bg-action text-white' : 'bg-white text-deep'}`}>{item.badge}</span>
      <button type="button" onClick={() => setSaved(!saved)} aria-pressed={saved} aria-label={`Favorite ${item.title}`} className={`absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-white shadow-sm ${saved ? 'text-action' : 'text-deep'}`}><Icon name="heart" size={19} filled={saved} /></button>
    </div>
    <div className="p-5"><p className="text-xl font-bold tracking-tight text-brand">{item.amount}</p><h3 className="mt-1 text-xl font-bold tracking-tight">{item.title}</h3>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-brown"><Icon name="pin" size={16} />{item.location}</p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-y border-[#efebe8] py-3 text-sm text-brown">{item.beds && <span className="flex items-center gap-1.5"><Icon name="bed" size={17} />{item.beds} Beds</span>}{item.baths && <span className="flex items-center gap-1.5"><Icon name="bath" size={17} />{item.baths} Baths</span>}<span className="flex items-center gap-1.5"><Icon name="area" size={17} />{item.area}</span></div>
      <Link href={`/properties/${item.slug}`} className={`${outline} mt-4 w-full justify-between`}>View Details <Icon name="arrow" size={17} /></Link>
    </div>
  </article>
}

function SectionTitle({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div><Eyebrow>{label}</Eyebrow><h2 className={heading}>{title}</h2>{children && <p className="mt-3 max-w-xl text-sm leading-6 text-brown sm:text-base">{children}</p>}</div>
}

function Count({ value, label }: { value: number; label: string }) {
  const [count, setCount] = useState(value)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    let frame = 0
    const observer = new IntersectionObserver(entries => {
      if (!entries[0]?.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 950, 1)
        setCount(Math.round(value * (1 - (1 - progress) ** 3)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: .35 })
    observer.observe(ref.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [value])
  return <div ref={ref} className="px-2 py-4 sm:px-5"><p className="text-3xl font-bold tracking-tighter sm:text-4xl"><span aria-hidden="true">{count.toLocaleString('en-IN')}+</span><span className="sr-only">{value}+</span></p><p className="mt-1 text-sm text-[#e1f1ef]">{label}</p></div>
}

const reviews = [
  { quote: 'We were new to Gurugram and didn’t know where to start. The team compared neighborhoods with us, checked the paperwork, and never rushed us into a decision.', name: 'Ananya & Rohan Mehta', role: 'First-time buyers, Gurugram' },
  { quote: 'Their pricing advice was realistic, and the viewing schedule worked around ours. We always knew what was happening and what the next step would be.', name: 'Neeraj Bhatia', role: 'Home seller, DLF Phase 1' },
  { quote: 'They understood what our team needed from an office and helped us compare the true cost of each lease. We moved in with no surprises.', name: 'Sana Kapoor', role: 'Commercial tenant, Cyber City' },
]

function Reviews() {
  const [index, setIndex] = useState(0)
  const review = reviews[index]
  return <section aria-label="Client reviews" className="bg-[#edf4f3] py-15 sm:py-20"><div className={`${wrap} grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center`}>
    <div><SectionTitle label="CLIENT STORIES" title="Good moves, in their words." /><div className="mt-5 flex gap-2">{[-1, 1].map(dir => <button key={dir} aria-label={dir < 0 ? 'Previous review' : 'Next review'} onClick={() => setIndex((index + dir + reviews.length) % reviews.length)} className="grid size-11 place-items-center rounded-full border border-[#aac6c7] text-brand hover:bg-white"><Icon name={dir < 0 ? 'left' : 'arrow'} /></button>)}</div></div>
    <div aria-live="polite" className="min-h-55 rounded-2xl bg-white p-7 shadow-sm sm:p-9"><div aria-label="5 out of 5 stars" className="flex gap-1 text-action">{reviews.map((_, i) => <Icon key={i} name="star" size={16} filled />)}<Icon name="star" size={16} filled /><Icon name="star" size={16} filled /></div><blockquote className="mt-4 text-lg leading-relaxed font-medium">“{review.quote}”</blockquote><p className="mt-5 text-sm font-bold text-brand">{review.name}</p><p className="text-sm text-brown">{review.role} · Sample review {index + 1} of {reviews.length}</p></div>
  </div></section>
}

export default function EstateHome() {
  const [mode, setMode] = useState<Mode>('Buy')
  const [draft, setDraft] = useState(empty)
  const [search, setSearch] = useState({ ...empty, mode: '' })
  const [category, setCategory] = useState('')
  const [expanded, setExpanded] = useState(false)
  const filtered = properties.filter(item => (!search.mode || item.intent === search.mode) && (!search.location || item.location === search.location) && (!search.type || item.type === search.type) && (!category || item.type === category) && (!search.budget || item.price <= Number(search.budget)))
  const shown = expanded ? filtered : filtered.slice(0, 3)
  const budgetOptions: [string, string][] = mode === 'Rent' ? [['', 'Any budget'], ['75000', 'Up to ₹75,000 / mo'], ['100000', 'Up to ₹1 L / mo'], ['150000', 'Up to ₹1.50 L / mo']] : [['', 'Any budget'], ['20000000', 'Up to ₹2 Cr'], ['30000000', 'Up to ₹3 Cr'], ['60000000', 'Up to ₹6 Cr']]
  function runSearch(event: FormEvent) {
    event.preventDefault()
    setSearch({ ...draft, mode }); setCategory(draft.type); setExpanded(true)
    document.getElementById('properties')?.scrollIntoView()
  }
  function reset() { setDraft(empty); setSearch({ ...empty, mode: '' }); setMode('Buy'); setCategory(''); setExpanded(false) }
  return <>
    <Header home />
    <main>
      <section id="home" className="relative isolate bg-deep text-white">
        <div className="absolute inset-0 -z-20"><Photo name="hero" alt="Contemporary luxury home with warmly lit windows at dusk" sizes="100vw" priority className="object-[62%_center]" /></div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0b3037]/95 via-[#102f33]/73 to-[#143b42]/16" />
        <div className={`${wrap} py-14 sm:pt-[88px] sm:pb-[57px]`}>
          <div className="motion-safe:animate-arrive">
            <p className="flex w-fit items-center gap-2.5 rounded-full border border-white/35 bg-[#14393d]/75 px-3.5 py-1.5 text-xs font-semibold tracking-[.14em] text-white uppercase"><span className="size-1.5 rounded-full bg-[#f58c6f]" /> Gurugram’s real estate partner</p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.45rem,5.5vw,4.7rem)] leading-[1.01] font-bold tracking-[-.062em]">Unlock the Door to<br className="hidden sm:block" /> Your Dream Property<span className="text-[#f58c6f]">.</span></h1>
            <p className="mt-5 max-w-[510px] text-base leading-7 text-[#f0f5f4] sm:text-lg">Discover handpicked homes and investment opportunities, with local experts by your side at every step.</p>
          </div>
          <div className="mt-9 max-w-[1000px] overflow-hidden rounded-xl border border-white/65 bg-white text-ink shadow-[0_10px_35px_#071b2260] sm:mt-10">
            <div aria-label="Transaction type" role="group" className="flex gap-6 border-b border-[#ece8e5] px-4 sm:px-6">{modes.map(option => <button type="button" key={option} aria-pressed={mode === option} onClick={() => { setMode(option); setDraft({ ...draft, budget: '' }) }} className={`min-h-11 border-b-2 px-2 text-sm font-semibold ${mode === option ? 'border-accent text-brand' : 'border-transparent text-brown hover:text-brand'}`}>{option}</button>)}</div>
            {mode === 'Sell' ? <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6"><p className="text-sm text-brown">Get local pricing advice and a plan to bring your property to market.</p><Modal label="Sell Your Property" trigger={open => <button onClick={open} className={button}>Request a Valuation <Icon name="arrow" size={17} /></button>}><LeadForm intent="sell" /></Modal></div> :
              <form onSubmit={runSearch} className="grid gap-2 p-3 sm:grid-cols-[1.15fr_1fr_1fr_auto] sm:items-center sm:gap-0 sm:p-2.5">
                <div className="sm:border-r sm:border-[#eae6e2]"><SelectField label="Location" icon="pin" value={draft.location} options={[[ '', 'Any location'], ...locations.map((item): [string, string] => [item, item])]} onChange={location => setDraft({ ...draft, location })} /></div>
                <div className="sm:border-r sm:border-[#eae6e2]"><SelectField label="Property Type" icon="building" value={draft.type} options={[[ '', 'Any property type'], ...categories.slice(1).map((item): [string, string] => [item, item])]} onChange={type => setDraft({ ...draft, type })} /></div>
                <SelectField label="Budget" icon="wallet" value={draft.budget} options={budgetOptions} onChange={budget => setDraft({ ...draft, budget })} />
                <button className={`${button} min-h-[50px] sm:ml-3`}><Icon name="search" size={18} /> Search Properties</button>
              </form>}
          </div>
        </div>
      </section>

      <section id="properties" className="bg-paper pt-13 pb-16 sm:pt-[62px] sm:pb-20">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-4"><SectionTitle label="CURATED LISTINGS" title="Featured Properties">Explore handpicked homes and spaces in Gurugram’s most sought-after neighborhoods.</SectionTitle>
            <button type="button" onClick={() => { if (expanded) reset(); else { setSearch({ ...empty, mode: '' }); setCategory(''); setExpanded(true) } }} className={outline}>{expanded ? 'Show Featured' : 'View All Properties'}<Icon name="arrow" size={17} /></button>
          </div>
          <div role="group" aria-label="Property categories" className="mt-6 mb-6 flex flex-wrap gap-2">{categories.map((item, i) => <button type="button" key={item} aria-pressed={category === (i ? item : '')} onClick={() => { setCategory(i ? item : ''); setSearch({ ...search, type: '' }); setExpanded(Boolean(i) || Boolean(search.mode)) }} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition ${category === (i ? item : '') ? 'border-brand bg-brand text-white' : 'border-[#dfdad5] bg-white text-brown hover:border-brand hover:text-brand'}`}>{item}</button>)}</div>
          {search.mode && <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><p aria-live="polite" className="text-sm font-medium text-brown">{filtered.length} {filtered.length === 1 ? 'property' : 'properties'} for {search.mode === 'Buy' ? 'sale' : 'rent'}{search.location ? ` · ${search.location}` : ''}{search.budget ? ` · ${budgetOptions.find(([key]) => key === search.budget)?.[1] ?? `up to ₹${Number(search.budget).toLocaleString('en-IN')}`}` : ''}</p><button type="button" onClick={reset} className="min-h-11 text-sm font-semibold text-brand underline">Clear search</button></div>}
          {shown.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map(item => <ListingCard key={item.slug} item={item} />)}</div> : <div className="rounded-xl border border-mist bg-white p-8"><h3 className="text-xl font-bold">No matching properties</h3><p className="my-3 text-sm text-brown">Try a different category, location, or budget.</p><button onClick={reset} className={outline}>Reset filters</button></div>}
          <p className="mt-5 text-sm text-brown">Illustrative listings and prices.</p>
        </div>
      </section>

      <section id="services" className="py-16 sm:py-22"><div className={wrap}><SectionTitle label="OUR SERVICES" title="Expert help for every move.">From your first viewing to the final paperwork, get the support you need at each step.</SectionTitle>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(([icon, title, description]) => <article key={title} className="rounded-xl border border-[#e9e5e2] p-6 transition hover:border-brand hover:bg-paper"><span className="grid size-12 place-items-center rounded-lg bg-[#e9f3f2] text-brand"><Icon name={icon} /></span><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-brown">{description}</p></article>)}</div>
      </div></section>

      <section aria-label="Why choose First Key Estate" className="bg-deep text-white"><div className={`${wrap} grid gap-10 py-15 sm:py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center`}>
        <div><p className="flex items-center gap-2.5 text-xs font-bold tracking-[.16em] uppercase"><span className="h-0.5 w-6 bg-[#f58c6f]" /> WHY FIRST KEY ESTATE</p><h2 className="mt-3 text-4xl font-bold tracking-[-.05em] sm:text-5xl">Make your move<br className="hidden sm:block" /> with confidence.</h2><p className="mt-4 max-w-md text-sm leading-6 text-[#e1f1ef] sm:text-base">Real estate decisions are personal. We’ll give you the facts, answer your questions, and help you move at your own pace.</p>
          <div className="mt-6 grid grid-cols-3 divide-x divide-white/25 border-t border-white/25" aria-label="Illustrative company milestones"><Count value={500} label="Properties sold" /><Count value={1000} label="Happy clients" /><Count value={10} label="Years of experience" /></div></div>
        <div className="grid gap-3 sm:grid-cols-2">{[['shield', 'Verified Listings', 'We check property information before recommending a visit.'], ['wallet', 'Transparent Pricing', 'Understand the costs and terms before you commit.'], ['people', 'Local Experts', 'Work with agents who know Gurugram’s neighborhoods.'], ['key', 'End-to-End Support', 'Get help through negotiations, paperwork, and handover.']].map(([icon, title, description]) => <article key={title} className="rounded-xl border border-white/20 bg-white/7 p-5"><div className="text-[#b6dcd8]"><Icon name={icon} /></div><h3 className="mt-3 font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-[#e1f1ef]">{description}</p></article>)}</div>
      </div></section>

      <section id="about" className="py-16 sm:py-22"><div className={wrap}><div className="grid gap-8 md:grid-cols-2 md:items-center"><div className="relative aspect-[1.55] overflow-hidden rounded-2xl bg-paper"><Photo name="listing-3" alt="Sunlit living room with a view over Gurugram" /></div>
        <div><SectionTitle label="ABOUT US" title="Real estate, built on relationships.">First Key Estate started with a simple idea: buying, selling, or renting should feel clear, not complicated. Our Gurugram team brings local knowledge and honest advice to every conversation.</SectionTitle><dl className="mt-5 grid gap-4 sm:grid-cols-2"><div><dt className="font-bold text-brand">Our mission</dt><dd className="mt-1 text-sm leading-6 text-brown">Help clients make informed decisions about where they live and invest.</dd></div><div><dt className="font-bold text-brand">Our vision</dt><dd className="mt-1 text-sm leading-6 text-brown">Make transparency the standard for real estate in Gurugram.</dd></div></dl></div></div>
        <h3 className="mt-12 mb-5 text-2xl font-bold tracking-tight">Meet the team</h3><div className="grid gap-4 sm:grid-cols-3">{[['Priya Malhotra', 'Founder & Principal Advisor'], ['Arjun Sethi', 'Head of Residential Sales'], ['Meera Rao', 'Client & Investment Advisor']].map(([name, role], i) => <article key={name} className="overflow-hidden rounded-xl border border-[#e9e5e2]"><div className="relative aspect-[1.65] bg-paper"><Photo name={`team-${i + 1}`} alt="" className="object-top" /></div><div className="p-4"><h4 className="font-bold">{name}</h4><p className="mt-0.5 text-sm text-brown">{role}</p></div></article>)}</div>
      </div></section>
      <Reviews />
      <section id="blog" className="py-16 sm:py-22"><div className={wrap}><SectionTitle label="MARKET INSIGHTS" title="The First Key Journal">Useful advice for buying, renting, and investing in Gurugram.</SectionTitle>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{articles.map(article => <article key={article.title} className="overflow-hidden rounded-xl border border-[#e9e5e2]"><div className="relative aspect-[1.8] bg-paper"><Photo name={article.image} alt="" /></div><div className="p-5"><p className="text-xs font-bold tracking-wide text-brand">{article.category} <span className="font-medium text-brown">· {article.time}</span></p><h3 className="mt-2 text-xl font-bold tracking-tight">{article.title}</h3><Modal label={article.title} trigger={open => <button className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline" onClick={open} aria-label={`Read article: ${article.title}`}>Read Article <Icon name="arrow" size={17} /></button>}><p className="leading-7 text-brown">{article.intro}</p><p className="mt-4 leading-7 text-brown">{article.detail}</p></Modal></div></article>)}</div>
      </div></section>

      <section id="contact" className="bg-paper py-16 sm:py-22"><div className={`${wrap} grid gap-8 lg:grid-cols-2`}><div><SectionTitle label="CONTACT US" title="Let’s talk about your next move.">Share what you’re looking for or get in touch to ask a question.</SectionTitle><address className="mt-5 mb-5 flex flex-col items-start gap-1 text-sm text-brown not-italic"><p className="flex items-center gap-2"><Icon name="pin" size={18} />{address}</p><a className="inline-flex min-h-11 items-center gap-2 hover:underline" href={call}><Icon name="phone" size={18} />{phone}</a><a className="inline-flex min-h-11 items-center gap-2 hover:underline" href={`https://${website}`}><Icon name="external" size={18} />{website}</a><a className={outline} href={whatsapp} target="_blank" rel="noreferrer"><Icon name="chat" size={18} /> WhatsApp</a></address><MapFrame /></div><div className="self-start rounded-2xl border border-mist bg-white p-6 shadow-sm sm:p-8"><h3 className="mb-5 text-2xl font-bold tracking-tight">Send us an enquiry</h3><LeadForm /></div></div></section>
    </main>
    <Footer /><WhatsApp />
  </>
}
