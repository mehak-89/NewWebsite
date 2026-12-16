import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { properties, estateImg } from '../../estate-data'
import { Eyebrow, Footer, Header, Icon, LeadForm, MapFrame, WhatsApp, wrap } from '../../estate-ui'
import { Gallery, LoanCalculator } from './property-tools'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return properties.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const listing = properties.find(item => item.slug === slug)
  if (!listing) return {}
  const title = `${listing.title} | First Key Estate`
  return { title, description: listing.description, openGraph: { title, description: listing.description, images: [estateImg(listing.image)] } }
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params
  const listing = properties.find(item => item.slug === slug)
  if (!listing) notFound()
  return <><Header /><main className="bg-paper pb-16">
    <div className={`${wrap} pt-5 sm:pt-8`}>
      <Link href="/#properties" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:underline"><Icon name="left" size={18} /> Back to properties</Link>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>{listing.type} · {listing.intent === 'Buy' ? 'For Sale' : 'For Rent'}</Eyebrow><h1 className="mt-3 text-[clamp(2rem,5vw,3.7rem)] leading-none font-bold tracking-[-.055em]">{listing.title}</h1><p className="mt-3 flex items-center gap-2 text-sm text-brown"><Icon name="pin" size={18} />{listing.location}</p></div><p className="text-2xl font-bold text-brand sm:text-3xl">{listing.amount}</p></div>
      <Gallery image={listing.image} title={listing.title} type={listing.type} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="grid gap-6">
          <section className="rounded-2xl border border-mist bg-white p-6"><h2 className="text-2xl font-bold tracking-tight">About this property</h2><p className="mt-3 leading-7 text-brown">{listing.description}</p><div className="mt-5 flex flex-wrap gap-4 border-t border-mist pt-4 text-sm text-brand">{listing.beds && <span className="flex items-center gap-2"><Icon name="bed" />{listing.beds} bedrooms</span>}{listing.baths && <span className="flex items-center gap-2"><Icon name="bath" />{listing.baths} bathrooms</span>}<span className="flex items-center gap-2"><Icon name="area" />{listing.area}</span></div></section>
          <section className="rounded-2xl border border-mist bg-white p-6"><h2 className="mb-4 text-2xl font-bold tracking-tight">Amenities</h2><ul className="grid gap-3 sm:grid-cols-2">{listing.amenities.map(item => <li key={item} className="flex items-center gap-2 text-sm text-brown"><span className="text-brand"><Icon name="check" size={18} /></span>{item}</li>)}</ul></section>
          <section className="rounded-2xl border border-mist bg-white p-6"><h2 className="mb-3 text-2xl font-bold tracking-tight">Neighborhood</h2><MapFrame location={listing.location} /></section>
        </div>
        <div className="grid content-start gap-6">
          <section className="rounded-2xl border border-mist bg-white p-6"><h2 className="text-2xl font-bold tracking-tight">Enquire about this property</h2><p className="mt-2 mb-5 text-sm text-brown">Ask a question or request a viewing.</p><LeadForm intent="property" property={listing.slug} /></section>
          {listing.intent === 'Buy' && <LoanCalculator price={listing.price} />}
        </div>
      </div>
      <p className="mt-6 text-sm text-brown">This example listing uses illustrative imagery and pricing.</p>
    </div>
  </main><Footer /><WhatsApp /></>
}
