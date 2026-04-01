import { defineType, defineField } from 'sanity'

export const logo = defineType({
  name: 'logo',
  title: 'Logo',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nome do projeto', type: 'string' }),
    defineField({ name: 'category', title: 'Categoria / Segmento', type: 'string', description: 'Ex: Gaming · Tech · Studio' }),
    defineField({ name: 'year', title: 'Ano', type: 'string' }),
    defineField({ name: 'image', title: 'Imagem do Logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'description', title: 'Descrição (aparece no hover)', type: 'text', rows: 3 }),
    defineField({
      name: 'glowColor',
      title: 'Cor do brilho (hover)',
      type: 'string',
      options: {
        list: [
          { title: 'Teal (verde)', value: 'glow-teal' },
          { title: 'Azul', value: 'glow-blue' },
          { title: 'Coral (vermelho)', value: 'glow-coral' },
          { title: 'Laranja', value: 'glow-orange' },
          { title: 'Ciano', value: 'glow-cyan' },
          { title: 'Âmbar', value: 'glow-amber' },
        ],
      },
    }),
    defineField({ name: 'order', title: 'Ordem de exibição', type: 'number' }),
  ],
  orderings: [{ title: 'Ordem', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'image' },
  },
})
