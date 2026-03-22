import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

export default defineConfig({
  name: 'default',
  title: 'Sanity Studio',
  projectId: projectId || '',
  dataset: dataset || 'production',
  plugins: [structureTool()],
  schema: {
    types: [],
  },
})
