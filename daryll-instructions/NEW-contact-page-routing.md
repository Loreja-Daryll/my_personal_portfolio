NEW — Contact Page (Discovery Call booking screen)

WHAT CHANGED
The site now has a real second page at /contact, matching the calendar
booking design Sheena wanted (info panel on the left, calendar grid +
time slots + confirm button on the right). This required adding
react-router-dom as a new dependency, and restructuring App.tsx to use
routes instead of one long single-page scroll.

IMPORTANT — before this ships, do this one thing:
Open src/components/ContactPage.tsx and find this line near the top:

    const CALENDLY_URL = 'https://calendly.com/YOUR-LINK-HERE';

Replace it with Sheena's real Calendly link. Every clickable thing on
this page (any day, any time slot, the confirm button) just redirects to
that URL, there's no real date/time selection logic, this is intentional
per Sheena's instruction, it's meant to look like a booking flow but
just hand off to the real Calendly booking page.

FILES THAT CHANGED
- package.json / package-lock.json — added react-router-dom
- src/main.tsx — wrapped the app in <BrowserRouter>
- src/App.tsx — now uses <Routes>/<Route> instead of one flat page; home
  page content moved into a HomePage() function inside this file
- src/components/ContactPage.tsx — NEW, the calendar booking page
- src/components/ScrollToHash.tsx — NEW, small helper so links like
  "/#work" still scroll to the right section on the home page even when
  you're navigating there FROM the /contact page (React Router doesn't
  do this automatically on its own)
- src/components/Navbar.tsx — links now use React Router's <Link>
  instead of plain <a> tags; "CONTACT" goes to /contact instead of
  scrolling to the old footer anchor
- src/components/Hero.tsx — the primary "See how I can help" button now
  navigates to /contact instead of scrolling
- src/components/Footer.tsx — "Let's talk about it" link now goes to
  /contact instead of scrolling to itself

HOW TO RUN IT
Same as always: unzip, npm install (this will pull in react-router-dom
along with everything else), npm run dev.

IF YOU BUILT YOUR OWN VERSION SEPARATELY (not from Sheena's zip)
You'll need to run `npm install react-router-dom` yourself and wire up
the same routing structure described above.
