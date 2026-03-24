'use client'

import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {apiVersion, dataset, projectId} from './sanity/env'
import {schema} from './sanity/schemaTypes'
import {structure} from './sanity/structure'
import {StudioLogo} from './sanity/components/StudioLogo'

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  title: 'Samki Digital Market',
  schema,
  plugins: [
    structureTool({structure}),
    visionTool({defaultApiVersion: apiVersion}),
  ],
  studio: {
    components: {
      logo: StudioLogo,
    },
  },
})