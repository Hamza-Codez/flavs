# Build Instruction: "The Ambiance Tour" Section — Flavourz Lounge, Kamalia

> **For the coding agent:** This file is your single source of truth for building one section: a cinematic, scroll-revealed **Ambiance Tour** that sits **directly after the hero** on the homepage. Read the whole file before writing code. Do not invent new colors, fonts, or spacing scales — inherit them from the existing codebase. Where this doc gives a token name (e.g. `--gold`), map it to the project's real token and tell me what you mapped it to in your summary.

---

## 1. Intent & Emotion (read this first)

We are not building a "gallery." We are building a **walk through the place** — the kind that makes a visitor in another city feel the warmth of the green-lit facade, the hush of the velvet chairs, the steam off a cup of chai, and decide *I want to be there tonight*.

The feeling to engineer, in order, as the user scrolls:
1. **Arrival** — the glowing storefront at night. Anticipation.
2. **Stepping inside** — warm light, woven lamps, green velvet, calm.
3. **The table** — mojitos, snacks, the social moment.
4. **The food hero** — the tandoori platter. Desire.
5. **The quiet corners** — matcha, crispy bites, the courtyard chai under the umbrella.
6. **Invitation** — a closing line + CTA that converts the emotion into a visit.

Every animation choice serves *that emotional arc*. If an effect is "cool" but doesn't deepen the arc, cut it.

---

## 2. Stack & Constraints

- **Framework:** Next.js (App Router assumed; adapt if Pages Router). React Server Components are fine for markup, but the scroll-reveal logic must live in a **Client Component** (`"use client"`).
- **Styling:** Tailwind CSS, using the **existing config** — same colors, fonts, spacing. Do **not** add a new font import; reuse the project's display/serif font (the one used for "A Spacious Luxury Restaurant in Kamalia") and the body font.
- **No heavy libraries by default.** Use the native **IntersectionObserver** for reveals. Only reach for `framer-motion` if it is *already* a dependency — check `package.json` first. If present, you may use it for cleaner orchestration; if absent, do not install it.
- **Images:** Use `next/image` with `fill` + `sizes`, lazy by default, `priority` only on the first (arrival) image since it's near the fold.
- **Accessibility:** Respect `prefers-reduced-motion` — reveals become instant (opacity 1, no transform) when the user opts out. All images need meaningful `alt`. Section is keyboard-safe (no focus traps, CTA is a real link/button).

---

## 3. Theme Tokens (inherit, don't redefine)

Pull these from the existing codebase. Listed here with the *visual role* so you can find the right token:

| Role | Existing token (find & map) | Visual reference |
|---|---|---|
| Deep background (dark band) | the near-black used behind "OUR STORY" | `#0b0b0b`-ish |
| Gold / accent (headings, highlights) | the warm gold of "A Spacious Luxury Restaurant" | warm amber-gold |
| Warm light band background | a soft cream/off-white | matches interior wall tone |
| Body text on dark | existing muted light | — |
| Body text on light | existing dark ink | — |

> If a "warm light" background token does not exist, derive it as a **tint of the existing cream wall color** seen in the interior photos — do not pick an arbitrary white. Keep it warm, never clinical.

**Bands alternate:** dark → light → dark → light. The hero is dark, so the first ambiance band is **dark** (seamless handoff), then alternate.

---

## 4. Layout & Structure

Section wrapper: `<section id="ambiance" aria-label="A tour of Flavourz Lounge">`.

The section is a vertical stack of **6 "scenes."** Each scene is a full-width band, generously tall (min-height around `90vh` on desktop, auto/`min-h-[70vh]` on mobile so it never feels cramped). Within each scene: an **image** and a **caption block** (eyebrow + line + short prose). Alternate which side the image sits on (left/right) scene-to-scene for rhythm; stack vertically on mobile (image first, then text).

### Scene manifest (content is final — use exactly this copy)

Use the uploaded images. **Real source filenames are `ambi (1).png` … `ambi (7).png`.** Move them into `/public/ambiance/` and rename to the semantic names below (keep a copy of the mapping). Note: the thumbnail/numeric order is **not** the scene order — follow this table exactly.

| Scene | Source file | Rename to | Shows |
|---|---|---|---|
| 1 Arrival | `ambi (2).png` | `arrival-facade.png` | Green-lit FLAVOURZ CAFE storefront at night |
| 2 Step Inside | `ambi (1).png` | `interior-lamps.png` | Woven pendant lamps, green velvet chairs, brick warmth |
| 3 The Table | `ambi (3).png` | `the-table.png` | Mojitos + napkin glass, dining room behind |
| 4 The Signature | `ambi (4).png` | `signature-platter.png` | Tandoori platter under the FLAVOURZ sign |
| 5 Quiet Corners | `ambi (5).png` | `matcha-bites.png` | Iced matcha + crispy bites basket |
| 6 Under the Stars | `ambi (6).png` | `courtyard-chai.png` | Courtyard chai under the umbrella at night |

> `ambi (7).png` (wide interior — green chairs + blue alcove) is a **spare/alt**. Use it only if you want a 7th scene or to swap Scene 2. Not part of the core six.

**Scene 1 — Arrival** *(dark band)* — `arrival-facade.png`
- Eyebrow: `THE ARRIVAL`
- Headline: `Where the night glows green`
- Body: "Long before you taste a thing, the glow finds you — a warm doorway on a Kamalia evening, steps lit like a welcome."

**Scene 2 — Step Inside** *(light band)* — `interior-lamps.png`
- Eyebrow: `STEP INSIDE`
- Headline: `Chinioti warmth, lit softly`
- Body: "Hand-made floral velvet, traditional ceramic lamps, brick warmed to gold — the old city homes of Kamalia, reimagined for an evening out."

**Scene 3 — The Table** *(dark band)* — `the-table.png`
- Eyebrow: `THE TABLE`
- Headline: `Where the evening settles in`
- Body: "Cool mint, a bowl to share, conversation that loses track of time. This is the seat you'll keep coming back to."

**Scene 4 — The Hero Plate** *(light band — but consider a dark frame for this one, see §6)* — `signature-platter.png`
- Eyebrow: `THE SIGNATURE`
- Headline: `Fire, spice, and a little theatre`
- Body: "Our charcoal-kissed platter arrives loud and generous — the dish people drive in from across Toba Tek Singh for."

**Scene 5 — Quiet Corners** *(dark band)* — `matcha-bites.png`
- Eyebrow: `QUIET CORNERS`
- Headline: `Slower afternoons, smaller joys`
- Body: "An iced matcha, a basket of something crisp and golden — the kind of small order that turns an hour into an afternoon."

**Scene 6 — Under the Stars** *(light band) → flows into CTA* — `courtyard-chai.png`
- Eyebrow: `UNDER THE STARS`
- Headline: `End the night in the courtyard`
- Body: "Step out to the garden, cup of chai in hand, lights strung overhead. Tradition, the way it was meant to be tasted."

### Closing Invitation (the conversion beat)
Directly after Scene 6, a centered closing block (dark band, gold accent):
- Line (display font): `A blend of luxury, taste, culture, and flavourful delights.`
- CTA button (reuse existing button component/style): `Reserve your table` → link to the existing reservation/contact anchor or page.
- Secondary text link: `See the full menu` if a menu route exists.

---

## 5. The Scroll-Reveal Behavior (the cinematic part)

**Core mechanic:** each scene's image and text reveal as they enter the viewport.

- **Image reveal:** start at `opacity-0`, `scale-[1.04]`, slightly `translate-y-6`. On enter → `opacity-100`, `scale-100`, `translate-y-0`. Duration ~700–900ms, ease-out. The slight scale-down-to-rest reads as the image "settling," which feels filmic, not flashy.
- **Text reveal:** same fade, but **staggered ~150ms after** the image, and `translate-y-8 → 0`. Eyebrow → headline → body can each stagger by ~80ms for a refined cascade (use CSS `transition-delay` per child, or framer-motion `staggerChildren` if available).
- **Trigger:** IntersectionObserver, `threshold: 0.25`, `rootMargin: "0px 0px -10% 0px"` so it fires a touch before fully centered. **Reveal once** — unobserve after firing so it doesn't re-trigger on scroll-up (less gimmicky, more premium).
- **Optional depth (subtle, desktop only):** a gentle parallax where the image moves ~6–10% slower than scroll within its frame. Keep it *barely perceptible*. Disable on mobile and under reduced-motion. Do not parallax text.

**Implementation note:** Build one reusable `<RevealScene>` client component that takes `{ image, alt, eyebrow, headline, body, side, tone }` props and handles its own observer. The page just maps the scene manifest over it. This keeps it DRY and lets me reorder scenes by editing data, not markup.

### Reduced motion
Wrap all transforms/transitions behind a check: if `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, render everything in its final state with no transition. Test this — it's a real requirement, not a nicety.

---

## 6. Visual Craft Details (what makes it feel expensive)

- **Image framing:** rounded corners consistent with the existing card radius (match the rounded cards in the current "Our Story" thumbnails). Add a soft, warm shadow — not a hard drop shadow.
- **Gradient scrim on dark scenes:** overlay a subtle bottom-to-top dark gradient on photos in dark bands so white captions stay legible and the photo "melts" into the band. The hero already does this — match its treatment.
- **The hero plate (Scene 4):** even though it's a light band, consider framing the *photo* on a dark inset (like a plate on a dark table) to echo the original sign's black background and make the food pop. This one scene is allowed extra drama.
- **Typographic rhythm:** eyebrow = small, letter-spaced, uppercase, gold. Headline = the display/serif font, large, generous line-height. Body = body font, max-width ~`45ch` so lines never sprawl. Never let body text run full width.
- **Spacing:** let scenes *breathe*. Big vertical padding between bands. Emptiness is part of the luxury.
- **Band seams:** transition between dark and light bands with a soft edge — either a thin gold hairline rule, or a short gradient fade — never a hard, cheap line.

---

## 7. Performance

- `next/image` everywhere, correct `sizes` (e.g. `sizes="(max-width: 768px) 100vw, 50vw"`).
- Compress the PNGs; if the project tooling allows, convert to WebP/AVIF. The facade and platter are the heaviest — prioritize their optimization.
- Only Scene 1's image gets `priority`; the rest lazy-load — which also means reveals only ever fire for images the user actually reaches.
- No layout shift: every image container has an explicit aspect ratio.

---

## 8. Acceptance Checklist (definition of done)

- [ ] Section renders immediately after the hero, before the existing "Our Story."
- [ ] Six scenes in the exact order and copy from §4, image sides alternating, bands alternating dark/light starting dark.
- [ ] Scroll-reveal works: images settle, text staggers in, fires once, ~0.25 threshold.
- [ ] `prefers-reduced-motion` fully bypasses animation.
- [ ] Fully responsive: single column on mobile (image then text), two-column on desktop.
- [ ] All fonts, colors, radii, and button styles are inherited from the existing codebase — zero new design tokens introduced (or, if one warm-light tone was derived, it's documented).
- [ ] Closing invitation block + working CTA to reservation/contact.
- [ ] No CLS, images optimized, only first image `priority`.
- [ ] Lighthouse: no new accessibility regressions; all images have alt text.

---

## 9. What to report back to me

After building, tell me:
1. Which existing tokens/classes you mapped each role to (§3).
2. Whether `framer-motion` was already present and what you used.
3. Where you placed the files (component path + `/public/ambiance/` assets).
4. Any copy or image that didn't fit a slot, so I can adjust.

> Build the *feeling* first, the markup second. If a visitor doesn't quietly want a table by the time they reach the courtyard chai, the section isn't done — no matter how clean the code is.