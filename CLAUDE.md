# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 1. Who I Am (Read This First)

My name is **Vaibhav Chhabra**. I'm an AI/ML engineer at Accenture in Bengaluru, but this website is **not** a technical portfolio — it's my corner of the internet. Think of it as a digital scrapbook: part blog, part travel journal, part music diary, with my technical work as just one chapter.

**My background (for content grounding):**
- B.Tech in Artificial Intelligence, IIT Hyderabad (2020–2024)
- Currently building production-grade AI systems: agentic workflows, RAG pipelines, LLM orchestration
- Side projects: AI Interview Prep Agent (LangGraph), Lip Reading CNN model
- Interned at TouchBase building semantic search APIs

**My world beyond code:**
- Travel & adventure — I explore places and collect experiences. The travel map section should feel like a living journal.
- Music — deeply personal. The Sonic Space section should feel intimate and curated, not like a Spotify widget slapped onto a page.
- I value depth over breadth. I'd rather one well-written journal entry than ten bullet points.

**Tone of voice for all copy:**
- Warm, first-person, conversational — like writing to a thoughtful friend
- Intellectually curious — not arrogant, but unafraid of ideas
- NOT corporate. NOT "results-driven professional." NOT resume-speak.
- Example of bad copy: "Experienced AI/ML engineer with a passion for innovation."
- Example of good copy: "I spend my days teaching machines to think, and my weekends reminding myself that some things are better left unoptimized."

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Mapping | react-simple-maps or Leaflet.js |
| Icons | Lucide React |
| Language | TypeScript throughout |

---

## 3. Design System

**Vibe:** Earthy, minimalist, grounded — like a well-designed travel journal or a Kinfolk magazine spread. Modern without being cold.

**Color Palette:**
```
Background:   #FAFAF9  (warm off-white, near-white stone)
Surface:      #F5F5F0  (soft beige for cards/sections)
Text primary: #1C1917  (deep charcoal)
Text muted:   #78716C  (warm stone-500)
Accent 1:     #5C8A5E  (muted sage green)
Accent 2:     #7C9CB8  (slate blue)
Accent 3:     #C4785A  (warm terracotta — use sparingly)
Border:       #E7E5E4  (stone-200)
```

**Typography:**
- Headings: Plus Jakarta Sans (or Outfit as fallback) — weight 500–600
- Body: Inter — weight 400, line-height 1.75
- No pure black text. No pure white backgrounds.

**Animation principles:**
- Fade-in + gentle upward translate (y: 20px → 0) on scroll entry. Duration ~0.5s, ease: easeOut.
- Subtle scale (1.0 → 1.02) on card hover. NO bouncy springs.
- Stagger children in grids (0.1s delay per item).
- Framer Motion variants — define them at the top of each component file.
- NEVER: jarring transitions, rotation effects, or parallax that causes layout shift.

---

## 4. Folder Structure

Follow this structure exactly:

```
src/
  app/
    layout.tsx          # Root layout with fonts + metadata
    page.tsx            # Home page — assembles all sections
    globals.css
  components/
    sections/
      Hero.tsx
      About.tsx
      TechCanvas.tsx
      AdventureMap.tsx
      SonicSpace.tsx
      Contact.tsx
    ui/
      ProjectCard.tsx
      MapPin.tsx
      SectionHeading.tsx
      TechTag.tsx
      Modal.tsx
      AudioCard.tsx
    layout/
      Navbar.tsx
      Footer.tsx
  hooks/
    useScrollAnimation.ts
    useMapModal.ts
  lib/
    data/
      projects.ts       # Static project data
      travel.ts         # Travel pins + journal entries
      music.ts          # Music data
    constants.ts
    utils.ts
  types/
    index.ts            # Shared TypeScript interfaces
```

---

## 5. Section-by-Section Spec

### A. Hero
- Headline (editable): *"Building digital worlds. Exploring the physical one."*
- Subtext (editable): A 1–2 line personal statement. Warm, not a job title.
- Visual: Minimalist. Clean center-aligned text with soft animated entrance. Optionally a subtle background texture or muted image.
- CTA: Scroll indicator (animated arrow), not a "Hire me" button.

### B. About Me
- ~3 short paragraphs. Narrative, not a list.
- Touch on: the engineering mind, the traveler's restlessness, the music lover's ear.
- Leave a `{/* TODO: personal photo */}` placeholder for a profile image.
- Do NOT list skills here. That belongs in TechCanvas.

### C. Technical Canvas (Projects)
- Grid of `ProjectCard` components.
- Each card: project name, 1-line description, tech stack tags (`TechTag`), GitHub icon link, optional live demo link.
- Seed data file at `src/lib/data/projects.ts` with these real projects:
  ```ts
  // AI Interview Preparation Agent — Python, LangGraph, LangChain, Redis, Streamlit — Feb 2025
  // Automated Lip Reading Module — Python, PyTorch, OpenCV — April 2023
  ```
- Add 1–2 placeholder project slots with `comingSoon: true` flag for future work.
- No "View All" button yet — keep it focused.

### D. Adventure Map (Travel Section)
- World/regional SVG map as centerpiece.
- Each visited location = a `MapPin` component (small dot or custom marker).
- Clicking a pin opens a `Modal` with:
  - Location name + country
  - A 2–3 sentence journal entry (placeholder text to fill in later)
  - A photo grid placeholder (2–4 images, `aspect-square`, object-cover)
- Seed `src/lib/data/travel.ts` with placeholder structure — I'll fill in real content:
  ```ts
  interface TravelPin {
    id: string;
    name: string;
    country: string;
    coordinates: [number, number]; // [lat, lng]
    journal: string;
    photos: string[]; // image paths or URLs
    visited: string; // e.g. "March 2024"
  }
  ```
- Mobile: map should be touch-friendly (pan/zoom if using Leaflet).

### E. Sonic Space (Music)
- Intentionally minimal — this section will evolve over time.
- Build with modularity in mind: a grid of `AudioCard` components.
- Each `AudioCard` has: album art placeholder, artist, track/album name, a short personal note ("why this matters to me").
- For now: static data. No Spotify API. Design it so an embed or player could be dropped in later.
- Seed `src/lib/data/music.ts` with empty structure — I'll fill real content.
- Vibe: feels like a personal mixtape description, not a chart.

### F. Contact & Connect
- Minimal form: name, email, message. No backend needed initially — use a `mailto:` action or a `TODO` comment for a service like Resend.
- Email: `vaibhav.chhabra7@gmail.com`
- Icon links row (use Lucide + simple SVGs):
  - GitHub, LinkedIn (professional)
  - Spotify, Instagram (personal/lifestyle) — placeholders, link `#` for now
- No "Let's collaborate" buzzword copy.

---

## 6. Reusable Components Spec

### `SectionHeading.tsx`
```tsx
// Props: title: string, subtitle?: string, align?: 'left' | 'center'
// Renders a small eyebrow label (muted, uppercase, tracking-wide) above the main heading
```

### `ProjectCard.tsx`
```tsx
// Props: name, description, tags: string[], githubUrl?, demoUrl?, comingSoon?: boolean
// Hover: subtle shadow lift + scale(1.01)
// Tags rendered as <TechTag> pill components
```

### `TechTag.tsx`
```tsx
// Props: label: string
// Minimal pill: stone-100 bg, stone-600 text, small font
```

### `MapPin.tsx`
```tsx
// Props: location: TravelPin, onClick: () => void
// Small pulsing dot on map. On hover: show location name tooltip.
```

### `Modal.tsx`
```tsx
// Generic modal. Props: isOpen, onClose, children
// Backdrop blur (subtle). Slide-in from bottom on mobile, fade+scale on desktop.
// Always include aria-modal, aria-labelledby, focus trap.
```

---

## 7. What NOT To Do

- ❌ Do NOT make it look like a resume. No "Experience" timeline, no skill bars/percentages.
- ❌ Do NOT use generic hero text like "Hi, I'm Vaibhav, a passionate developer."
- ❌ Do NOT use bright/saturated colors. All colors must match the earthy palette above.
- ❌ Do NOT add loaders, spinners, or complex state for static sections.
- ❌ Do NOT use default Tailwind blue (`blue-500`, etc.). Use the custom palette.
- ❌ Do NOT use bullet points in the About Me or Hero copy. Write in prose.
- ❌ Do NOT add a "Download CV" button. This is NOT a job-hunting page.
- ❌ Do NOT over-animate. If an animation draws attention to itself, remove it.

---

## 8. Accessibility & Quality Rules

- Semantic HTML: `<section>`, `<article>`, `<nav>`, `<main>`, `<header>`, `<footer>`
- All images: meaningful `alt` text (not "image" or "photo")
- All interactive elements: visible focus states, `aria-label` where icon-only
- Map pins: keyboard navigable, `role="button"`, `aria-label="Open [location] journal"`
- Color contrast: AA minimum for all text/background combinations
- Mobile-first Tailwind breakpoints. Test at 375px, 768px, 1280px.

---

## 9. Development Workflow Notes

- Start with global layout (fonts, colors, Navbar, Footer) before any sections.
- Build sections in order: Hero → About → TechCanvas → AdventureMap → SonicSpace → Contact.
- After each section: ensure mobile responsiveness before moving on.
- Use `// TODO:` comments generously for content placeholders (photos, journal text, real travel data).
- Keep `page.tsx` clean — just section imports. All logic inside components.
