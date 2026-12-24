import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { CALENDLY_URL } from '../data/content';
import { reveal } from '../hooks/reveal';

const LOCAL_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const ZONES = [...new Set([LOCAL_ZONE, 'UTC', ...(Intl.supportedValuesOf?.('timeZone') ?? [])])].sort();

type Errors = { name?: string; email?: string };

// The form opens Sheena's Calendly in a new tab with these answers filled in.
// Calendly reads the `name`, `email` and `timezone` fields, so keep those names.
export default function Booking() {
  const [errors, setErrors] = useState<Errors>({});

  const check = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement;
    const email = form.elements.namedItem('email') as HTMLInputElement;
    const found: Errors = {};
    if (!name.value.trim()) found.name = 'Please enter your name.';
    if (!email.value.trim()) found.email = 'Please enter your email.';
    else if (!email.validity.valid) found.email = 'Please check your email address.';
    setErrors(found);
    if (found.name || found.email) {
      e.preventDefault();
      (found.name ? name : email).focus();
    }
  };

  return (
    <section id="book" className="booking-section">
      <div ref={reveal} className="booking">
        <div className="booking-text">
          <h2 className="h2-large">Let's find what's <span className="serif">slowing you down</span></h2>
          <p>A 30-minute discovery call on Google Meet, Monday to Saturday.</p>
          <p>You'll leave with a clear picture of what to fix first.</p>
          <p className="booking-host"><strong>Sheena Laguerta</strong>You'll be talking to me directly.</p>
        </div>
        <form action={CALENDLY_URL} method="get" target="_blank" rel="noopener" noValidate onSubmit={check}>
          <label>
            Your name
            <input name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-error" />
            <span id="name-error" className="field-error" role="alert">{errors.name}</span>
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" aria-invalid={!!errors.email} aria-describedby="email-error" />
            <span id="email-error" className="field-error" role="alert">{errors.email}</span>
          </label>
          <label>
            Your time zone
            <select name="timezone" defaultValue={LOCAL_ZONE}>
              {ZONES.map((zone) => <option key={zone} value={zone}>{zone.replaceAll('_', ' ')}</option>)}
            </select>
          </label>
          <button type="submit" className="button button-main">
            Choose a time <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
