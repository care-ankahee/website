'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { bookingProfileHref } from '@/data/booking';
import styles from './BookingChooser.module.css';

export type BookableTherapist = {
  id: string;
  name: string;
  role?: string;
  headshot?: string;
  description?: string;
  profileSlug?: string;
};

const BookingMode = createContext<{
  open: (opener: HTMLButtonElement) => void;
  singleCalendar: boolean;
  therapists: BookableTherapist[];
}>({
  open() {},
  singleCalendar: false,
  therapists: [],
});
const dialogId = 'choose-a-therapist';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseBookableTherapists(payload: unknown): BookableTherapist[] | null {
  if (!Array.isArray(payload)) return null;
  const parsed: BookableTherapist[] = [];

  for (const member of payload) {
    if (!isRecord(member) || typeof member.id !== 'number' || !Number.isSafeInteger(member.id) || member.id <= 0 ||
        typeof member.full_name !== 'string' || !member.full_name.trim() || typeof member.calendar_connected !== 'boolean') {
      return null;
    }
    if (member.calendar_connected) parsed.push({ id: String(member.id), name: member.full_name.trim() });
  }
  return parsed;
}

async function fetchBookableTeam(signal?: AbortSignal) {
  const response = await fetch('/api/booking/team', { cache: 'no-store', signal });
  if (!response.ok) throw new Error('Unable to load public therapist choices');
  const parsed = parseBookableTherapists(await response.json());
  if (!parsed) throw new Error('Invalid public therapist response');
  return parsed;
}

function focusCalendar() {
  document.getElementById('booking-form')?.focus({ preventScroll: true });
}

export function BookingChooser({ children, therapists, singleCalendar, teamEnabled }: {
  children: ReactNode; therapists: BookableTherapist[]; singleCalendar: boolean; teamEnabled: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const navigating = useRef(false);
  const calendarPath = useRef<string>(null);
  const pathname = usePathname();
  const [bookableTherapists, setBookableTherapists] = useState(therapists);
  const [teamState, setTeamState] = useState<'idle' | 'loading' | 'ready' | 'error'>(teamEnabled ? 'idle' : 'ready');
  const teamRequestInFlight = useRef(false);
  useEffect(() => {
    if (calendarPath.current === pathname) {
      calendarPath.current = null;
      focusCalendar();
    }
  }, [pathname]);

  async function loadTeam() {
    if (teamRequestInFlight.current) return;
    teamRequestInFlight.current = true;
    setTeamState('loading');
    try {
      setBookableTherapists(await fetchBookableTeam());
      setTeamState('ready');
    } catch {
      setBookableTherapists([]);
      setTeamState('error');
    } finally {
      teamRequestInFlight.current = false;
    }
  }

  useEffect(() => {
    if (!teamEnabled) return;
    const controller = new AbortController();
    let active = true;
    teamRequestInFlight.current = true;
    void fetchBookableTeam(controller.signal).then((team) => {
      if (active) {
        setBookableTherapists(team);
        setTeamState('ready');
      }
    }).catch(() => {
      if (active) {
        setBookableTherapists([]);
        setTeamState('error');
      }
    }).finally(() => {
      if (active) teamRequestInFlight.current = false;
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, [teamEnabled]);

  function open(button: HTMLButtonElement) {
    if (dialog.current?.open) return;
    opener.current = button;
    navigating.current = false;
    calendarPath.current = null;
    dialog.current?.showModal();
    heading.current?.focus();
    if (teamEnabled) void loadTeam();
  }

  function closeForNavigation(targetCalendar?: string) {
    navigating.current = true;
    dialog.current?.close();
    if (targetCalendar === pathname) requestAnimationFrame(focusCalendar);
    else calendarPath.current = targetCalendar ?? null;
  }

  function restoreFocus() {
    if (navigating.current) return;
    if (opener.current?.getClientRects().length) {
      opener.current.focus();
    } else {
      document.querySelector<HTMLElement>('[data-booking-focus-fallback]')?.focus();
    }
  }

  return (
    <BookingMode.Provider value={{ open, singleCalendar, therapists: bookableTherapists }}>
      {children}
      <dialog
        ref={dialog}
        id={dialogId}
        aria-labelledby="booking-chooser-title"
        className={styles.dialog}
        data-lenis-prevent
        onClose={restoreFocus}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className={styles.content}>
          <div className={styles.header}>
            <h2 ref={heading} id="booking-chooser-title" tabIndex={-1}>Choose a therapist</h2>
            <button type="button" className={styles.close} aria-label="Close therapist selection" onClick={() => dialog.current?.close()}>
              <X size={22} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <ul className={styles.therapists} aria-busy={teamState === 'loading' || teamState === 'idle'}>
            {teamEnabled && (teamState === 'loading' || teamState === 'idle') && (
              <li className={styles.empty} role="status">Checking which therapists have online appointment times…</li>
            )}
            {teamEnabled && teamState === 'error' && <li className={styles.empty}>
              <p role="alert">We couldn’t load therapist choices just now.</p>
              <Link className="site-link" href="/#consultation-form" onNavigate={() => closeForNavigation()}>
                Contact us instead
              </Link>
              <button type="button" className={styles.retry} onClick={() => void loadTeam()}>Try again</button>
            </li>}
            {teamEnabled && teamState === 'ready' && !bookableTherapists.length && <li className={styles.empty}>
              <p role="status">No therapists are available for online booking right now.</p>
              <Link className="site-link" href="/#consultation-form" onNavigate={() => closeForNavigation()}>
                Contact us instead
              </Link>
              <button type="button" className={styles.retry} onClick={() => void loadTeam()}>Check again</button>
            </li>}
            {!teamEnabled && !bookableTherapists.length && <li className={styles.empty}>
              <p>Online appointment times are unavailable right now.</p>
              <Link className="site-link" href="/#consultation-form" onNavigate={() => closeForNavigation()}>
                Contact us instead
              </Link>
            </li>}
            {teamState === 'ready' && bookableTherapists.map(({ id, name, role, headshot, description, profileSlug }) => {
              const path = profileSlug ? `/therapist/${profileSlug}` : `/book/${encodeURIComponent(id)}`;
              const availabilityHref = profileSlug
                ? bookingProfileHref(profileSlug)
                : `/book/${encodeURIComponent(id)}#booking-form`;
              return (
                <li className={`${styles.therapist} ${!headshot ? styles.therapistWithoutPortrait : ''}`} key={id}>
                  {headshot && <Image alt="" src={headshot} width={80} height={80} className={styles.portrait} />}
                  <div>
                    <h3>{name}</h3>
                    {role && <p className={styles.role}>{role}</p>}
                    {description && <p className={styles.description}>{description}</p>}
                    <div className={styles.actions}>
                      <Link className="site-button" href={availabilityHref} onNavigate={() => closeForNavigation(path)} aria-label={`See availability for ${name}`}>
                        See availability <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                      {profileSlug && <Link className="site-link" href={path} onNavigate={() => closeForNavigation()} aria-label={`View more about ${name}`}>View more</Link>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </BookingMode.Provider>
  );
}

export function useBookingMode() {
  return useContext(BookingMode);
}

export function BookSessionButton({ children = 'Book a session', className = 'site-button' }: { children?: ReactNode; className?: string }) {
  const { open, singleCalendar } = useContext(BookingMode);
  if (singleCalendar) return <Link className={className} href="/book/organization#booking-form">{children}</Link>;
  return (
    <button type="button" className={className} aria-haspopup="dialog" aria-controls={dialogId} onClick={(event) => open(event.currentTarget)}>
      {children}
    </button>
  );
}
