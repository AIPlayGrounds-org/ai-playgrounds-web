import type { GlobalConfig } from 'payload'
import { revalidateLanding } from '../hooks/revalidate-landing'

export const UmbralGlobal: GlobalConfig = {
  slug: 'umbral',
  label: 'Umbral',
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
      name: 'eslogan',
      type: 'text',
      localized: true,
      admin: { description: 'Inspirational slogan below title' },
    },
    {
      name: 'descripcionHtml',
      type: 'textarea',
      localized: true,
      admin: { description: 'Description supporting <em> and <strong> HTML tags (rendered via HtmlSnippet)' },
    },
    {
      name: 'caracteristicas',
      type: 'array',
      label: 'Features',
      admin: { description: 'Umbral feature list items' },
      fields: [
        { name: 'icono', type: 'text', admin: { description: 'Emoji icon' } },
        { name: 'titulo', type: 'text', localized: true, required: true },
        { name: 'descripcion', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'mockupUi',
      type: 'group',
      label: 'UI Mockup',
      fields: [
        { name: 'tipo', type: 'text' },
        { name: 'urlBarra', type: 'text' },
        { name: 'cabeceraPortafolio', type: 'text', localized: true },
        { name: 'cohorte', type: 'text', localized: true },
        { name: 'etiquetaFundamentos', type: 'text', localized: true },
        {
          name: 'proyecto1',
          type: 'group',
          fields: [
            { name: 'nombre', type: 'text', localized: true },
            { name: 'estado', type: 'text', localized: true },
            {
              name: 'etiquetas',
              type: 'array',
              fields: [{ name: 'nombre', type: 'text', localized: true }],
            },
            { name: 'porcentaje', type: 'text' },
          ],
        },
        {
          name: 'proyecto2',
          type: 'group',
          fields: [
            { name: 'nombre', type: 'text', localized: true },
            { name: 'estado', type: 'text', localized: true },
            {
              name: 'etiquetas',
              type: 'array',
              fields: [{ name: 'nombre', type: 'text', localized: true }],
            },
            { name: 'porcentaje', type: 'text' },
          ],
        },
        {
          name: 'miniEstadisticas',
          type: 'group',
          fields: [
            {
              name: 'etiquetas',
              type: 'array',
              fields: [{ name: 'nombre', type: 'text', localized: true }],
            },
            { name: 'nota', type: 'text', localized: true },
          ],
        },
      ],
    },
  ],
}
