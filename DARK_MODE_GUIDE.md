# Dark Mode Implementation Guide

## Overview
The Samki Digital Market now has full dark mode and light mode support across all pages and components using `next-themes` and Tailwind CSS.

## Components & Features

### 1. Theme Provider (`app/landing-page/components/providers/ThemeProvider.tsx`)
- Wraps the entire app with `next-themes`
- Stores theme preference in localStorage (`samki-theme`)
- Automatically respects system theme preference
- Available themes: `light` and `dark`

### 2. Theme Toggle (`app/landing-page/components/ui/ThemeToggle.tsx`)
- Located in the Navbar
- Smooth animation between theme icons (Sun/Moon)
- One-click theme switching
- Accessible and keyboard-friendly

### 3. Color Scheme

#### Light Mode (Default)
- Background: `bg-white`
- Text: `text-zinc-900`
- Borders: `border-gray-100`
- Cards: `bg-white`

#### Dark Mode
- Background: `dark:bg-zinc-950`
- Text: `dark:text-zinc-100`
- Borders: `dark:border-zinc-800`
- Cards: `dark:bg-zinc-900`

### 4. Tailwind Dark Classes
All components use Tailwind's `dark:` prefix pattern:

```tsx
// Example
<div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
  Content
</div>
```

## Updated Pages & Sections

✅ **Add to Cart System** (`app/add-to-cart/`)
- Cart items, summary, and checkout
- Animated prices and buttons
- Product recommendations

✅ **Marketplace** (`app/marketplace/`)
- Product grid and filters
- Search functionality

✅ **About Page** (`app/about/`)
- Company information
- Mission and values

✅ **Landing Page** (`app/landing-page/`)
- Hero section
- Featured products
- Testimonials
- Trust section
- Footer

✅ **Navigation** (`app/landing-page/components/layout/Navbar.tsx`)
- Header with theme toggle
- Search bar
- Navigation links

## Using Dark Mode Classes

### Standard Pattern
```tsx
// Text colors
className="text-gray-900 dark:text-zinc-100"

// Background colors
className="bg-white dark:bg-zinc-900"

// Border colors
className="border-gray-100 dark:border-zinc-800"

// Hover states
className="hover:bg-gray-100 dark:hover:bg-zinc-800"
```

### Emerald Theme (Primary)
```tsx
// Primary actions
className="bg-emerald-600 dark:bg-emerald-700"
className="text-emerald-600 dark:text-emerald-500"
```

## CSS Variables
Custom dark mode support in `app/globals.css`:

```css
:root {
  /* Light mode variables */
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
}

.dark {
  /* Dark mode variables */
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
}
```

## Skeleton Loader Dark Mode
The skeleton shimmer animation automatically switches colors:
- Light: Gray gradient (`#f0f0f0` → `#e8e8e8`)
- Dark: Zinc gradient (`#27272a` → `#3f3f46`)

## How It Works

1. **Theme Provider** sets up next-themes in `app/layout.tsx`
2. **Theme Toggle** in Navbar allows users to switch modes
3. **Tailwind CSS** applies `dark:` prefixed styles when `.dark` class is on `<html>`
4. **localStorage** persists user's theme choice across sessions
5. **System Preference** is respected if no saved preference exists

## Testing Dark Mode

### Manual Testing
1. Click the Moon/Sun icon in the top navbar
2. Theme should switch instantly across all pages
3. Refresh the page - theme preference should persist
4. Open DevTools and check `localStorage.getItem('samki-theme')`

### Browser Testing
- Chrome DevTools → Rendering → Emulate CSS media feature `prefers-color-scheme`
- Firefox DevTools → Inspector → Inspect Element → Toggle `.dark` class

## Adding Dark Mode to New Components

When creating new components, always include dark mode classes:

```tsx
export function MyComponent() {
  return (
    <div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      <h1 className="text-lg font-bold text-gray-900 dark:text-zinc-100">Title</h1>
      <button className="bg-emerald-600 dark:bg-emerald-700 hover:bg-emerald-700 dark:hover:bg-emerald-800">
        Click me
      </button>
    </div>
  );
}
```

## Color Mapping Reference

| Element | Light | Dark |
|---------|-------|------|
| Background | `white` | `zinc-950` |
| Text | `zinc-900` | `zinc-100` |
| Borders | `gray-100` | `zinc-800` |
| Cards | `white` | `zinc-900` |
| Hover (light) | `gray-100` | `zinc-800` |
| Primary | `emerald-600` | `emerald-700` |
| Secondary | `gray-500` | `zinc-400` |
| Accents | `emerald-500` | `emerald-600` |

## Browser Support
- All modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Respects `prefers-color-scheme` media query

## Troubleshooting

### Dark mode not applying?
1. Ensure `suppressHydrationWarning` is in `<html>` tag
2. Check that ThemeProvider wraps the app
3. Verify the component uses `dark:` prefix classes

### Theme not persisting?
1. Check browser localStorage is enabled
2. Verify `storageKey="samki-theme"` in ThemeProvider
3. Check browser console for errors

### Animations not smooth?
1. Ensure Framer Motion is updated (`npm update framer-motion`)
2. Check that `.dark` class transitions are smooth
3. Verify no conflicting CSS rules
