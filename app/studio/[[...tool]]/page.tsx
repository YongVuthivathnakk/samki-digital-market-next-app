/**
 * Sanity Studio – embedded via Next.js catch-all route.
 * Custom emerald theme applied through CSS custom properties.
 */

import { NextStudio } from 'next-sanity/studio'
import config from '../../../sanity.config'

export const dynamic = 'force-static'

export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  return (
    <>
      <style>{`
        /* ── Samki Studio · Emerald Theme ── */
        :root {
          --samki-accent: #059669;
          --samki-accent-light: #d1fae5;
          --samki-accent-dark: #047857;
          --card-focus-ring-color: var(--samki-accent);
        }

        /* Navbar accent stripe */
        [data-ui="Navbar"] {
          border-bottom: 2px solid var(--samki-accent) !important;
        }

        /* Primary buttons */
        [data-ui="Button"][data-tone="primary"] {
          --card-fg-color: white;
          --card-bg-color: var(--samki-accent);
          --card-border-color: var(--samki-accent);
        }
        [data-ui="Button"][data-tone="primary"]:hover {
          --card-bg-color: var(--samki-accent-dark);
        }

        /* Active sidebar item */
        [data-ui="TreeItem"][aria-selected="true"],
        [data-ui="MenuItem"][data-selected] {
          --card-fg-color: var(--samki-accent-dark);
        }
        [data-ui="TreeItem"][aria-selected="true"]::before {
          background-color: var(--samki-accent) !important;
        }

        /* Tabs */
        [data-ui="Tab"][aria-selected="true"] {
          --card-fg-color: var(--samki-accent-dark);
        }
        [data-ui="TabList"] [data-ui="Tab"][aria-selected="true"]::after {
          background-color: var(--samki-accent) !important;
        }

        /* Positive tone badges */
        [data-ui="Badge"][data-tone="positive"],
        [data-ui="Inline"][data-tone="positive"] {
          --card-badge-fg-color: var(--samki-accent-dark);
          --card-badge-bg-color: var(--samki-accent-light);
        }

        /* Focus ring */
        [data-ui] :focus-visible {
          --card-focus-ring-color: var(--samki-accent);
        }

        /* Switch active */
        [data-ui="Switch"][data-tone="primary"][aria-checked="true"] {
          --switch-bg-color: var(--samki-accent);
        }

        /* Spinner */
        [data-ui="Spinner"] circle {
          stroke: var(--samki-accent);
        }
      `}</style>
      <NextStudio config={config} />
    </>
  )
}
