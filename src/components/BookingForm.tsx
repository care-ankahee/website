'use client';

import React, { useState } from 'react';
import styles from './BookingForm.module.css';
import Select from './ui/Select';
import { serviceLinks } from '@/data/site';
import { useBookingMode } from './BookingChooser';

interface BookingFormProps {
  defaultTherapist?: string;
  therapistOptions?: { name: string; id: string }[];
  defaultEnquiry?: (typeof serviceLinks)[number]['enquiry'];
  title?: string;
}

export default function BookingForm({ 
  defaultTherapist = 'any', 
  defaultEnquiry = 'Individual Therapy',
  title,
  therapistOptions,
}: BookingFormProps) {
  const { singleCalendar, therapists } = useBookingMode();
  const availableTherapists = therapistOptions ?? therapists.map(({ id, name }) => ({ id, name }));
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    contactMethod: 'Email',
    enquiryType: String(defaultEnquiry),
    message: '',
    therapist: defaultTherapist,
    consent: false
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setErrorMessage('Please consent to be contacted to submit the form.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (result.success) {
        setStatus('success');
      } else {
        setErrorMessage(result.error || 'Failed to submit booking inquiry.');
        setStatus('error');
      }
    } catch {
      setErrorMessage('An error occurred. Please try again.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className={styles.formContainer}>
        <div className={styles.successMessage} role="status">
          <div className={styles.successIcon}>✓</div>
          <h2 className={styles.title}>Enquiry sent</h2>
          <p>Your booking inquiry has been recorded successfully.</p>
          <p className={styles.subtitle}>We typically respond within 24-48 hours via your preferred contact method ({formData.contactMethod}).</p>
          <button 
            className={`site-button ${styles.submitBtn}`}
            onClick={() => {
              setFormData({
                name: '',
                email: '',
                phone: '',
                contactMethod: 'Email',
                enquiryType: String(defaultEnquiry),
                message: '',
                therapist: defaultTherapist,
                consent: false
              });
              setStatus('idle');
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formContainer}>
      {title ? <h3 className={styles.title}>{title}</h3> : <h2 className={styles.title}>Book a session</h2>}

      
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="name">Full Name *</label>
          <input 
            type="text" 
            id="name" 
            name="name"
            autoComplete="name"
            required 
            placeholder="Your name"
            className={styles.input}
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="email">Email Address *</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              autoComplete="email"
              required 
              placeholder="your.email@example.com"
              className={styles.input}
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="phone">Phone number{formData.contactMethod === 'WhatsApp' ? ' *' : ''}</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone"
              autoComplete="tel"
              required={formData.contactMethod === 'WhatsApp'}
              placeholder="e.g. +91 98765 43210"
              className={styles.input}
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label} id="contactMethodLabel" htmlFor="contactMethod">Contact Method</label>
            <Select
              id="contactMethod"
              name="contactMethod"
              labelId="contactMethodLabel"
              value={formData.contactMethod}
              options={[{ value: 'WhatsApp', label: 'WhatsApp' }, { value: 'Email', label: 'Email' }]}
              onValueChange={(contactMethod) => setFormData((prev) => ({ ...prev, contactMethod }))}
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} id="enquiryTypeLabel" htmlFor="enquiryType">Enquiry Type</label>
            <Select
              id="enquiryType"
              name="enquiryType"
              labelId="enquiryTypeLabel"
              value={formData.enquiryType}
              options={serviceLinks.map(({ title, enquiry }) => ({ value: enquiry, label: title }))}
              onValueChange={(enquiryType) => setFormData((prev) => ({ ...prev, enquiryType }))}
            />
          </div>
        </div>

        {!singleCalendar && availableTherapists.length > 0 && (
          <div className={styles.formGroup}>
            <label className={styles.label} id="therapistLabel" htmlFor="therapist">Preferred Therapist</label>
            <Select
              id="therapist"
              name="therapist"
              labelId="therapistLabel"
              value={formData.therapist}
              options={[
                { value: 'any', label: 'No preference' },
                ...availableTherapists.map(({ id, name }) => ({ value: id, label: name })),
              ]}
              onValueChange={(therapist) => setFormData((prev) => ({ ...prev, therapist }))}
            />
          </div>
        )}

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="message">Message / Preferences</label>
          <textarea 
            id="message" 
            name="message" 
            placeholder="Let us know your availability or any preferences. (Please do not share sensitive emergency details here.)"
            className={styles.textarea}
            value={formData.message}
            onChange={handleChange}
          />
        </div>

        <div className={styles.disclaimer}>
          <strong>Please note:</strong> Ankahee offers scheduled therapy and counselling. If you are experiencing a mental health crisis, feel like you might hurt yourself or someone else, or need urgent support, please reach out to your nearest hospital or access instant helpline directories on <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">findahelpline.com</a>. You do not have to carry it alone.
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input 
              type="checkbox" 
              name="consent" 
              required
              className={styles.checkbox}
              checked={formData.consent}
              onChange={handleChange}
            />
            I consent to being contacted by Ankahee therapists at the provided email/WhatsApp number.
          </label>
        </div>

        {status === 'error' && (
          <p className={styles.error} role="alert">
            {errorMessage}
          </p>
        )}

        <button 
          type="submit" 
          className={`site-button ${styles.submitBtn}`}
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Submitting...' : 'Send enquiry'}
        </button>
      </form>
    </div>
  );
}
