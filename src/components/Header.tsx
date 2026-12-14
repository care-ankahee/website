'use client';

import WhatsAppIcon from '@/components/WhatsAppIcon';
import LinkedInIcon from '@/components/LinkedInIcon';
import { Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BookSessionButton } from './BookingChooser';
import { usePathname } from 'next/navigation';
import { consultationHref, contact, serviceLinks } from '@/data/site';
import styles from './Header.module.css';

type Menu = 'services' | 'contact';

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<Menu | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const contactButton = useRef<HTMLButtonElement>(null);

  function closeNavigation() {
    setActiveMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (activeMenu) {
        setActiveMenu(null);
        (activeMenu === 'services' ? servicesButton : contactButton).current?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        mobileButton.current?.focus();
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [activeMenu, mobileOpen]);

  return (
    <header ref={header} className={styles.header} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeNavigation();
    }}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} aria-label="Ankahee home" onClick={closeNavigation}>
          <Image src="/short-logo.png" alt="" width={40} height={40} priority />
          <span>Ankahee<small>Therapy</small></span>
        </Link>

        <button
          ref={mobileButton}
          data-booking-focus-fallback
          className={styles.mobileToggle}
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => mobileOpen ? closeNavigation() : setMobileOpen(true)}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d={mobileOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'} />
          </svg>
        </button>

        <nav id="primary-navigation" aria-label="Main navigation" data-lenis-prevent className={styles.nav} data-open={mobileOpen}>
          <Link href="/" className={styles.navLink} aria-current={pathname === '/' ? 'page' : undefined} onClick={closeNavigation}>Home</Link>

          <div className={styles.dropdown}>
            <button
              ref={servicesButton}
              className={styles.navLink}
              type="button"
              aria-expanded={activeMenu === 'services'}
              aria-controls="service-links"
              onClick={() => setActiveMenu(activeMenu === 'services' ? null : 'services')}
            >
              Services <Chevron />
            </button>
            <ul id="service-links" className={styles.panel} hidden={activeMenu !== 'services'}>
              <li><Link href="/services" onClick={closeNavigation}>All services <Arrow /></Link></li>
              {serviceLinks.map(({ slug, title }) => {
                const href = `/services/${slug}`;
                return <li key={slug}><Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={closeNavigation}>{title}<Arrow /></Link></li>;
              })}
            </ul>
          </div>

          <Link href="/#pricing" className={styles.navLink} onClick={closeNavigation}>Pricing</Link>
          <div className={styles.dropdown}>
            <button
              ref={contactButton}
              className={styles.navLink}
              type="button"
              aria-expanded={activeMenu === 'contact'}
              aria-controls="contact-links"
              onClick={() => setActiveMenu(activeMenu === 'contact' ? null : 'contact')}
            >
              Contact Us <Chevron />
            </button>
            <ul id="contact-links" className={styles.panel} hidden={activeMenu !== 'contact'}>
              <li><a href={contact.whatsapp} onClick={closeNavigation}><span className={styles.contactLabel}><WhatsAppIcon />WhatsApp</span><Arrow /></a></li>
              <li><a href={`mailto:${contact.email}`} onClick={closeNavigation}><span className={styles.contactLabel}><Mail size={18} strokeWidth={1.8} aria-hidden="true" />Email</span><Arrow /></a></li>
              <li><a href={contact.linkedin} onClick={closeNavigation}><span className={styles.contactLabel}><LinkedInIcon />LinkedIn</span><Arrow /></a></li>
              <li><Link href={consultationHref} onClick={closeNavigation}>Request a consultation <Arrow /></Link></li>
            </ul>
          </div>

          <Link href="/about" className={styles.navLink} aria-current={pathname === '/about' ? 'page' : undefined} onClick={closeNavigation}>About</Link>
          <BookSessionButton />
        </nav>
      </div>
    </header>
  );
}

function Chevron() {
  return (
    <svg className={styles.chevron} aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className={styles.arrow} aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
