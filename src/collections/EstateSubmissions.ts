import type { Access, CollectionConfig } from 'payload'

const staff: Access = ({ req }) => req.user?.collection === 'admins'
const submittedThroughForm: Access = ({ req }) => req.context.estateForm === true
const access = { create: submittedThroughForm, read: staff, update: staff, delete: staff }

export const Enquiries: CollectionConfig = {
  slug: 'estate-enquiries',
  admin: { group: 'First Key Estate', useAsTitle: 'name', defaultColumns: ['name', 'intent', 'property', 'createdAt'] },
  access,
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true, maxLength: 25, validate: (value: unknown) => typeof value === 'string' && /^\+?[\d ().-]{7,25}$/.test(value) && value.replace(/\D/g, '').length >= 7 ? true : 'Enter a valid phone number.' },
    { name: 'message', type: 'textarea', required: true, maxLength: 2000 },
    { name: 'intent', type: 'select', required: true, options: ['contact', 'visit', 'sell', 'property'] },
    { name: 'property', type: 'text', maxLength: 100 },
  ],
}

export const Subscribers: CollectionConfig = {
  slug: 'estate-subscribers',
  admin: { group: 'First Key Estate', useAsTitle: 'email' },
  access,
  fields: [{ name: 'email', type: 'email', required: true, unique: true }],
}
