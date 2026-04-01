import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schema } from './sanity/schema'

export default defineConfig({
  name: 'portfolio-sara-peres',
  title: 'Portfolio Sara Peres',
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Conteúdo')
          .items([
            S.listItem()
              .title('Configurações do Site')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.documentTypeListItem('logo').title('Logofólio'),
            S.documentTypeListItem('identidadeVisual').title('Identidade Visual'),
            S.documentTypeListItem('socialMediaPost').title('Social Media'),
          ]),
    }),
    visionTool(),
  ],
  schema,
})
