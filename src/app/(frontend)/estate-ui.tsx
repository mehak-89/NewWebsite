'use client'

import Image from 'next/image'
import { useActionState, useRef, useState, type ReactNode } from 'react'
import { address, call, estateImg, nav, phone, whatsapp } from './estate-data'
import { submitEstateForm } from './estate-actions'

const icons: Record<string, string> = {
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  home: 'm3 10 9-7 9 7v10h-6v-6H9v6H3z', building: 'M4 21V5l10-3v19m0-13h6v13M2 21h20M8 8h2m-2 4h2m-2 4h2m7-4h1m-1 4h1',
  key: 'M14 3a6 6 0 0 0-5.7 7.9L3 16v5h5v-3h3v-3l1.3-1.3A6 6 0 1 0 14 3Zm2 5h.01',
  wallet: 'M20 7V5H5a2 2 0 0 0 0 4h15v11H5a2 2 0 0 1-2-2V7m17 5h-5v5h5m-3-2.5h.01',
  search: 'M16.5 16.5 21 21M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4m-7 9 2 2 4-4',
  arrow: 'M4 12h15m-6-6 6 6-6 6', left: 'M20 12H5m6 6-6-6 6-6', down: 'm6 9 6 6 6-6',
  external: 'M6 18 18 6M8 6h10v10', menu: 'M3 6h18M3 12h18M3 18h18', close: 'm6 6 12 12M18 6 6 18',
  bed: 'M3 17V8h7v5m11 4v-5h-9a2 2 0 0 0-2 2v3M3 17h18M3 17v3m18-3v3', bath: 'M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3Zm3 7-1 2m13-2 1 2M6 12V6a3 3 0 0 1 6 0v1',
  area: 'M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5M8 16l8-8', heart: 'M20.5 5a5 5 0 0 0-7 0L12 6.5 10.5 5a5 5 0 0 0-7 7L12 21l8.5-9a5 5 0 0 0 0-7Z',
  tag: 'M3 4h8l10 10-7 7L3 10V4Zm4 4h.01', trend: 'm3 17 6-6 4 4 8-9m-6 0h6v6',
  document: 'M5 3h9l5 5v13H5V3Zm9 0v5h5M8 12h8m-8 4h8',
  shield: 'm12 22 5-3a8 8 0 0 0 4-7V5l-9-3-9 3v7a8 8 0 0 0 4 7l5 3Zm-4-10 3 3 5-6',
  check: 'm5 12 4 4L19 6', people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-6-8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8',
  chat: 'M20.5 16a9 9 0 1 0-4 4l4.5 1-1-4.5Z M9 7l-1 1c-1 2 3 7 6 8l2-1-2-2-1 1c-2-1-3-2-4-4l1-1Z',
  phone: 'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9h.01',
  facebook: 'M14 21v-8h3l.5-4H14V7c0-1.2.5-2 2-2h2V2h-3a5 5 0 0 0-5 5v2H7v4h3v8',
  linkedin: 'M5 9v11M5 4h.01M10 20V9m0 4a4 4 0 0 1 8 0v7',
}
export function Icon({ name, size = 20, filled = false }: { name: string; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name] ?? icons.check} /></svg>
}

export const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
export const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#96331c] disabled:cursor-wait disabled:opacity-70'
export const input = 'mt-1.5 min-h-11 w-full rounded-lg border border-[#d9d5d1] bg-white px-3 py-2.5 text-sm text-ink'
export const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#c7d6d7] bg-white px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-[#edf5f4]'

export function Photo({ name, alt, className = '', sizes = '(max-width: 768px) 100vw, 33vw', priority = false }: { name: string; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="absolute inset-0 grid place-content-center bg-[#e3ecea] px-4 text-center text-sm font-medium text-deep">{alt || 'Image unavailable'}</span> : <Image src={estateImg(name)} alt={alt} fill sizes={sizes} preload={priority} onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

export function Logo({ light = false }: { light?: boolean }) {
  return <a href="/#home" className="flex min-h-11 shrink-0 items-center" aria-label="First Key Estate home"><Image src={estateImg('logo')} width={550} height={246} alt="First Key Estate" className={`h-auto w-[96px] sm:w-[126px] ${light ? '' : 'brightness-0'}`} /></a>
}

export function Modal({ label, trigger, children }: { label: string; trigger: (open: () => void) => ReactNode; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <>{trigger(() => dialog.current?.showModal())}<dialog ref={dialog} aria-label={label} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl bg-white p-6 text-ink shadow-xl backdrop:bg-deep/75 sm:p-8">
    <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-2xl font-bold">{label}</h2><button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-full bg-paper"><Icon name="close" /></button></div>{children}</dialog></>
}

export function Header({ home = false }: { home?: boolean }) {
  const [menu, setMenu] = useState(false)
  const [current, setCurrent] = useState('Home')
  return <header className="sticky top-0 z-30 border-b border-[#efedeb] bg-white">
    <div className={`${wrap} flex h-[76px] items-center justify-between gap-2 sm:gap-4`}>
      <Logo />
      <nav aria-label="Main navigation" className={`${menu ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-mist bg-white px-5 py-3 shadow-sm md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:p-0 md:shadow-none lg:gap-8`}>
        {nav.map(item => <a key={item} href={`${home ? '' : '/'}#${item.toLowerCase()}`} onClick={() => { setMenu(false); setCurrent(item) }} aria-current={home && current === item ? 'location' : undefined} className={`inline-flex min-h-11 items-center text-sm font-semibold transition hover:text-brand ${home && current === item ? 'text-brand' : 'text-brown'}`}>{item}</a>)}
      </nav>
      <div className="flex items-center gap-1.5"><Modal label="Book a Visit" trigger={open => <button onClick={open} className={`${button} gap-1.5 px-2.5 whitespace-nowrap sm:gap-2 sm:px-5`}><Icon name="calendar" size={17} /> Book a Visit</button>}><p className="mb-4 text-sm leading-relaxed text-brown">Tell us which property you’d like to see and when you’re available.</p><LeadForm intent="visit" /></Modal>
      <button type="button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} className="grid size-11 shrink-0 place-items-center rounded-lg text-deep hover:bg-paper md:hidden"><Icon name={menu ? 'close' : 'menu'} /></button></div>
    </div>
  </header>
}

export function LeadForm({ intent = 'contact', property }: { intent?: string; property?: string }) {
  const [state, action, pending] = useActionState(submitEstateForm, { ok: false, message: '' })
  return <form action={action} className="grid gap-4 text-sm font-medium">
    <input type="hidden" name="intent" value={intent} />{property && <input type="hidden" name="property" value={property} />}
    <label>Full name<input className={input} name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your name" /></label>
    <div className="grid gap-4 sm:grid-cols-2"><label>Phone<input className={input} name="phone" type="tel" required minLength={7} maxLength={25} autoComplete="tel" placeholder="+91" /></label><label>Email<input className={input} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></label></div>
    <label>Message<textarea className={`${input} min-h-24 resize-y`} name="message" required minLength={5} maxLength={2000} placeholder={intent === 'visit' ? 'Property and preferred visit date' : 'How can we help?'} /></label>
    <button disabled={pending} className={`${button} justify-self-start`}>{pending ? 'Sending…' : intent === 'visit' ? 'Request a Visit' : 'Send Enquiry'}<Icon name="arrow" size={17} /></button>
    {state.message && <p role="status" className={state.ok ? 'text-brand' : 'text-action'}>{state.message}</p>}
  </form>
}

export function MapFrame({ location = address }: { location?: string }) {
  const query = encodeURIComponent(location)
  return <div><iframe title={`Google Map of ${location}`} src={`https://maps.google.com/maps?q=${query}&z=14&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full rounded-xl border border-mist bg-paper" /><a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand">Open in Google Maps <Icon name="external" size={16} /></a></div>
}

export function WhatsApp() {
  return <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed right-5 bottom-5 z-20 grid size-13 place-items-center rounded-full bg-[#137e51] text-white shadow-[0_5px_22px_#123b4144] transition hover:bg-[#0e6240] sm:right-7 sm:bottom-7"><Icon name="chat" size={27} /></a>
}

export function Footer() {
  const [state, action, pending] = useActionState(submitEstateForm, { ok: false, message: '' })
  return <footer className="bg-brown text-white"><div className={wrap}>
    <div className="grid gap-9 py-12 md:grid-cols-[1.15fr_.8fr_1.2fr] md:py-16">
      <div><Logo light /><p className="mt-4 max-w-xs text-sm leading-6 text-[#f5efeb]">Local knowledge and honest advice for your next move in Gurugram.</p><div className="mt-3 flex gap-2">{[['Instagram', 'https://www.instagram.com/'], ['Facebook', 'https://www.facebook.com/'], ['LinkedIn', 'https://www.linkedin.com/']].map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="grid size-11 place-items-center rounded-full border border-white/55 hover:bg-white/15"><Icon name={name.toLowerCase()} size={18} /></a>)}</div></div>
      <div><h2 className="mb-2 text-base font-bold">Quick links</h2><div className="grid grid-cols-2 gap-x-5">{nav.map(item => <a key={item} className="flex min-h-11 items-center text-sm hover:underline" href={`/#${item.toLowerCase()}`}>{item}</a>)}</div><a className="inline-flex min-h-11 items-center text-sm hover:underline" href={call}>{phone}</a></div>
      <div><h2 className="mb-2 text-base font-bold">Stay in the know</h2><p className="text-sm leading-6 text-[#f5efeb]">Property updates and practical market insights.</p>
        <form action={action} className="mt-4 flex flex-wrap gap-2"><input type="hidden" name="intent" value="newsletter" /><input aria-label="Newsletter email" name="email" type="email" maxLength={254} required className="min-h-11 min-w-0 flex-1 rounded-lg bg-white px-3 text-sm text-ink" placeholder="Your email address" /><button disabled={pending} className={button}>{pending ? 'Saving…' : 'Subscribe'}</button></form>
        {state.message && <p role="status" className="mt-2 text-sm">{state.message}</p>}
      </div></div>
    <div className="flex flex-wrap justify-between gap-3 border-t border-white/30 py-6 pr-12 text-sm text-[#f5efeb]"><p>© {new Date().getFullYear()} First Key Estate. All rights reserved.</p><p>Gurugram, Haryana</p></div>
  </div></footer>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2.5 text-xs font-bold tracking-[.16em] text-brand uppercase"><span className="h-0.5 w-6 bg-accent" />{children}</p>
}
