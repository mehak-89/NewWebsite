'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
import { properties } from './estate-data'

export async function submitEstateForm(_: { ok: boolean; message: string }, form: FormData) {
  const text = (key: string) => {
    const value = form.get(key)
    return typeof value === 'string' ? value.trim() : ''
  }
  const intent = text('intent')
  const email = text('email').toLowerCase()
  const name = text('name'), phone = text('phone'), message = text('message')
  const slug = text('property')
  const property = properties.find(item => item.slug === slug)
  const fail = (message: string) => ({ ok: false, message })
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Enter a valid email address.')
  if (intent !== 'newsletter') {
    if (intent !== 'contact' && intent !== 'sell' && intent !== 'visit' && intent !== 'property') return fail('Choose a valid enquiry type.')
    if (name.length < 2 || name.length > 100) return fail('Enter your name (2–100 characters).')
    if (!/^\+?[\d ().-]{7,25}$/.test(phone) || phone.replace(/\D/g, '').length < 7) return fail('Enter a valid phone number.')
    if (message.length < 5 || message.length > 2000) return fail('Enter a message of 5–2,000 characters.')
    if ((slug && !property) || (intent === 'property' && !property)) return fail('Select a valid property.')
  }
  try {
    const payload = await getPayload({ config })
    const access = { overrideAccess: false as const, context: { estateForm: true } }
    if (intent === 'newsletter') {
      await payload.create({ ...access, collection: 'estate-subscribers', data: { email } })
      return { ok: true, message: 'Thanks! Your newsletter signup has been received.' }
    }
    await payload.create({ ...access, collection: 'estate-enquiries', data: { intent, name, phone, email, message, property: property?.title } })
    return { ok: true, message: intent === 'visit' ? 'Visit request received. Our team will contact you to confirm a time.' : 'Thanks for reaching out. Our team will be in touch.' }
  } catch {
    return fail(intent === 'newsletter' ? 'We couldn’t save this signup. It may already be on the list.' : 'We couldn’t save your enquiry. Please try again or call us.')
  }
}
