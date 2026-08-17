Build a premium, animated, scroll-driven personal portfolio site — pixel-intentional, not templated.

═══════════════════════════════════════
TECH / STACK
═══════════════════════════════════════
- React + TypeScript + Tailwind CSS + Vite
- Animation: Framer Motion (scroll-triggered reveals, parallax, staggered entrances)
- Icons: lucide-react (`Play`, `Menu`, `X`, `ArrowDown`, `ArrowUpRight`)
- Multi-section scrolling page (NOT single locked viewport) — each section is min-h-screen
- Root: `relative w-full bg-black text-white`
- Smooth scroll behavior: `scroll-smooth` on html, optional scroll-snap per section (`snap-y snap-mandatory`, each section `snap-start`)

═══════════════════════════════════════
FONTS (updated direction — serif italic accent + Inter)
═══════════════════════════════════════
Reference for hero styling: https://z2x3ho34o63o.space.minimax.io/ (Nasha.co) — informs type pairing and hero layout below, adapted to dark blue instead of maroon.

Load in <head>:

1) Inter (Google Fonts) — default for all body copy, nav, labels, services list, footer:
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">

2) A serif italic display face (e.g. "Playfair Display" or "Fraunces", italic weights) — for `.font-serif-accent`, used ONLY for her first name lead-in ("I'm") and other short accent/name moments:
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,400;1,500;1,600&display=swap" rel="stylesheet">

CSS:
- body { font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
- .font-serif-accent { font-family: 'Playfair Display', serif; font-style: italic; }

Where serif italic is used: the "I'm" lead-in above her name, her role/title line under her name, and optionally the section labels' lead word — everything else stays Inter. Do not use serif italic for body copy, nav links, or service list items.

Page title: "Sheena Laguerta - Operations Strategist & AI Systems Specialist"

═══════════════════════════════════════
GLOBAL ANIMATION LANGUAGE (premium + engaging, not gimmicky)
═══════════════════════════════════════
1. Scroll-triggered reveals: elements fade up (opacity 0→1, translateY 24px→0) as they enter viewport, using Framer Motion `whileInView` with `viewport={{ once: true, margin: "-100px" }}`
2. Stagger children within a section (0.08–0.12s delay steps) so groups (nav links, service list, phone frames) cascade in rather than popping simultaneously
3. Subtle parallax on hero photo (moves slower than scroll, ~0.3x speed) for depth
4. Cursor-aware micro-interactions: buttons/links get a soft scale (1.02) + opacity shift on hover, transition 200–300ms ease-out — nothing bouncy or elastic
5. iPhone mockups in the portfolio section: gentle scale-in (0.95→1) + fade as they enter view, staggered left-to-right across the 3 frames
6. Section transitions: no hard cuts — background stays consistent black, sections separated by generous vertical spacing (py-24 to py-32) rather than visible borders
7. A slim scroll-progress indicator (thin bar, top of viewport, white on black, width tracks scroll %) — optional but adds premium feel
8. Reduce motion respect: wrap all animation with a check for `prefers-reduced-motion` and fall back to instant appearance

═══════════════════════════════════════
LOGO
═══════════════════════════════════════
Reuse the geometric mark from the original spec (white, 28×28, viewBox 0 0 256 256) in the top-left navbar, or replace with a simple wordmark/initials treatment ("SL") in Inter if no custom logo exists yet — confirm with Sheena before finalizing.

═══════════════════════════════════════
NAVBAR (sticky across all sections)
═══════════════════════════════════════
Superseded by the pill-style nav described in the Hero section below — that pill nav should remain sticky/fixed as the user scrolls past the hero into later sections (transition from transparent-over-hero to backdrop-blur-md bg-[dark purple base]/60 once scrolled past Section 1).
Right mobile (<md): hamburger → fullscreen menu (same staggered-entrance pattern as original spec: overlay in the dark purple base color at /95 opacity, links fade+slide-up 100ms + i*60ms)

═══════════════════════════════════════
SECTION 1 — HERO (min-h-screen) — adapted from Nasha.co reference
═══════════════════════════════════════
Layout: relative min-h-screen, full-bleed photo, content overlaid — mirrors the reference's structure (nav top, name/title lower-left, blurb bottom-left, quote+CTA bottom-right), re-themed to the dark purple/near-black background with warm ambient glow (see Color Tokens).

Background: dark purple/near-black base color with the soft warm glow gradient bleeding from the corners (see Color Tokens section for exact treatment) — NOT a photo background — the portrait sits on top of it as a large foreground image, not a cover-image.

Photo of Sheena:
- Large, editorial-style portrait, positioned right-of-center to right edge, bleeding off the top/right/bottom edges like the reference (cropped tight, not a boxed headshot)
- IMPORTANT — blend into the galaxy background: the photo must NOT read as a hard rectangle sitting on top of the page. Apply a soft mask (CSS `mask-image`, radial gradient fading from opaque near the top-right where the photo bleeds off-frame, to fully transparent toward the bottom-left where it meets the page content) so the photo's edges dissolve into the animated nebula background behind it rather than showing a visible box edge. Since the photo's own baked-in background is already a similar dark near-black/purple, this mask makes the transition read as one continuous scene, not a pasted-on image. Both the natural and futuristic photo layers get the identical mask.
- Two images layered in the same position, same size, same crop: the natural photo (default/base state) and the futuristic silver/chrome photo (hover state)
- On hover (desktop) or tap (mobile, if hover isn't applicable): crossfade from the natural photo to the futuristic photo. Implementation: stack both images absolutely positioned in the same container, base photo at opacity-100, hover photo at opacity-0 by default; on `:hover` (or a toggled state on mobile), swap opacities with a `transition-opacity duration-500 ease-out`. Both images must be pixel-aligned (same crop/scale) since they were generated to match, so the swap reads as a costume change, not a jarring cut
- On mobile where there's no true hover, either trigger the swap on tap/press-and-hold, or skip the swap entirely and just show the natural photo as static — confirm with Sheena which she prefers
- Subtle parallax per animation language above (moves slightly slower than scroll) applies to whichever image is currently visible

Nav (pill-style, matching reference): centered floating pill, bg-white/10 backdrop-blur, rounded-full, px-2 py-2, links inside as individual items with the active/hover state as a slightly lighter pill behind the link. Logo/wordmark top-left, "Let's talk" solid pill button top-right (bg-white text-[dark purple base color], hover opacity 90%).

Name+tagline+body+CTAs block (LEFT) and headline block (RIGHT) sit in a shared row, POSITIONED AT THE PHOTO'S EYE LEVEL/SHOULDER, not at the bottom of the hero (moved up per Sheena's request). Implementation: position: absolute, top-[30%] md:top-[38%] (moved higher on mobile since the LEFT column got taller after stacking name+tagline+body+CTAs together — this gives it more room before running out of viewport height on short phone screens), left: 0, right: 0, with the section's normal px-6/px-14 padding reapplied on this absolute element (since it's no longer part of the flex flow that inherited padding). flex-col on mobile stacking top-to-bottom (gap-6, though this can tighten to gap-4 on mobile if still cramped), md:flex-row md:items-start md:justify-between on desktop so the two columns sit side by side. The LEFT column gets pl-5 md:pl-[80px] (20px on mobile, 80px on desktop — the 80px value was too aggressive on narrow screens and was made responsive) to match the reference's inset on desktop — the RIGHT column does not get this padding, it's right-aligned instead.

MOBILE-SPECIFIC ADJUSTMENTS (added after a mobile review flagged the hero as untested for small screens):
- Name "SHEENA": text-5xl on mobile (was text-6xl — too wide for narrow phones combined with the left padding), md:text-8xl on desktop
- "I'm" lead-in: text-2xl on mobile, md:text-5xl on desktop
- Body copy margins: mt-4 mb-4 on mobile, md:mt-5 md:mb-5 on desktop (tightened to conserve vertical space)
- CTA button gap: gap-2 on mobile, md:gap-3 on desktop
- If a real device test still shows the headline getting pushed too low or overlapping the Stats section on very short viewports (e.g. older small phones), the next lever to pull is reducing top-[30%] further on mobile, or shrinking the gap-6 between the two stacked columns.

IMPORTANT — layout history so this doesn't drift again: this went through three iterations. (1) name/tagline left + headline right, both at the bottom. (2) name/tagline+headline moved up to eye-level, body/CTAs stayed at the bottom. (3) body/CTAs briefly moved up to sit under the headline on the right — Sheena then corrected this: the body copy ("I help business owners...") and the two CTAs belong on the LEFT, directly under the tagline, not paired with the headline. There is NO separate bottom row — everything lives in this one eye-level row, split left/right as described below.

LEFT column (name, tagline, body copy, CTAs — all stacked together):
- Lead-in "I'm" in `.font-serif-accent` italic, text-4xl md:text-6xl, text-white/90
- Name "SHEENA" (or full name split across two lines like reference's "I'm / NASHA") in bold Inter, text-6xl md:text-8xl, tracking-tight, leading-[0.9]
- Tagline directly under name (this is FINAL confirmed copy from Sheena, not draft): small uppercase tracked Inter text (NOT serif italic, this is a category tag list not a role sentence), text-[11px] md:text-[13px] tracking-[0.15em] uppercase text-white/60, mt-4, whitespace-nowrap (MUST stay on one line, never wrap to two lines, confirmed by Sheena):
  "Virtual Assistance · Operations · Systems · AI"
- Body copy directly under the tagline (mt-5, mb-5, FINAL confirmed copy from Sheena): text-sm text-white/75 leading-relaxed, max-w-sm:
  "I help business owners streamline operations, solve workflow bottlenecks, and improve the way work gets done, combining hands-on support with better processes, smart systems, automation, and AI."
  (Note: Sheena's original wording used an em dash here — "gets done — combining" — this was changed to a comma per her standing content rule of never using em dashes. If she supplies more copy in the future, apply the same substitution automatically, don't ask each time.)
- TWO CTA buttons directly under the body copy (flex-wrap gap-3, left-aligned, NOT justify-end):
  1. Primary (gradient, dominant): "See how I can help →" — scrolls to the Footer/contact section
  2. Secondary (outlined ghost style, border-white/30): "View my work" — scrolls to Section 2 (Portfolio)

RIGHT column (headline ONLY, nothing else here): medium-weight Inter (font-medium, NOT bold), SENTENCE CASE not uppercase (all-caps read too generic/shouty against the rest of the site's editorial tone — this was corrected after Sheena flagged it), text-xl md:text-3xl, leading-tight, max-w-[380px], md:text-right. The phrase "better ways" is styled in `.font-serif-accent` italic (same treatment as the "I'm" lead-in) to tie it back into the site's typographic identity:
  "I don't just do the work.
  I find *better ways* to get it done." (asterisks mark the serif-italic span, not literal asterisks in the copy)

REMOVED per Sheena's request: the earlier closing line "From getting the work done to finding a better way to do it." is no longer part of the hero anywhere — don't add it back or invent a replacement.

Scroll cue: small, subtle, bottom-center or omitted — optional, confirm with Sheena.

═══════════════════════════════════════
SECTION 1.5 — PROOF STATS (new, sits directly after the hero)
═══════════════════════════════════════
Reference: a Design Rocket-style row of 3 animated stat cards on a near-black background.

Header (added per UX audit — every section needs one, this section originally shipped without it): pill label "Results" + heading "What that actually looks like", same centered eyebrow+heading pattern as every other section, max-w-3xl, mb-16.

Grid: grid grid-cols-1 sm:grid-cols-3 gap-4, max-w-3xl mx-auto, centered on the page.

Each card: bg-[#151018] border border-white/10 rounded-2xl p-6, text-align center.

Card 1 — Saved Overhead & Labor Cost:
- Small gradient arc gauge (SVG, purple-pink-orange gradient stroke), animates filling from 0 to 70% when scrolled into view (1.4s ease-out)
- Big number: 70%
- Caption: "For clients through AI-powered workflows and automated ops systems"

Card 2 — Average Response Lift:
- Small gradient line chart (SVG polyline trending up, same gradient), animates drawing left-to-right when scrolled into view (1.4s ease-out), with a small dot at the end point
- Big number: 32%
- Caption: "In client response times after automating inquiry handling"

Card 3 — Client Satisfaction:
- 5 gradient-filled stars (4 full + 1 dim/empty for the 4.8), each pops in with a staggered scale animation (100ms apart) when scrolled into view
- Big number: 4.8
- Caption: "Average client rating across website builds and automation projects"

All three cards animate independently the moment each one scrolls into view (not all at once), using the same viewport-triggered, once-only pattern as the rest of the site's scroll animations.


═══════════════════════════════════════
SECTION 2 — WEBSITES I'VE BUILT (min-h-screen, py-24 md:py-32)
═══════════════════════════════════════
Header is CENTERED (matches Design Rocket reference, not left-aligned):
Pill label: bg-white/10, rounded-full, small padding, text-xs → "Portfolio" — centered
Heading: text-3xl md:text-5xl font-bold, centered → "Sites I've designed and built"
Whole header block: text-align center, max-width ~720px, mx-auto

Grid: grid grid-cols-1 md:grid-cols-3 gap-10, max-width ~1320px, mx-auto (centered on the page, not left-aligned to the section padding) — sized generously so cards read clearly on desktop rather than looking small, auto-adjusts to a single column on mobile

3× wide "browser window" style cards — NOT iPhone frames (this replaces the earlier iPhone frame spec; Sheena confirmed switching to match the reference and Daryll's actual build):
- Card: rounded-xl border border-white/10, bg-[#151018], overflow-hidden
- Top chrome bar: flex row, 3 small dot circles (bg-white/20) on the left, a small number badge ("01", "02", "03") on the right
- Below the chrome bar: the site screenshot, aspect-video (16:10-ish), object-cover object-top, static image only — no click-through, no hover overlay on the image itself
- Card gets a hover lift (translateY(-8px)) with a soft purple-tinted shadow, transition 300ms
- Below each card: site name (text-sm font-medium) + one-line description (text-xs text-white/60), left-aligned under the card
- Entrance: staggered scale-in + fade as described in animation language, left card first

Placeholder note: needs the 3 actual website screenshots/URLs from Sheena before this section can be finalized.

═══════════════════════════════════════
SECTION 3 — AI REEL SAMPLES (min-h-screen, py-24 md:py-32)
═══════════════════════════════════════
Section label: "AI CONTENT" — same label style as Section 2
Section heading: "AI-generated video work"

Grid: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 column-gap-10 row-gap-16 md:column-gap-12 md:row-gap-20, max-width ~1300px, mx-auto, justify-items-center — 6 total reels now (was 3), wraps to 2 rows of 3 on desktop, 3 rows of 2 on tablet, 1 column on mobile. Generous row-gap so wrapped rows don't feel cramped against each other.

6× real iPhone frames (this is where the iPhone frame treatment lives now — moved from Portfolio to here, per Sheena's decision):
- Realistic device frame: rounded-[2.5rem], border-8 border-neutral-800, bg-black, notch/dynamic-island detail at top (absolute-positioned pill shape), subtle inner shadow
- Size: scales up meaningfully on desktop so it reads proportional to the rest of the page, not small/cramped — w-[240px] on mobile up through w-[360px] at lg breakpoint (240px → 280px → 320px → 360px across sm/md/lg)
- Aspect ratio 9:19.5 (matches the frame, not a plain 9:16 video box)
- Autoplay muted on scroll-into-view, exactly like a social feed — use Intersection Observer to call `.play()` when the card enters viewport (e.g. 50%+ visible) and `.pause()` when it leaves, `muted` and `playsInline` attributes required for autoplay to work across browsers
- Loop continuously while in view
- No play/pause controls needed — behavior is fully automatic on scroll
- Card gets a hover lift (translateY(-8px)) with a soft pink-tinted shadow, transition 300ms
- Caption under each: short label of what the reel is for (e.g. "Product promo" / "Social ad" / "Brand story")

Placeholder note: needs Sheena's actual AI-generated reel files/links.

═══════════════════════════════════════
SECTION 4 — SERVICES (min-h-screen or auto height, py-24)
═══════════════════════════════════════
(New section, not in original spec — recommended to round out the story before the footer/contact. Confirm with Sheena whether to include.)

Two-column layout:
Left: heading "What I do" + short framing line
Right: service list, each item shows a bold title plus a one-line outcome/detail underneath, staggered fade-in, hover translates slightly right (translateX(4px)):
  - AI Automation — "Workflows that run themselves, no manual follow-up needed"
  - Shopify Store Creation — "Full stores built and launched, not just templated"
  - Website Design & Development — "Built with AI, styled with intention"
  - Operations Systems & Strategy — "The backend structure most businesses skip"
  - AI Content Creation — "Video and graphics, produced in-house with AI tools"
  - Administrative & Client Ops Support — "The day-to-day, handled and organized"

═══════════════════════════════════════
SECTION 5 — EXPERIENCE (auto height, py-24 md:py-32)
═══════════════════════════════════════
Reference: Design Rocket's "What You'll Learn" timeline — pill label, big heading, ONE vertical gradient line (purple → pink → orange, top to bottom) with small gradient dot markers, no bordered boxes around entries.

Label: pill badge "Experience" — bg-white/10, rounded-full, small padding, text-xs
Heading: "Where I've worked" — bold, text-3xl md:text-5xl

LAYOUT — two columns, NOT stacked under each other: label+heading sit in a left column (fixed width ~340px on desktop), and the timeline sits in its own right-hand column. The gradient line must NOT be aligned directly under the heading, it lives in the separate right column. Stack to one column on mobile/tablet (label+heading above, timeline below).

Within the right column, a vertical timeline:
- One continuous gradient line running the full height on the left
- Each role: a small gradient dot marking its position on the line, then indented content — date range (small, muted) above, role title (bold, larger) below that, then a one-line description (company + what the role covered) below that
- Entries fade in with a slight left-to-right slide as each one scrolls into view, staggered ~100ms apart

Content (confirmed against her resume):
1. Jan 2025 – Present — "AI-Powered Executive Assistant" — Salinas Valley Dental Care, California — bookkeeping, AI content, and AI-driven web development
2. Jul 2024 – Jan 2025 — "Dental Admin Assistant" — Sound Dentistry, Washington — patient records, insurance verification, and scheduling
3. Aug 2021 – Mar 2025 — "Senior Admin & Social Media Assistant" — Amerigy Energy, Texas — recovered 80% of outstanding accounts receivable, AI content creation, and social media management
4. Jan 2020 – Aug 2021 — "Administration & Client Services" — Capitalwise Financial Services, Sydney, Australia — client file management, insurance coordination, and written client communications

This replaces any earlier bordered-card version of an Experience/timeline section — the visual language here (single gradient line, no boxes) is the one to build.

═══════════════════════════════════════
FOOTER / CONTACT (final section)
═══════════════════════════════════════
Simple, calm close — not another dense grid.
- "Have a system that needs building or a site that needs fixing?" + "Let's talk about it" link — GRADIENT text treatment (same purple-pink-orange gradient as buttons/stat numbers), underline appears on hover. Do NOT use red, that was a leftover inconsistency caught in the UX audit and corrected.
- Small stats line: "X websites built · Y+ years of experience" — confirm real numbers with Sheena, no income figures
- Social/portfolio links if desired (LinkedIn, portfolio drive link from resume)

═══════════════════════════════════════
POLISH PASS — hover states and gradient text
═══════════════════════════════════════
- Stat card numbers (70%, 32%, 4.8 in the Proof Stats section): gradient-filled text (same purple-pink-orange gradient), sized at 30-32px (bumped up from 28px per UX audit for stronger anchoring), not plain white — ties them visually to the CTA buttons and dot markers used elsewhere
- Portfolio cards (wide browser-window style): on hover, lift slightly (translateY(-8px)) with a soft purple-tinted shadow, transition 300ms
- Reel cards: on hover, lift slightly (translateY(-8px)) with a soft pink-tinted shadow, transition 300ms
- Services list items: on hover, nudge right slightly (translateX(4px)), transition 200ms
- Hero CTA ("See my work"): on hover, slight scale (1.03) plus the gradient's own soft drop-shadow — this is the PRIMARY call to action on the page
- Nav CTA ("Let's talk"): outlined/ghost style (border-white/30, transparent background), NOT solid white — this is the secondary, persistent action. On hover, slight scale (1.03) + subtle white/10 background fill. Two high-contrast solid buttons competing above the fold was flagged in the UX audit; the hero CTA should read as visually dominant, nav CTA as secondary.
- Keep easing consistent as easeOut across all of these, don't mix in bouncy/elastic easing anywhere on the site

═══════════════════════════════════════
CONTAINER WIDTH SYSTEM (standardized per UX audit — use these, don't reinvent per section)
═══════════════════════════════════════
- Text-only header blocks (eyebrow + heading + short line, centered): max-w-3xl — used by Portfolio, Reels, Stats section headers
- Multi-column content grids (Portfolio cards, Reels cards): max-w-[1300px] to max-w-[1320px]
- Two-column split layouts (Experience, Services): max-w-6xl on the outer grid
- Every section MUST have an eyebrow pill + heading in this same style — the Stats section originally shipped without one (an inconsistency caught in the UX audit), it now has "Results" / "What that actually looks like" matching every other section

═══════════════════════════════════════
GLOBAL BACKGROUND — ANIMATED GALAXY FIELD (applies to the entire site, not just the hero)
═══════════════════════════════════════
The dark purple/near-black base and warm purple-pink-orange glow (see Color Tokens) should NOT be a static hero-only treatment. It extends as a living, slowly moving galaxy backdrop behind every section of the site, so the whole scroll feels like one continuous space rather than separate colored blocks.

Layers, back to front:
1. Base: fixed-position dark purple/near-black gradient (position: fixed, so it doesn't scroll away — content scrolls on top of it)
2. Nebula glow: 2-3 large, very soft, blurred radial gradient blobs (purple, magenta, warm orange) positioned at different points off-frame, each slowly drifting in a large, slow, looping path (translate a few % over 20-40s, ease-in-out, infinite alternate) — barely perceptible motion, not obviously animated, just alive
3. Starfield: a scattered field of small white/light dots at varying sizes and opacities across the full background, some twinkling very subtly (opacity pulsing slowly, staggered per-star timing so it doesn't look uniform or mechanical)

Implementation approach: build this as one fixed full-viewport component (e.g. `<GalaxyBackground />`) rendered once at the root of the app, behind all section content (z-index below everything else). Sections themselves should have transparent backgrounds so the galaxy shows through consistently as the user scrolls.

Performance notes: keep the star count and blur sizes reasonable (test on a mid-range phone), respect `prefers-reduced-motion` by freezing all drift/twinkle animation for users who have that setting on, and avoid recalculating the starfield on every render — generate star positions once and keep them stable.

This is the same visual language as the hero glow already specified above — the hero doesn't get a special one-off background, it's just the front of this same continuous galaxy field.


- Page bg: dark purple/near-black base (e.g. #0D0710 or #120A16 — pick one final hex with Sheena)
- Ambient glow: soft radial gradients bleeding in from the corners/edges — purple → pink → warm orange (e.g. radial-gradient from a purple like #6B21A8 fading through pink/magenta into a soft orange like #F97316, all at low opacity, positioned bottom-left and/or top-right so it reads as ambient light, not a visible shape). Layer this as a background element behind the content, not a hard-edged blob.
- Primary text: #ffffff
- Muted: white/70, white/60, white/50, white/40
- Accent link: Tailwind red-500 → red-400 on hover (kept for "Schedule a call" per her existing brand rule) — confirm this still reads well against the new purple/glow background, or consider a warm accent (gold/amber/coral) that ties into the glow gradient
- Device frame (iPhone mockups): neutral-800 border, black screen bg — reads fine against the dark purple base
- No purple gradients used as flat card fills or boxed shapes — the glow must stay soft/ambient and full-bleed, not a bordered gradient card. No cream/light backgrounds, no card-with-shadow UI otherwise — stay flat and dark per brand direction

═══════════════════════════════════════
RESPONSIVE BEHAVIOR
═══════════════════════════════════════
- <md: single column throughout, hamburger nav, portfolio cards and reel cards stack vertically
- md+: 3-col grids activate, desktop nav links show
- lg+: hero text/photo split refines, larger type scale

═══════════════════════════════════════
GRADIENT ACCENT TREATMENT (applies to buttons, small icon badges, and bullet/checkmark dots)
═══════════════════════════════════════
Reference: a near-black site with purple-to-pink-to-orange gradient fills used on buttons, icon badges, and checkmarks (not just background glow, actual gradient-filled UI elements).

Use this gradient — `linear-gradient(135deg, #a855f7, #ec4899, #f97316)` — as a fill on:
- Primary CTA buttons (e.g. the "See my work" button in the hero) — gradient background instead of solid white, white text on top
- Small bullet/dot markers next to list items (e.g. the Services list) — a small 8px gradient-filled circle in place of a plain bullet
- Any small icon badge if one is added later

Do NOT apply this gradient as a large flat fill behind whole sections or cards — it stays confined to small, deliberate accent elements (buttons, dots, badges), keeping the overall page reading as dark and moody with the gradient as a pop of color, not a wash.

Font decision: kept the serif italic (name/accent words) + Inter (everything else) pairing rather than switching to a different display font — section headings (h2 across Portfolio, Reels, Services) use a bold/heavy Inter weight (font-bold) to pick up a similar graphic punch without introducing a third font family.


═══════════════════════════════════════
CONTENT STILL NEEDED FROM SHEENA BEFORE FINAL BUILD
═══════════════════════════════════════
1. Final website screenshots for the 3 browser-window cards in the Portfolio section, plus site names/one-line descriptions for each
2. Final AI-generated reel video files (3), plus a caption for what each one is (e.g. "Product promo")
3. Confirm final hero body blurb and quote/tagline wording (currently draft copy)
4. Confirm whether to keep the Services section live on the site
5. Real stats for the footer (years experience, number of sites built — no income figures, never invented)
6. Confirm logo: reuse the geometric mark from the original spec, use an "SL" wordmark, or supply her own

═══════════════════════════════════════
DO NOT
═══════════════════════════════════════
- Do not lock the page to a single no-scroll viewport — this is intentionally a scrolling, multi-section experience
- Do not use the gradient accent as a large flat background fill — it stays confined to small elements (buttons, dots, badges)
- Do not reference income, earnings, or "6-figure" language anywhere in copy
- Do not use em dashes in any copy — commas, periods, or "and" only
- Do not fabricate stats, testimonials, or numbers — every figure in the footer/services must be real and confirmed by Sheena
