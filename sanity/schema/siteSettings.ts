import { defineType, defineField } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configurações do Site',
  type: 'document',
  fields: [
    defineField({ name: 'bio1', title: 'Sobre mim — Parágrafo 1', type: 'text', rows: 4 }),
    defineField({ name: 'bio2', title: 'Sobre mim — Parágrafo 2', type: 'text', rows: 4 }),
    defineField({
      name: 'skills',
      title: 'Skills / Tags',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Ex: Identidade Visual, Logotipos, Branding...',
    }),
    defineField({ name: 'photo', title: 'Foto (seção Sobre)', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'tagline', title: 'Tagline (rodapé)', type: 'string' }),
    defineField({ name: 'email', title: 'E-mail', type: 'string' }),
    defineField({ name: 'phone', title: 'WhatsApp (somente números)', type: 'string', description: 'Ex: 5562995504704' }),
    defineField({ name: 'phoneDisplay', title: 'WhatsApp (exibição)', type: 'string', description: 'Ex: (62) 99550-4704' }),
    defineField({ name: 'location', title: 'Localização', type: 'string' }),
  ],
  preview: { select: { title: 'tagline' }, prepare: () => ({ title: 'Configurações do Site' }) },
})
