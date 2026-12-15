'use client';

import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { bookingWindow } from '@/data/booking';
import styles from './TherapistBooking.module.css';

const monthLabel = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', month: 'long', year: 'numeric' });
const dayLabel = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const dayOffsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

export default function BookingCalendar({ initialDate, selected, busy, headingLevel: Heading, onSelect }: {
  initialDate: string;
  selected: string;
  busy: boolean;
  headingLevel: 'h2' | 'h3';
  onSelect: (day: string, fromPointer: boolean) => void;
}) {
  const [month, setMonth] = useState(initialDate.slice(0, 7));
  const [focusDay, setFocusDay] = useState(selected);
  const { today, lastDay } = bookingWindow(new Date(`${initialDate}T12:00:00Z`));
  const first = new Date(`${month}-01T00:00:00Z`);
  const precedingDays = (first.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();

  function changeMonth(offset: number) {
    const nextMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + offset, 1)).toISOString().slice(0, 7);
    setMonth(nextMonth);
    setFocusDay(nextMonth === selected.slice(0, 7) ? selected : nextMonth === today.slice(0, 7) ? today : `${nextMonth}-01`);
  }

  function moveDay(event: KeyboardEvent<HTMLButtonElement>, day: number) {
    const offset = dayOffsets[event.key as keyof typeof dayOffsets];
    if (!offset) return;
    event.preventDefault();
    const target = event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-day="${day + offset}"]:not(:disabled)`);
    target?.focus();
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.calendarHeader}>
        <Heading className={styles.monthTitle} aria-live="polite">{monthLabel.format(first)}</Heading>
        <div className={styles.monthActions}>
          <button type="button" aria-label="Previous month" disabled={busy || month <= today.slice(0, 7)} onClick={() => changeMonth(-1)}>
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next month" disabled={busy || month >= lastDay.slice(0, 7)} onClick={() => changeMonth(1)}>
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={styles.days} role="group" aria-label={`Choose a date in ${monthLabel.format(first)}`}>
        {weekdays.map((weekday) => <span key={weekday} className={styles.weekday} aria-hidden="true">{weekday}</span>)}
        {Array.from({ length: precedingDays }, (_, index) => <span key={`pad-${index}`} aria-hidden="true" />)}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const value = `${month}-${String(day).padStart(2, '0')}`;
          return (
            <button
              type="button"
              key={value}
              className={styles.day}
              data-day={day}
              aria-label={`${dayLabel.format(new Date(`${value}T00:00:00Z`))}${value === today ? ', today' : ''}`}
              aria-current={value === today ? 'date' : undefined}
              aria-pressed={selected === value}
              disabled={busy || value < today || value > lastDay}
              tabIndex={focusDay === value ? 0 : -1}
              onFocus={() => setFocusDay(value)}
              onClick={(event) => onSelect(value, event.detail > 0)}
              onKeyDown={(event) => moveDay(event, day)}
            >{day}</button>
          );
        })}
      </div>
    </div>
  );
}
