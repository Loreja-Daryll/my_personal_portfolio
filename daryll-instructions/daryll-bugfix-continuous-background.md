BUG FIX — Continuous Galaxy Background + Hero Photo Blend

Sheena reviewed the live build and found two related issues. Both are fixed in the updated project files, here's what changed and why, so you can check your own code against it.

═══════════════════════════════════════
ISSUE 1 — Background restarts at every section (visible seams)
═══════════════════════════════════════
What she saw: the hero looked flat navy with no glow at all, and then each section below (Portfolio, Reels, Services, Experience) had its own purple/orange glow that started fresh near the top of that section. That creates a visible line/seam at every section boundary.

Root cause: this happens when the galaxy background (nebula glow + stars) is built INSIDE each section component instead of being one single layer behind the whole page.

The fix: there must be exactly ONE `GalaxyBackground` component, rendered ONCE at the very top of `App.tsx`, positioned `fixed` with a negative z-index. Every section (Hero, Portfolio, Reels, Services, Experience, Footer) must have NO background color or gradient of its own, fully transparent, so this one fixed layer shows through everywhere as you scroll, with zero seams.

Check your `App.tsx` — it should look like this structure:

    function App() {
      return (
        <div className="relative min-h-screen w-full text-white">
          <GalaxyBackground />
          <Navbar />
          <main className="relative z-0">
            <Hero />
            <Portfolio />
            <Reels />
            <Services />
            <Footer />
          </main>
        </div>
      );
    }

If your `GalaxyBackground` (or whatever you named it) is imported and rendered anywhere other than this one spot in `App.tsx`, that's the bug, remove those other copies and check that no section has a `bg-` color class or inline background style set.

═══════════════════════════════════════
ISSUE 2 — Hero photo looks like a pasted-on rectangle
═══════════════════════════════════════
Sheena wants the hero photo to visually dissolve into the nebula background rather than reading as a hard-edged box. Since the photo itself already has a dark near-black/purple background baked in, we can fade its edges with a CSS mask so it blends into the animated background behind it.

Add this to your HeroPhoto component (or whatever handles the hero image), applied to BOTH the natural and futuristic image layers identically:

    const blendMaskStyle = {
      maskImage: 'radial-gradient(ellipse 120% 120% at 75% 20%, black 55%, transparent 92%)',
      WebkitMaskImage: 'radial-gradient(ellipse 120% 120% at 75% 20%, black 55%, transparent 92%)',
    };

Then spread `blendMaskStyle` into the inline `style` prop on each `<img>` tag alongside the existing opacity logic. This fades the photo from fully visible near the top-right (where it bleeds off-frame) down to fully transparent toward the bottom-left, so the galaxy background shows through at the edges instead of a hard cutoff.

═══════════════════════════════════════
If you're working from the zip Sheena already sent you
═══════════════════════════════════════
Both fixes are already applied in `src/components/GalaxyBackground.tsx`, `src/App.tsx`, and `src/components/HeroPhoto.tsx` in the latest version of the project zip. If you built from scratch instead of that zip, apply both fixes above to your own files.
