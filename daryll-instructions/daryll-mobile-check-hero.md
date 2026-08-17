MOBILE CHECK — Hero Section Specifically

Every other section (nav, Portfolio, Reels, Services, Experience, Stats, Footer) already had proper responsive breakpoints from the start and should be fine on mobile.

The Hero section changed a LOT during design review today, position, font sizes, what's grouped together. I've made reasonable adjustments for mobile (smaller name text, tighter spacing, moved the text block higher on small screens), but I can't actually test on a real phone from here. Before this ships, please do this quick check:

1. Run the site locally (npm run dev), open it in your browser, and use dev tools' device toolbar (or just shrink your browser window narrow) to check the Hero section specifically.
2. Look for:
   - Does "SHEENA" fit on one line without wrapping awkwardly or overflowing?
   - Does the tagline ("Virtual Assistance · Operations · Systems · AI") still fit on one line? (This one has whitespace-nowrap forced on it — if it's too wide for a very narrow phone, it will overflow sideways instead of wrapping. If you see horizontal scroll appear, that's the culprit — let Sheena know so she can decide whether to shrink the font further or allow it to wrap on very small screens.)
   - Does the "I don't just do the work..." headline stay within the hero, or does it get pushed down far enough to overlap the Stats section below it?
3. If anything looks cramped or overlapping, the two easiest levers to adjust are:
   - `top-[30%]` in Hero.tsx (the mobile position of the text block) — move it up (smaller %) if content is getting pushed too low
   - `gap-6` between the two stacked columns — can shrink to `gap-4` if things feel too spaced out

Test on an actual phone if you have one handy, browser dev tools are a good approximation but not perfect for real-world text rendering.
