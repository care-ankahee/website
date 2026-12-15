'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { FormEvent } from 'react';
import BookingCalendar from './BookingCalendar';
import { bookingDate, normalizeWhatsAppNumber } from '@/data/booking';
import type { BookableSlot, SlotListing, SlotStatus } from '@/data/booking';
import styles from './TherapistBooking.module.css';

type Availability = { key: string; data?: SlotListing; error?: string };
type Selection = { date: string; slot: BookableSlot };
const slotLabels: Record<SlotStatus, string> = {
  available: 'Available',
  pending: 'Pending approval',
  booked: 'Booked',
  unavailable: 'Unavailable',
};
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

function subscribeToBookingDate() {
  return () => {};
}

function getBookingDateSnapshot() {
  return bookingDate();
}

export default function TherapistBooking({ slug, therapistName, initialDate, online }: { slug: string; therapistName: string; initialDate: string; online: boolean }) {
  const today = useSyncExternalStore(subscribeToBookingDate, getBookingDateSnapshot, () => initialDate);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const date = selectedDate ?? today;
  const [availability, setAvailability] = useState<Availability>();
  const [refresh, setRefresh] = useState(0);
  const [selection, setSelection] = useState<Selection>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState<Selection>();
  const [error, setError] = useState('');
  const submitting = useRef(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const formHeading = useRef<HTMLHeadingElement>(null);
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
    if (submitted) successHeading.current?.focus();
  }, [submitted]);

  useEffect(() => {
    if (!selectedAvailable) return;
    requestAnimationFrame(() => formHeading.current?.focus());
  }, [selectedAvailable]);

  function chooseDate(value: string) {
    setSelectedDate(value);
    setSelection(undefined);
    setError('');
    setRefresh((previous) => previous + 1);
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
      setError('Enter your WhatsApp number with its country code.');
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
        setRefresh((previous) => previous + 1);
        return;
      }
      const { message } = await response.json();
      setError(message);
      if (response.status === 409) {
        setSelection(undefined);
        setRefresh((previous) => previous + 1);
      }
    } catch {
      setError('We couldn’t verify your request. Refresh the times or email your therapist for help.');
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  const timeFormatter = current?.data && new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: current.data.timezone,
  });
  const showTimes = current?.data && slots.length > 0;

  return (
    <div className={styles.panel}>
      <BookingCalendar key={today} initialDate={today} selected={date} disabled={!online} busy={sending} onSelect={chooseDate} />
      <div className={styles.availability}>
        {submitted && (
          <div className={styles.success}>
            <h3 ref={successHeading} tabIndex={-1}>Request sent</h3>
            <p>{therapistName} will review your request. You’ll receive a calendar invitation by email if it’s approved.</p>
            {submittedStatus && (
              <p aria-live="polite">Requested time: {submittedStatus === 'available' ? 'no active hold' : slotLabels[submittedStatus]}.</p>
            )}
          </div>
        )}
        <h3>Appointment times</h3>
        <div aria-live="polite" aria-atomic="true">
          {!online && <p>Online availability isn’t connected yet. Email {therapistName} to arrange a session.</p>}
          {online && !current && (
            <p className={styles.loadingMessage} role="status">
              <span className={styles.spinner} aria-hidden="true" />
              Checking available times…
            </p>
          )}
          {current?.error && <p>{current.error}</p>}
          {current?.data && !slots.some(({ status }) => status === 'available') && <p>No times are available on this date. Try another day.</p>}
        </div>

        {current?.error && (
          <button className={styles.retry} type="button" onClick={() => setRefresh((previous) => previous + 1)}>Reload appointment times</button>
        )}

        {showTimes && (
          <fieldset className={styles.times} disabled={sending}>
            <legend>{current.data?.timezone === 'Asia/Kolkata' ? 'India time' : current.data?.timezone}</legend>
            <div>
              {slots.map((slot) => {
                const time = timeFormatter?.format(new Date(slot.start));
                return slot.status === 'available' ? (
                  <label key={slot.start} className={styles.time}>
                    <input
                      type="radio"
                      name="appointment-time"
                      checked={selection?.slot.start === slot.start}
                      onChange={() => { setSelection({ date, slot }); setError(''); }}
                    />
                    <span>{time}</span>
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

        {selection?.date === date && current?.data && !selectedAvailable && <p role="status">This time is no longer available. Choose another time.</p>}

        {selectedAvailable && (
          <form className={`${styles.form} ${styles.formReveal}`} onSubmit={requestTime}>
            <h3 ref={formHeading} tabIndex={-1}>Your details</h3>
            <label className={styles.field}>
              Full name
              <input name="name" autoComplete="name" required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <div className={styles.field}>
              <label htmlFor="phone-number">WhatsApp number</label>
              <div className={styles.phoneField}>
                <label className={styles.countryCode}>
                  <span className={styles.visuallyHidden}>Country code</span>
                  <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)} aria-label="Country code">
                    {countryCodes.map(({ code, country }) => <option key={code} value={code}>{code} {country}</option>)}
                  </select>
                </label>
                <input id="phone-number" name="phone" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="98765 43210" required maxLength={20} value={phone} onChange={(event) => setPhone(event.target.value)} />
              </div>
            </div>
            <label className={styles.field}>
              Email for your calendar invite
              <input name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label className={styles.consent}>
              <input type="checkbox" name="consent" required checked={consent} onChange={(event) => setConsent(event.target.checked)} />
              You can contact me about this booking request.
            </label>
            <button className="site-button" type="submit" disabled={sending}>
              {sending ? 'Sending request…' : 'Request this time'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
