import type { GlobalConfig } from 'payload'
import { revalidateLanding } from '../hooks/revalidate-landing'

export const CommunityGlobal: GlobalConfig = {
  slug: 'community',
  label: 'Community',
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
      type: 'textarea',
      localized: true,
    },
    {
      name: 'redes',
      type: 'array',
      label: 'Social networks',
      admin: { description: 'Community social network cards' },
      fields: [
        { name: 'nombre', type: 'text', localized: true, required: true },
        { name: 'descripcionCorta', type: 'text', localized: true },
      ],
    },
  ],
}
