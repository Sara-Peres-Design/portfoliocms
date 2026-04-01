import { defineType, defineField } from 'sanity'

export const identidadeVisual = defineType({
  name: 'identidadeVisual',
  title: 'Identidade Visual',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Título do Projeto', type: 'string' }),
    defineField({ name: 'tag', title: 'Tag (ex: ✦ Identidade Visual · 2025)', type: 'string' }),
    defineField({ name: 'brief', title: 'Descrição breve', type: 'text', rows: 3 }),
    defineField({
      name: 'attributes',
      title: 'Atributos / Palavras-chave',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Ex: Velocidade, Energia, Sustentabilidade',
    }),
    defineField({ name: 'coverImage', title: 'Imagem de Capa', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'gallery',
      title: 'Galeria de Imagens',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'image', title: 'Imagem', type: 'image', options: { hotspot: true } },
            { name: 'caption', title: 'Legenda', type: 'string' },
            {
              name: 'layout',
              title: 'Layout',
              type: 'string',
              options: {
                list: [
                  { title: '⬜ Normal (entra no grid)', value: 'normal' },
                  { title: '🔲 Largura total (ocupa a linha inteira)', value: 'full' },
                ],
                layout: 'radio',
              },
              initialValue: 'normal',
            },
          ],
          preview: {
            select: { media: 'image', title: 'caption', subtitle: 'layout' },
          },
        },
      ],
    }),
    defineField({ name: 'conceptLabel', title: 'Label do Conceito', type: 'string', description: 'Ex: Conceito, ou Conceito — Event Horizon' }),
    defineField({ name: 'conceptText', title: 'Texto do Conceito', type: 'text', rows: 4 }),
    defineField({ name: 'processText', title: 'Texto do Processo', type: 'text', rows: 4 }),
    defineField({
      name: 'colors',
      title: 'Paleta de Cores',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'hex', title: 'Cor (hex)', type: 'string', description: 'Ex: #FAC709' },
          ],
          preview: { select: { title: 'hex' } },
        },
      ],
    }),
    defineField({ name: 'order', title: 'Ordem de exibição', type: 'number' }),
  ],
  orderings: [{ title: 'Ordem', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'title', subtitle: 'tag', media: 'coverImage' },
  },
})
