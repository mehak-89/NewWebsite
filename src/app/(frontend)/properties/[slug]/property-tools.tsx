'use client'

import { useState } from 'react'
import { Icon, input, Photo } from '../../estate-ui'

export function Gallery({ image, title, type }: { image: string; title: string; type: string }) {
  const images = [{ name: image, label: `${title} · Listing image` }, ...(image === 'listing-3' || type === 'Plots' || type === 'Commercial' ? [] : [{ name: 'listing-3', label: 'Illustrative interior' }]), { name: 'hero', label: 'Architectural inspiration' }]
  const [index, setIndex] = useState(0)
  return <section aria-label="Property gallery">
    <div className="relative h-[min(56vw,490px)] min-h-52 overflow-hidden rounded-2xl bg-mist"><Photo key={images[index].name} name={images[index].name} alt={images[index].label} sizes="100vw" priority={index === 0} />
      <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">{[-1, 1].map(dir => <button key={dir} type="button" onClick={() => setIndex((index + dir + images.length) % images.length)} aria-label={dir < 0 ? 'Previous gallery image' : 'Next gallery image'} className="grid size-11 place-items-center rounded-full bg-white text-brand shadow-md hover:bg-paper"><Icon name={dir < 0 ? 'left' : 'arrow'} /></button>)}</div>
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-2">{images.map((item, i) => <button key={item.name} type="button" aria-pressed={i === index} aria-label={item.label} onClick={() => setIndex(i)} className={`relative h-13 w-20 overflow-hidden rounded-md border-2 sm:h-16 sm:w-24 ${index === i ? 'border-brand' : 'border-transparent'}`}><Photo name={item.name} alt="" sizes="96px" /></button>)}<p aria-live="polite" className="ml-1 text-sm text-brown">{index + 1} / {images.length} · {images[index].label}</p></div>
  </section>
}

export function LoanCalculator({ price }: { price: number }) {
  const [loan, setLoan] = useState(String(Math.round(price * .8)))
  const [rate, setRate] = useState('8.5')
  const [years, setYears] = useState('20')
  const principal = Number(loan), annual = Number(rate), term = Number(years), months = term * 12, monthly = annual / 1200
  const valid = Boolean(loan && rate && years) && principal > 0 && principal <= price && annual >= 0 && annual <= 35 && term >= 1 && term <= 40 && Number.isInteger(term)
  const emi = monthly === 0 ? principal / months : principal * monthly / (1 - (1 + monthly) ** -months)
  return <section className="rounded-2xl border border-mist bg-white p-6"><h2 className="text-2xl font-bold tracking-tight">EMI Calculator</h2><p className="mt-2 mb-4 text-sm text-brown">Estimate your monthly home loan payment.</p>
    <div className="grid gap-4 text-sm font-semibold sm:grid-cols-2">
      <label className="sm:col-span-2">Loan amount (₹)<input className={input} type="number" min="1" max={price} value={loan} onChange={e => setLoan(e.target.value)} /></label>
      <label>Annual interest (%)<input className={input} type="number" min="0" max="35" step=".1" value={rate} onChange={e => setRate(e.target.value)} /></label>
      <label>Tenure (years)<input className={input} type="number" min="1" max="40" value={years} onChange={e => setYears(e.target.value)} /></label>
    </div>
    <div className="mt-4 rounded-xl bg-[#eaf4f3] p-4 text-brand" aria-live="polite"><p className="text-sm font-semibold">Estimated monthly EMI</p><p className="mt-1 text-2xl font-bold">{valid ? `₹${Math.round(emi).toLocaleString('en-IN')}` : '—'}</p>{!valid && <p className="mt-2 text-sm">Enter a loan up to the property price, a rate of 0–35%, and a term of 1–40 years.</p>}</div>
    <p className="mt-3 text-sm text-brown">Illustrative estimate only. Fees and lender terms are not included.</p>
  </section>
}
