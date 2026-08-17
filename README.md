# Sheena's Portfolio Site

Start here: read `daryll-instructions/daryll-portfolio-instructions.md` first,
then reference `daryll-instructions/sheena-portfolio-build-prompt.md` for
exact copy/colors/layout for every section.

## Quick start

npm install
npm run dev

Then open the local address it gives you (usually http://localhost:5173).

## What's already built

Every component described in the build prompt is scaffolded and working:
Navbar, Hero (with the hover-swap/auto-loop HeroPhoto), Portfolio (3 iPhone
frames), Reels (scroll-autoplay videos), Services, Footer, and the animated
GalaxyBackground behind everything. It builds and runs as-is right now with
placeholder images/videos.

## What YOU need to do

1. Get Sheena's real assets and swap them into src/assets/images/ and
   src/assets/videos/ — see the README.txt in each of those folders for
   exact filenames expected.
2. Replace placeholder copy marked with comments in Portfolio.tsx,
   Reels.tsx, and Footer.tsx (site names/descriptions, reel captions,
   real stats) — never invent numbers, always confirm with Sheena.
3. Confirm with Sheena whether she wants the Services section — it's
   included by default, remove the `<Services />` line in App.tsx if not.
4. Double check the exact dark purple/near-black hex and glow colors
   against her final approved reference before shipping.
