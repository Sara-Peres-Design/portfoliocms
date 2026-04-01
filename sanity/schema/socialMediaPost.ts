import { defineType, defineField } from 'sanity'

export const socialMediaPost = defineType({
  name: 'socialMediaPost',
  title: 'Post de Social Media',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Título', type: 'string' }),
    defineField({
      name: 'tagGroup',
      title: 'Categoria / Grupo',
      type: 'string',
      description: 'Ex: Tecnologia, Esporte, Corporativo — ou crie uma nova categoria digitando livremente',
    }),
    defineField({ name: 'client', title: 'Cliente (ex: Neetech, RMT Esportivo)', type: 'string' }),
    defineField({ name: 'image', title: 'Imagem do Post', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'portrait', title: 'Formato retrato (story 9:16)?', type: 'boolean' }),
    defineField({ name: 'description', title: 'Sobre o post', type: 'text', rows: 3 }),
    defineField({ name: 'process', title: 'Processo criativo', type: 'text', rows: 3 }),
    defineField({
      name: 'colors',
      title: 'Cores usadas (hex)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Ex: #0077B6',
    }),
    defineField({ name: 'order', title: 'Ordem dentro da categoria', type: 'number' }),
  ],
  orderings: [
    { title: 'Categoria + Ordem', name: 'groupOrder', by: [{ field: 'tagGroup', direction: 'asc' }, { field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'tagGroup', media: 'image' },
  },
})
