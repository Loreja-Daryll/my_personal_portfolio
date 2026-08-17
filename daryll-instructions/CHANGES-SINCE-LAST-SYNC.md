CHANGES SINCE THE LAST FULL DOCS SYNC

The daryll-instructions/ docs in this folder (the build-prompt spec, the UX audit, etc.) were last fully updated a while back. Since then, Sheena and Claude iterated live, one file at a time, on the following. The code in src/ is the current source of truth, this note is just a summary so nothing gets missed or reverted if anyone rebuilds from the older docs.

1. Hero photo — now an "x-ray" cursor reveal (a plain borderless circle that follows the cursor/touch, revealing the futuristic photo underneath the natural one), not a full crossfade. Tracks the cursor at the window level so it doesn't break when the cursor passes over text. Bottom edge now fades into the next section instead of cutting off hard.

2. Hero layout — photo is centered and full-bleed on mobile (was causing a "half photo" bug from a leftover width constraint, now fixed), shorter container height on mobile so the photo doesn't need to zoom in so aggressively. Name/tagline/headline block moved from the bottom of the hero up to roughly eye-level (~30-38% from top). Body copy + both CTAs live in the LEFT column under the tagline (not paired with the headline on the right). The old closing line under the headline was removed entirely. Left column has a fixed 80px left padding on desktop (20px on mobile).

3. Hero CTA — the primary "See how I can help" button now has a soft rounded-rectangle gradient glow behind it (purple → pink → orange, blurred, larger than the button itself), a "featured glow" technique pulled from a reference site, used to highlight one specific element rather than spread color across the whole page.

4. Nav — mobile menu changed from a fullscreen overlay to a compact dropdown under the navbar. "ABOUT" link now points to the hero section (no separate about section exists).

5. Background (GalaxyBackground.tsx) — significantly toned down from the original version. Sheena compared it against a reference site where the actual background is near-black and color is only used as small accents (buttons, badges), not an ambient wash. Glow opacity roughly quartered from the original, blob sizes shrunk so color stays confined to the corners.

6. Section transitions — a new shared component, SectionTopHighlight.tsx, is dropped into every section (Stats, Portfolio, Reels, Services, Experience, Footer). It adds a barely-visible 1px "shine" line plus a very subtle fading grid texture at the top of each section, both pulled directly from a reference site's DevTools inspection. This replaced an actual bug: Footer.tsx used to have a hard border-t line, which was the real cause of a visible "line break" Sheena kept flagging, that's now removed.

7. Reels — 6 videos now hosted externally via catbox links (not bundled files), inside a real iPhone frame image (not CSS-drawn). Fixed video overflow (added overflow-hidden safety clip). Videos have sound now, and only one plays at a time across all 6 (shared active-index state), click/tap to play or pause. Grid is 2-per-row mobile / 3-per-row desktop.

8. Portfolio — site cards are now clickable links (target="_blank") to the real live sites.

9. Stats — redesigned to feel more premium: glass-morphism cards with gradient border, icon badges, bigger visuals and numbers, hover glow per card.

10. Contact page (NEW) — a real /contact page was added (react-router-dom introduced as a new dependency), matching a calendar/booking design Sheena wanted. Every clickable thing on it (day, time slot, confirm button) redirects to her real Calendly link (https://calendly.com/laguertasheena-work/30min, already filled in). Nav "CONTACT", the Hero's primary CTA, and the footer link all now navigate to this page instead of scrolling to the old footer anchor. A small ScrollToHash.tsx helper makes "/#work" style links still scroll correctly when navigating back to the home page from /contact.

11. "Sheena.co" wordmark removed — both from the navbar (left side is now an invisible spacer so the pill nav stays centered) and from the small label on the Contact page above "Discovery Call".

12. Hero photo interaction — REVERTED back to the original whole-photo hover crossfade (hover swaps the entire photo from natural to futuristic) after Daryll had built an "x-ray cursor circle" version instead. Sheena confirmed she prefers the original crossfade. Mobile still auto-loops the crossfade since there's no hover there. All the later styling fixes (edge fade, bottom fade, face-centered crop) were kept, only the interaction model changed back.

13. Mobile text position — the "I'm SHEENA..." text block was starting too high on mobile (top-[30%]), landing directly across her face/eyes. Moved down to top-[46%] on mobile only (desktop unchanged at 38%) so the text clears her face and lands on her shoulder/chest area instead, matching how the reference site handles this.

None of this changes the overall structure documented in sheena-portfolio-build-prompt.md (same section order, same general layout system), it's refinement on top of it. If in doubt, trust the actual code over the older written spec.
