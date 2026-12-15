'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import type { FormEvent } from 'react';
import { CalendarDays, Check } from 'lucide-react';
import BookingCalendar from './BookingCalendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/ShadcnSelect';
import { bookingDate, bookingTimezone, normalizeWhatsAppNumber } from '@/data/booking';
import type { BookableSlot, SlotListing, SlotStatus } from '@/data/booking';
import styles from './TherapistBooking.module.css';

type Availability = { key: string; data?: SlotListing; error?: string };
type Selection = { date: string; slot: BookableSlot; timezone: string };
const slotLabels: Record<SlotStatus, string> = {
  available: 'Available',
  pending: 'Pending approval',
  booked: 'Booked',
  unavailable: 'Unavailable',
};
const selectedDayFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long',
});
const countryCodes = [
  { code: '+91', country: 'India' },
  { code: '+1', country: 'United States / Canada' },
  { code: '+44', country: 'United Kingdom' },
  { code: '+61', country: 'Australia' },
  { code: '+65', country: 'Singapore' },
  { code: '+971', country: 'United Arab Emirates' },
  { code: '+81', country: 'Japan' },
  { code: '+49', country: 'Germany' },
];

function timezoneLabel(timezone: string) {
  return timezone === bookingTimezone || timezone === 'Asia/Calcutta' ? 'India time' : timezone;
}

function subscribeToBookingDate() {
  return () => {};
}

function getBookingDateSnapshot() {
  return bookingDate();
}

export default function TherapistBooking({ slug, therapistName, initialDate, online, headingLevel: Heading = 'h3' }: {
  slug: string;
  therapistName: string;
  initialDate: string;
  online: boolean;
  headingLevel?: 'h2' | 'h3';
}) {
  const today = useSyncExternalStore(subscribeToBookingDate, getBookingDateSnapshot, () => initialDate);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const date = selectedDate ?? today;
  const [availability, setAvailability] = useState<Availability>();
  const [refresh, setRefresh] = useState(0);
  const [selection, setSelection] = useState<Selection>();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState<Selection>();
  const [error, setError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const phoneId = useId();
  const phoneInput = useRef<HTMLInputElement>(null);
  const submitting = useRef(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const formHeading = useRef<HTMLHeadingElement>(null);
  const timesHeading = useRef<HTMLHeadingElement>(null);
  const step = detailsOpen ? 'details' : submitted ? 'confirmation' : 'time';
  const previousStep = useRef(step);
  const endpoint = `/api/booking/${encodeURIComponent(slug)}`;
  const requestKey = `${date}:${refresh}`;
  const current = availability?.key === requestKey ? availability : undefined;
  const slots = current?.data?.slots ?? [];
  const selectedAvailable = selection?.date === date && slots.some((slot) =>
    slot.start === selection.slot.start && slot.end === selection.slot.end && slot.status === 'available');
  const submittedStatus = submitted?.date === date
    ? slots.find((slot) => slot.start === submitted.slot.start && slot.end === submitted.slot.end)?.status
    : undefined;
  useEffect(() => {
    if (!online) return;
    const controller = new AbortController();
    let loading = false;

    async function loadTimes() {
      if (loading || document.visibilityState !== 'visible') return;
      loading = true;
      try {
        const response = await fetch(`${endpoint}?date=${encodeURIComponent(date)}`, { signal: controller.signal });
        if (!response.ok) {
          const { message } = await response.json();
          if (!controller.signal.aborted) setAvailability({ key: requestKey, error: message });
          return;
        }

        const data: SlotListing = await response.json();
        if (!controller.signal.aborted) setAvailability({ key: requestKey, data });
      } catch {
        if (!controller.signal.aborted) {
          setAvailability({ key: requestKey, error: 'We couldn’t load appointment times. Try again or email your therapist.' });
        }
      } finally {
        loading = false;
      }
    }

    void loadTimes();
    const interval = window.setInterval(loadTimes, 15_000);
    document.addEventListener('visibilitychange', loadTimes);
    return () => {
      controller.abort();
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', loadTimes);
    };
  }, [date, endpoint, online, requestKey]);

  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    const heading = step === 'details' ? formHeading.current
      : step === 'confirmation' ? successHeading.current
      : timesHeading.current;
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'nearest' });
  }, [step]);

  function chooseDate(value: string, fromPointer: boolean) {
    if (value !== date) {
      setSelectedDate(value);
      setSelection(undefined);
      setError('');
    }

    const heading = timesHeading.current;
    if (fromPointer && heading && heading.getBoundingClientRect().bottom > window.innerHeight - 120) {
      heading.scrollIntoView({ block: 'start' });
    }
  }

  async function requestTime(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!online || !selection || !selectedAvailable || !current?.data || submitting.current) return;
    const enteredPhone = phone.trim().replace(/[\s().-]/g, '');
    const internationalPhone = enteredPhone.startsWith('+')
      ? enteredPhone
      : `${countryCode}${enteredPhone.replace(/^0+/, '')}`;
    const whatsapp = normalizeWhatsAppNumber(internationalPhone);
    if (!whatsapp) {
      setPhoneError('Enter a valid WhatsApp number for the selected country code.');
      phoneInput.current?.focus();
      return;
    }
    submitting.current = true;
    setSending(true);
    setError('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone: whatsapp, consent, assignedUserId: current.data.assignedUserId, ...selection.slot }),
      });
      if (response.ok) {
        setSubmitted(selection);
        setSelection(undefined);
        setDetailsOpen(false);
        setRefresh((previous) => previous + 1);
        return;
      }
      const { message } = await response.json();
      setError(message);
      if (response.status === 409) {
        setSelection(undefined);
        setDetailsOpen(false);
        setRefresh((previous) => previous + 1);
      }
    } catch {
      setError('We couldn’t verify your request. Refresh the times or email your therapist for help.');
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  const timezone = current?.data?.timezone ?? bookingTimezone;
  const timeFormatter = new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone,
  });
  const hasAvailableTimes = slots.some(({ status }) => status === 'available');
  const appointmentStart = selection && new Date(selection.slot.start);
  const appointmentDate = selection && appointmentStart && new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'full', timeZone: selection.timezone,
  }).format(appointmentStart);
  const appointmentTime = selection && appointmentStart && new Intl.DateTimeFormat('en-IN', {
    timeStyle: 'short', timeZone: selection.timezone,
  }).format(appointmentStart);
  const slotTaken = selection?.date === date && current?.data && !selectedAvailable;

  return (
    <div className={styles.panel}>
      {online && !submitted && (
        <ol className={styles.steps} role="list" aria-label="Booking progress">
          <li aria-current={detailsOpen ? undefined : 'step'}>
            <span className={styles.stepNumber} aria-hidden="true">{detailsOpen ? <Check size={13} /> : '1'}</span>
            Choose a time
          </li>
          <li aria-current={detailsOpen ? 'step' : undefined}>
            <span className={styles.stepNumber} aria-hidden="true">2</span>
            Your details
          </li>
        </ol>
      )}
      <div className={styles.picker} hidden={detailsOpen}>
        {online && <BookingCalendar key={today} initialDate={today} selected={date} busy={sending} headingLevel={Heading} onSelect={chooseDate} />}
        <div className={styles.availability}>
          {submitted && (
            <div className={styles.success}>
              <Heading ref={successHeading} tabIndex={-1}>Request sent</Heading>
              <p>{therapistName} will review your request. You’ll receive a calendar invitation by email if it’s approved.</p>
              {submittedStatus && (
                <p aria-live="polite">Requested time: {submittedStatus === 'available' ? 'no active hold' : slotLabels[submittedStatus]}.</p>
              )}
            </div>
          )}
          <div className={styles.timesHeader}>
            <Heading className={styles.timesTitle} ref={timesHeading} tabIndex={-1}>Appointment times</Heading>
            {online && <p><time dateTime={date}>{selectedDayFormatter.format(new Date(`${date}T12:00:00Z`))}</time></p>}
          </div>
          <div className={styles.availabilityStatus} aria-live="polite" aria-atomic="true">
            {!online && <p>Online availability isn’t connected yet. Email {therapistName} to arrange a session.</p>}
            {online && !current && (
              <p className={styles.loadingMessage} role="status">
                <span className={styles.spinner} aria-hidden="true" />
                Checking available times…
              </p>
            )}
            {current?.error && <p>{current.error}</p>}
            {current?.data && !hasAvailableTimes && <p>No times are available on this date. Try another day.</p>}
          </div>

          {current?.error && (
            <button className={styles.retry} type="button" onClick={() => setRefresh((previous) => previous + 1)}>Reload appointment times</button>
          )}

          {slots.length > 0 && (
            <fieldset className={styles.times} disabled={sending}>
              <legend>{timezoneLabel(timezone)}</legend>
              <div className={styles.slotGrid}>
                {slots.map((slot) => {
                  const time = timeFormatter.format(new Date(slot.start));
                  return slot.status === 'available' ? (
                    <label key={slot.start} className={styles.time}>
                      <input
                        type="radio"
                        name="appointment-time"
                        checked={selection?.slot.start === slot.start}
                        onChange={() => { setSelection({ date, slot, timezone }); setError(''); }}
                      />
                      <span>{time}{selection?.slot.start === slot.start && <Check size={13} aria-hidden="true" />}</span>
                    </label>
                  ) : (
                    <div key={slot.start} className={styles.closedTime} data-status={slot.status}>
                      <span>{time}</span>
                      <small>{slotLabels[slot.status]}</small>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          )}
          {error && <p className={styles.error} role="alert">{error}</p>}

          {slotTaken && <p role="status">This time is no longer available. Choose another time.</p>}
          {hasAvailableTimes && (
            <button className={`site-button ${styles.continue}`} type="button" disabled={!selectedAvailable} onClick={() => {
              setError('');
              setSubmitted(undefined);
              setDetailsOpen(true);
            }}>Continue to your details</button>
          )}
        </div>
      </div>

      {detailsOpen && selection && (
        <form className={`${styles.form} ${styles.stepReveal}`} onSubmit={requestTime}>
          <Heading className={styles.detailsTitle} ref={formHeading} tabIndex={-1}>Your details</Heading>
          <div className={styles.appointment}>
            <div className={styles.appointmentInfo}>
              <CalendarDays size={20} strokeWidth={1.7} aria-hidden="true" />
              <time dateTime={selection.slot.start}>
                <strong>{appointmentDate}</strong>
                <span>{appointmentTime} · {timezoneLabel(selection.timezone)}</span>
              </time>
            </div>
            <button type="button" className={styles.retry} disabled={sending} onClick={() => {
              setError('');
              setDetailsOpen(false);
            }}>Change time</button>
          </div>
          <fieldset className={styles.detailsFields} disabled={sending} aria-label="Contact details">
            <label className={styles.field}>
              Full name
              <input name="name" autoComplete="name" required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label className={styles.field}>
              Email address
              <input name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <div className={`${styles.field} ${styles.phoneGroup}`}>
              <label htmlFor={phoneId}>WhatsApp number</label>
              <div className={styles.phoneField}>
                <Select name="country-code" autoComplete="tel-country-code" value={countryCode} disabled={sending} onValueChange={(code) => {
                  setCountryCode(code);
                  setPhoneError('');
                }}>
                  <SelectTrigger aria-label="Country code">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countryCodes.map(({ code, country }) => (
                      <SelectItem key={code} value={code} textValue={country}>{code} {country}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <input ref={phoneInput} id={phoneId} name="phone" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="98765 43210" required maxLength={20} value={phone} aria-invalid={phoneError ? true : undefined} aria-describedby={phoneError ? `${phoneId}-error` : undefined} onChange={(event) => { setPhone(event.target.value); setPhoneError(''); }} />
              </div>
              {phoneError && <p id={`${phoneId}-error`} className={styles.error} role="alert">{phoneError}</p>}
            </div>
            <label className={styles.consent}>
              <input type="checkbox" name="consent" required checked={consent} onChange={(event) => setConsent(event.target.checked)} />
              You can contact me about this booking request.
            </label>
          </fieldset>
          <div className={styles.formActions}>
            {error && <p className={styles.error} role="alert">{error}</p>}
            {!sending && slotTaken && <p role="status">This time is no longer available. Select Change time to pick another slot.</p>}
            {!sending && current?.error && <p role="status">{current.error} <button className={styles.retry} type="button" onClick={() => setRefresh((previous) => previous + 1)}>Reload times</button></p>}
            {!sending && !current && <p role="status">Checking your selected time…</p>}
            <button className="site-button" type="submit" disabled={sending || !selectedAvailable}>
              {sending ? 'Sending request…' : 'Request this time'}
            </button>
            <p className={styles.formHint}>If approved, you’ll receive a calendar invite by email.</p>
          </div>
        </form>
      )}
    </div>
  );
}
