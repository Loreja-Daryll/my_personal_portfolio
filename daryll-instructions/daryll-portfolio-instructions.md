Instructions for Daryll — Build Sheena's Portfolio Website

Read this whole document once before starting. Follow the steps in order. Don't skip ahead. If anything doesn't work exactly as described, stop and ask Sheena before guessing.

There is a second file called "sheena-portfolio-build-prompt.md" — that file is the full design specification (exact copy, colors, fonts, layout details for every section). This document tells you HOW to actually build it, step by step. Keep both files open while you work.

═══════════════════════════════════════
BEFORE YOU START — WHAT YOU NEED FROM SHEENA
═══════════════════════════════════════
Do not start coding sections 3-5 below until Sheena has given you these files. Check with her first:

1. Her hero photo (edited/cropped, ready to use — final PNG or JPG)
2. Screenshots of the 3 websites she built (PNG or JPG, full-page screenshots are fine)
3. The 3 AI-generated reel video files (MP4 format, vertical/9:16 orientation)
4. The final dark blue hex color code she wants (if she hasn't given you one, ask — do not guess)
5. Confirmation on the accent color for buttons/links (red or gold — ask her, do not guess)

If you don't have all of these yet, you can still do Steps 1-2 (project setup) while you wait.

═══════════════════════════════════════
STEP 1 — INSTALL THE TOOLS YOU NEED
═══════════════════════════════════════
Open your terminal and check if these are already installed by typing each command:

    node -v
    npm -v

If you see version numbers for both, skip to Step 2. If either command says "not found" or gives an error, install Node.js first:
- Go to https://nodejs.org
- Download the LTS (Long Term Support) version
- Run the installer, click through with default options
- Close and reopen your terminal, then run `node -v` and `npm -v` again to confirm

═══════════════════════════════════════
STEP 2 — CREATE THE PROJECT
═══════════════════════════════════════
In your terminal, navigate to the folder where you want the project to live, then run this exact command:

    npm create vite@latest sheena-portfolio -- --template react-ts

When it finishes, run these commands one at a time:

    cd sheena-portfolio
    npm install

Now install the extra packages this project needs:

    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    npm install framer-motion lucide-react

Wait for each command to fully finish before typing the next one. If any command shows red error text, stop and copy the exact error message to send to Sheena or troubleshoot before continuing.

═══════════════════════════════════════
STEP 3 — CONFIGURE TAILWIND
═══════════════════════════════════════
Open the file `tailwind.config.js` in your code editor. Replace its entire contents with:

    /** @type {import('tailwindcss').Config} */
    export default {
      content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    }

Next, open `src/index.css` and replace everything at the top of the file with these three lines (keep anything below them if there's other content):

    @tailwind base;
    @tailwind components;
    @tailwind utilities;

Save both files.

═══════════════════════════════════════
STEP 4 — ADD THE FONTS
═══════════════════════════════════════
Open the file `index.html` in the project root. Inside the `<head>` section, add these lines (copy exactly, don't retype by hand):

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,400;1,500;1,600&display=swap" rel="stylesheet">

Also in `index.html`, find the `<title>` tag and change it to:

    <title>Sheena Laguerta - Operations Strategist & AI Systems Specialist</title>

Now open `src/index.css` again and add this below the three `@tailwind` lines:

    body {
      font-family: 'Inter', sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      scroll-behavior: smooth;
    }
    .font-serif-accent {
      font-family: 'Playfair Display', serif;
      font-style: italic;
    }

Save the file.

═══════════════════════════════════════
STEP 5 — SET UP THE FOLDER STRUCTURE
═══════════════════════════════════════
Inside the `src` folder, create a new folder called `components`. Inside `src/components`, create these empty files:

    Navbar.tsx
    Hero.tsx
    Portfolio.tsx
    Reels.tsx
    Services.tsx
    Footer.tsx

Also create a folder called `assets` inside `src`, and inside that, create two folders: `images` and `videos`. This is where you'll put Sheena's photo, the 3 website screenshots, and the 3 reel videos once she sends them — put each file in the matching folder.

═══════════════════════════════════════
STEP 6 — BUILD EACH SECTION, ONE AT A TIME
═══════════════════════════════════════
Do not try to build the whole page at once. Build and test one component at a time in this order:

1. Navbar.tsx — the pill-style floating nav bar. Refer to the "NAVBAR" and "SECTION 1 — HERO" sections of sheena-portfolio-build-prompt.md for the exact nav description (pill shape, links, "Let's talk" button).
2. Hero.tsx — the full-screen intro with Sheena's photo, name, and role. Refer to "SECTION 1 — HERO" in the build prompt file for every text detail, font, and color. For the photo itself, there is a separate ready-made file called "HeroPhoto-component-for-daryll.md" — follow the instructions inside it exactly, it gives you the full HeroPhoto.tsx code to copy in, which handles the hover-swap (desktop) and auto-loop crossfade (mobile) between Sheena's two hero photos. Import and place that component inside Hero.tsx where the photo goes.
3. Stats.tsx — the 3-card animated proof stats row (gauge, line chart, star rating), sits directly after the hero. Refer to "SECTION 1.5 — PROOF STATS" in the build prompt file for exact copy and behavior.
4. Portfolio.tsx — the 3 wide "browser window" style cards with website screenshots (NOT iPhone frames — that was the original spec but Sheena confirmed switching to match her reference). Refer to "SECTION 2 — WEBSITES I'VE BUILT". Remember: static screenshots only, no click or hover interaction on the image itself (the card as a whole does get a hover lift). Header (pill label + heading) and the grid are both CENTERED on the page.
5. Reels.tsx — the 3 AI reel videos, shown inside real iPhone frames (this is where the iPhone frame treatment lives now — it moved from Portfolio to here). Refer to "SECTION 3 — AI REEL SAMPLES". Make sure the frame sizes up meaningfully on desktop breakpoints (240px → 360px wide across mobile to lg) so it doesn't look small/cramped next to the rest of the page. The videos must autoplay muted only when scrolled into view, and pause when scrolled out — this needs an Intersection Observer (see Step 7 below for exactly how to code this part).
6. Experience.tsx — the "Where I've worked" timeline. Refer to "SECTION 5 — EXPERIENCE" in the build prompt file. IMPORTANT: this replaces any earlier bordered-card version you may have already built — the correct look is ONE continuous gradient line with small dot markers, no boxes around each entry.
5. Services.tsx — optional section, only build this if Sheena confirms she wants it. Refer to "SECTION 4 — SERVICES".
6. Footer.tsx — refer to "FOOTER / CONTACT" in the build prompt file.

After building each component, add it to `src/App.tsx` and run the site locally to check it before moving to the next one:

    npm run dev

This will give you a local address (usually http://localhost:5173) to open in your browser and see your progress.

═══════════════════════════════════════
STEP 7 — THE SCROLL-TRIGGERED VIDEO AUTOPLAY (Reels section)
═══════════════════════════════════════
This is the trickiest part, so follow this pattern exactly for each video card in Reels.tsx. Note the video sits inside an iPhone frame wrapper now (border, notch, rounded corners all live on the frame div, not the video itself):

    import { useEffect, useRef } from 'react';

    function ReelCard({ src, caption }: { src: string; caption: string }) {
      const videoRef = useRef<HTMLVideoElement>(null);

      useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              video.play();
            } else {
              video.pause();
            }
          },
          { threshold: 0.5 }
        );

        observer.observe(video);
        return () => observer.disconnect();
      }, []);

      return (
        <div className="flex flex-col items-center">
          <div className="relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[360px] aspect-[9/19.5] rounded-[2.5rem] border-8 border-neutral-800 bg-black overflow-hidden">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-4 bg-neutral-800 rounded-full z-10" />
            <video
              ref={videoRef}
              src={src}
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 text-sm text-white/60">{caption}</div>
        </div>
      );
    }

Use this same `ReelCard` pattern for all 3 videos, just passing a different `src` (the file path to each video in `src/assets/videos`) for each one.

═══════════════════════════════════════
STEP 8 — SCROLL ANIMATIONS (Framer Motion)
═══════════════════════════════════════
For the fade-up entrance animations described throughout the build prompt file, use this pattern on any element that should animate in as the user scrolls to it:

    import { motion } from 'framer-motion';

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      Your content here
    </motion.div>

For staggered groups (like the 3 portfolio cards or the service list), wrap the group in a parent `motion.div` with a `staggerChildren` transition, and give each child the same fade-up pattern — ask Sheena or come back to this doc if you get stuck on staggering, don't guess at the syntax.

═══════════════════════════════════════
STEP 9 — TESTING BEFORE SHOWING SHEENA
═══════════════════════════════════════
Before you show Sheena any progress, check all of these:

1. Run `npm run dev` and open the site in your browser
2. Resize your browser window smaller (or open browser dev tools and switch to mobile view) to check the site still looks right on a phone-sized screen
3. Scroll through the whole page slowly and confirm animations trigger smoothly, nothing jumps or flickers
4. Check that videos in the Reels section actually pause when you scroll away from them (open dev tools, no errors should show in the console)
5. Click every link and button to confirm nothing is broken or missing

═══════════════════════════════════════
IF YOU GET STUCK
═══════════════════════════════════════
Do not guess at content, colors, or copy that isn't written in sheena-portfolio-build-prompt.md. If something isn't specified there, ask Sheena directly rather than making it up. This especially applies to:
- Exact wording of any text on the page
- Colors, fonts, or spacing not described in the spec
- Stats or numbers (never invent a number — every stat must come from Sheena)
