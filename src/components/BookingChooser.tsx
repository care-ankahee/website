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
  connected: boolean;
  role?: string;
  headshot?: string;
  description?: string;
  profileSlug?: string;
  socialLinks?: Record<string, string>;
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

function safePublicUrl(value: unknown) {
  if (typeof value !== 'string') return undefined;
  try {
    const url = new URL(value);
    const localHost = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if ((url.protocol !== 'https:' && !(localHost && url.protocol === 'http:')) || url.username || url.password) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

function parseBookableTherapists(payload: unknown): BookableTherapist[] | null {
  if (!Array.isArray(payload)) return null;
  const parsed: BookableTherapist[] = [];

  for (const member of payload) {
    if (!isRecord(member) || typeof member.id !== 'number' || !Number.isSafeInteger(member.id) || member.id <= 0 ||
        typeof member.full_name !== 'string' || !member.full_name.trim() || typeof member.calendar_connected !== 'boolean') {
      return null;
    }
    const socialLinks: Record<string, string> = {};
    if (isRecord(member.social_links)) {
      for (const [key, value] of Object.entries(member.social_links)) {
        if (!/^[a-z0-9][a-z0-9_]{0,39}$/.test(key)) continue;
        const url = safePublicUrl(value);
        if (url) socialLinks[key] = url;
      }
    }

    parsed.push({
      id: String(member.id),
      name: member.full_name.trim(),
      connected: member.calendar_connected,
      headshot: safePublicUrl(
        member.profile_photo_url ?? member.profilePhotoUrl ?? member.photo_url ?? member.avatar_url,
      ),
      description: typeof member.description === 'string' ? member.description.trim() || undefined : undefined,
      socialLinks: Object.keys(socialLinks).length ? socialLinks : undefined,
    });
  }
  return parsed;
}

async function fetchPublicTeam(signal?: AbortSignal) {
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
  const [publicTherapists, setPublicTherapists] = useState(therapists);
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
      setPublicTherapists(await fetchPublicTeam());
      setTeamState('ready');
    } catch {
      setPublicTherapists([]);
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
    void fetchPublicTeam(controller.signal).then((team) => {
      if (active) {
        setPublicTherapists(team);
        setTeamState('ready');
      }
    }).catch(() => {
      if (active) {
        setPublicTherapists([]);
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
    <BookingMode.Provider value={{ open, singleCalendar, therapists: publicTherapists }}>
      {children}
      <dialog
        ref={dialog}
        id={dialogId}
        aria-labelledby="booking-chooser-title"
        className={styles.dialog}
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
              <li className={styles.loadingState} role="status">
                <span className={styles.loadingLabel}>Checking which therapists have online appointment times…</span>
                <ul className={styles.skeletonList} aria-hidden="true">
                  {[1, 2, 3].map((item) => (
                    <li className={styles.skeletonTherapist} key={item}>
                      <span className={styles.skeletonPortrait} />
                      <span className={styles.skeletonCopy}>
                        <span className={styles.skeletonLine} />
                        <span className={`${styles.skeletonLine} ${styles.skeletonLineShort}`} />
                        <span className={`${styles.skeletonLine} ${styles.skeletonLineButton}`} />
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            )}
            {teamEnabled && teamState === 'error' && <li className={styles.empty}>
              <p role="alert">We couldn’t load therapist choices just now.</p>
              <Link className="site-link" href="/#consultation-form" onNavigate={() => closeForNavigation()}>
                Contact us instead
              </Link>
              <button type="button" className={styles.retry} onClick={() => void loadTeam()}>Try again</button>
            </li>}
            {teamEnabled && teamState === 'ready' && !publicTherapists.length && <li className={styles.empty}>
              <p role="status">No therapists are available for online booking right now.</p>
              <Link className="site-link" href="/#consultation-form" onNavigate={() => closeForNavigation()}>
                Contact us instead
              </Link>
              <button type="button" className={styles.retry} onClick={() => void loadTeam()}>Check again</button>
            </li>}
            {!teamEnabled && !publicTherapists.length && <li className={styles.empty}>
              <p>Online appointment times are unavailable right now.</p>
              <Link className="site-link" href="/#consultation-form" onNavigate={() => closeForNavigation()}>
                Contact us instead
              </Link>
            </li>}
            {teamState === 'ready' && publicTherapists.map(({ id, name, connected, role, headshot, description, profileSlug, socialLinks }) => {
              const path = profileSlug ? `/therapist/${profileSlug}` : `/book/${encodeURIComponent(id)}`;
              const availabilityHref = profileSlug
                ? bookingProfileHref(profileSlug)
                : `/book/${encodeURIComponent(id)}#booking-form`;
              const socials = Object.entries(socialLinks ?? {});
              return (
                <li className={`${styles.therapist} ${!headshot ? styles.therapistWithoutPortrait : ''}`} key={id}>
                  {headshot && (
                    <div className={styles.portraitFrame}>
                      <Image alt="" src={headshot} fill sizes="80px" className={styles.portrait} unoptimized />
                    </div>
                  )}
                  <div>
                    <h3>{name}</h3>
                    {role && <p className={styles.role}>{role}</p>}
                    {description && <p className={styles.description}>{description}</p>}
                    {socials.length > 0 && (
                      <ul className={styles.socials} aria-label={`${name} social links`}>
                        {socials.map(([network, url]) => (
                          <li key={network}>
                            <a href={url} target="_blank" rel="noopener noreferrer"
                              aria-label={`${name} on ${network.replaceAll('_', ' ')} (opens in a new tab)`}>
                              {network === 'x' ? 'X' : network.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className={styles.actions}>
                      {connected ? (
                        <Link className="site-button" href={availabilityHref} onNavigate={() => closeForNavigation(path)} aria-label={`See availability for ${name}`}>
                          See availability <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
                        </Link>
                      ) : (
                        <>
                          <p className={styles.unavailable}>Online booking is unavailable for this therapist.</p>
                          <Link className="site-link" href="/#consultation-form" onNavigate={() => closeForNavigation()}>
                            Contact us
                          </Link>
                        </>
                      )}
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
