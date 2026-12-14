'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import styles from './GeneralEnquiry.module.css';

export default function GeneralEnquiry() {
  const sending = useRef(false);
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent'>('ready');
  const [error, setError] = useState('');
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'sent') confirmation.current?.focus();
  }, [status]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = new FormData(event.currentTarget);
    sending.current = true;
    setStatus('sending');
    setError('');

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          phone: form.get('phone'),
          message: form.get('message'),
          enquiryType: 'General enquiry',
          consent: form.has('consent'),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setError(result.error || 'We couldn’t send your enquiry. Try again or email Ankahee.');
        setStatus('ready');
        return;
      }
      setStatus('sent');
    } catch {
      setError('We couldn’t send your enquiry. Try again or email Ankahee.');
      setStatus('ready');
    } finally {
      sending.current = false;
    }
  }

  if (status === 'sent') {
    return <div ref={confirmation} className={styles.sent} role="status" tabIndex={-1}>Enquiry sent. We’ll reply by email.</div>;
  }

  return (
    <form className={styles.form} aria-label="General enquiry" onSubmit={send}>
      <div className={styles.row}>
        <label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={50} /></label>
      <label htmlFor="enquiry-message">Message (optional)</label>
      <textarea id="enquiry-message" name="message" rows={3} maxLength={1000} aria-describedby="enquiry-message-hint" />
      <p id="enquiry-message-hint" className={styles.hint}>A short enquiry is enough. Keep personal health details private.</p>
      <label className={styles.consent}><input name="consent" type="checkbox" required />You can email me about my enquiry.</label>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <button type="submit" className="site-button" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}
