UPDATED (again) — Hero Photo Should Be CENTERED, Full-Bleed Top/Bottom

Sheena confirmed she wants the photo centered horizontally, not pushed to the right side. This supersedes the earlier right-aligned version.

═══════════════════════════════════════
The correct approach
═══════════════════════════════════════
- The photo container fills the FULL HEIGHT of the hero section and sits CENTERED horizontally, width roughly 56-90% depending on screen size (wider on mobile, narrower on desktop so text has room on both sides)
- Use object-cover so the photo fills that whole area
- It bleeds off the TOP and BOTTOM edges of the viewport naturally, nothing to blend there
- Because it's centered, BOTH the left and right inner edges now meet text/background, so the mask fades symmetrically on both sides:

    maskImage: 'linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)'

This keeps the center of the photo (her face and body) fully opaque and sharp, and fades out toward both the left and right edges where the hero text sits.

═══════════════════════════════════════
Still applies from before
═══════════════════════════════════════
- Use a high-resolution source photo (1500px+ wide) so object-cover doesn't blur it
- Crop focus: objectPosition: '50% 15%' (centered horizontally on her face, near the top vertically) — don't shift this off-center without checking where her face actually sits in the specific photo file

═══════════════════════════════════════
If you're working from Sheena's zip
═══════════════════════════════════════
This is already applied in src/components/HeroPhoto.tsx and src/components/Hero.tsx in the latest zip. Ignore any earlier version of this note that mentions right-aligning the photo.
