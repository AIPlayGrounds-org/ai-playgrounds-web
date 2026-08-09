import type { GlobalConfig } from 'payload'
import { revalidateLanding } from '../hooks/revalidate-landing'

export const EventsGlobal: GlobalConfig = {
  slug: 'events',
  label: 'Events',
  admin: { group: 'Landing Page' },
  hooks: { afterChange: [revalidateLanding] },
  fields: [
    {
      name: 'etiqueta',
      type: 'text',
      localized: true,
      required: true,
      admin: { description: 'Section kicker / badge' },
    },
    {
      name: 'titulo',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'subtitulo',
      type: 'text',
      localized: true,
    },
    {
      name: 'descripcion',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'estadisticas',
      type: 'array',
      label: 'Statistics',
      admin: { description: 'Event stats (e.g. "1,000+ signups")' },
      fields: [
        { name: 'valor', type: 'text', required: true, admin: { description: 'Number value (e.g. "1,000+")' } },
        { name: 'etiqueta', type: 'text', localized: true, required: true },
      ],
    },
    {
      name: 'tituloJurado',
      type: 'text',
      localized: true,
      admin: { description: 'Title for the jury section' },
    },
    {
      name: 'jurado',
      type: 'array',
      label: 'Jury',
      fields: [
        { name: 'nombre', type: 'text', localized: true, required: true },
        { name: 'rol', type: 'text', localized: true },
        { name: 'pais', type: 'text', localized: true },
      ],
    },
    {
      name: 'tituloSponsors',
      type: 'text',
      localized: true,
      admin: { description: 'Title for the sponsors section' },
    },
    {
      name: 'sponsors',
      type: 'array',
      label: 'Sponsors',
      fields: [
        { name: 'nombre', type: 'text', localized: true, required: true },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'CTA Button',
      fields: [
        { name: 'texto', type: 'text', localized: true, required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
