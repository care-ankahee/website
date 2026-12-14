import { BriefcaseBusiness, Languages, Mail, Users } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import React from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TherapistBooking from '@/components/TherapistBooking';
import { findProfileMember, getBookingWorkspace, getCrmTeam } from '@/lib/bookingCrm';
import BehindTheCouchCarousel from '@/components/BehindTheCouchCarousel';
import { getTherapistBySlug, getBehindTheCouchQAs } from '@/lib/sanity';
import { bookingDate } from '@/data/booking';
import { contact, individualSessionFee } from '@/data/site';
import styles from './page.module.css';


interface TherapistPageProps {
  params: Promise<{ slug: string }>;
}

const modalityDescriptions: Record<string, string> = {
  'Internal Family Systems (IFS)': 'Helps you understand the different parts of yourself with curiosity instead of judgment.',
  'Cognitive Behaviour Therapy (CBT)': 'Looks at how thoughts, feelings, and actions influence each other, and where small shifts may help.',
  'Dialectical Behaviour Therapy (DBT)': 'Offers practical skills for emotional intensity, grounding, communication, and distress tolerance.',
  'Grief Therapy': 'Creates room to carry loss with gentleness, without forcing a fixed timeline for healing.',
  'Trauma-Informed Approach': 'Moves at a pace that protects safety, choice, and trust while making sense of difficult experiences.',
  'Cognitive Analytic Therapy (CAT)': 'Maps recurring patterns in relationships and self-understanding so new responses become possible.',
  'Emotionally Focused Individual Therapy (EFIT)': 'Explores emotional patterns and attachment needs with warmth and clarity.',
  'Trauma-Informed Relational Practice': 'Keeps safety, context, and relationship at the centre of therapeutic work.'
};

export default async function TherapistPage({ params }: TherapistPageProps) {
  const resolvedParams = await params;
  const therapist = await getTherapistBySlug(resolvedParams.slug);

  if (!therapist) {
    notFound();
  }

  const workspace = getBookingWorkspace();
  const [behindTheCouch, roster] = await Promise.all([
    getBehindTheCouchQAs(resolvedParams.slug),
    workspace?.therapistOrganization ? getCrmTeam(workspace).catch(() => null) : [],
  ]);
  const hasOnlineBooking = roster !== null && findProfileMember(roster, therapist.slug)?.connected === true;
  const canCheckAvailability = hasOnlineBooking || roster === null;
  const firstName = therapist.name.split(' ')[0];
  const email = therapist.email || contact.email;


  return (
    <div className={styles.container}>
      <Header />

      <main>
        <section className={styles.profileHeader}>
          <div className={styles.headerContent}>
            <div className={styles.imageWrapper}>
              <Image
                src={therapist.headshot}
                alt={therapist.name}
                fill
                sizes="(max-width: 360px) 90vw, 300px"
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
            <div className={styles.basicInfo}>
              <h1 className={styles.name}>
                {therapist.name}
                <span className={styles.pronouns}>{therapist.pronouns}</span>
              </h1>
              <p className={styles.role}>{therapist.role}</p>
              <p style={{ color: '#5d564c', fontSize: '1.05rem', maxWidth: '700px' }}>
                {therapist.shortBio}
              </p>
              <div className={styles.quickStats}>
                <div className={styles.statBadge}>
                  <BriefcaseBusiness size={17} aria-hidden="true" /> {therapist.experience}
                </div>
                <div className={styles.statBadge}>
                  <Languages size={17} aria-hidden="true" /> {therapist.languages.join(', ')}
                </div>
                <div className={styles.statBadge}>
                  <Users size={17} aria-hidden="true" /> {therapist.ageGroups}
                </div>
              </div>
              <a className={`site-button ${styles.profileBookingLink}`} href="#booking-form">{hasOnlineBooking ? 'Book with' : 'Contact'} {firstName}</a>
            </div>
          </div>
        </section>

        <section id="booking-form" tabIndex={-1} className={styles.booking} aria-labelledby="therapist-booking-title">
          <div className={styles.bookingRow}>
            <div>
              <h2 id="therapist-booking-title">Book with {firstName}</h2>
              <p>{hasOnlineBooking ? 'Choose a date and request a time for individual therapy.' : 'Individual therapy appointments'}</p>
            </div>
            <a className={hasOnlineBooking ? 'site-link' : 'site-button'} href={`mailto:${email}?subject=${encodeURIComponent(`Session enquiry for ${therapist.name}`)}`}>
              <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
              Email {firstName}
            </a>
          </div>
          <TherapistBooking slug={therapist.slug} therapistName={firstName} initialDate={bookingDate()} online={canCheckAvailability} />
          {therapist.slug === 'reetika-shah' && (
            <p className={styles.couplesLink} id="couples-enquiry">
              <a className="site-link" href={`mailto:${email}?subject=Couples%20counselling%20enquiry`}>
                <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                Ask {firstName} about couples counselling
              </a>
            </p>
          )}
        </section>

        {/* Main Grid Content */}
        <div className={styles.grid}>
          <div className={styles.mainContent}>

            {/* Philosophy */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Therapeutic Philosophy</h2>
              <div className={styles.philosophyQuote}>
                &ldquo;{therapist.philosophy}&rdquo;
              </div>
            </section>

            {/* Full Biography */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>About Me</h2>
              {therapist.fullBio.map((paragraph: string, i: number) => (
                <p key={i} className={styles.bioParagraph}>
                  {paragraph}
                </p>
              ))}
            </section>

            {/* Specialisations */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Areas of Support</h2>
              <div className={styles.tags}>
                {therapist.specialisations.map((spec: string, i: number) => (
                  <span key={i} className={styles.tag}>{spec}</span>
                ))}
              </div>
            </section>

            {/* Modalities */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Therapeutic Modalities</h2>
              <div className={styles.modalityGrid}>
                {therapist.modalities.map((mod) => (
                  <article key={mod} className={styles.modalityCard}>
                    <h3>{mod}</h3>
                    <p>{modalityDescriptions[mod] ?? 'A collaborative approach chosen around your needs, pace, and goals.'}</p>
                  </article>
                ))}
              </div>
            </section>

          </div>

          {/* Session details and therapist Q&A */}
          <aside className={styles.sidebar}>
            <div className={styles.btcContainer} style={{ padding: '2rem' }}>
              <h3 className={styles.sectionTitle} style={{ fontSize: '1.3rem', marginBottom: '1.25rem' }}>Session Details</h3>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <span className={styles.bullet}>•</span>
                  <div>
                    <strong>Formats:</strong> {therapist.formats}
                  </div>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.bullet}>•</span>
                  <div>
                    <strong>Individual therapy:</strong> {individualSessionFee}
                  </div>
                </li>
                <li className={styles.listItem}>
                  <span className={styles.bullet}>•</span>
                  <div>
                    <strong>Availability:</strong> {therapist.availability}
                  </div>
                </li>
              </ul>
            </div>

            {/* Behind the Couch Q&A */}
            {behindTheCouch.length > 0 && (
              <section className={styles.btcContainer}>
                <h2 className={styles.sectionTitle}>Behind the Couch</h2>
                <p style={{ fontSize: '0.9rem', color: '#6d665b', marginTop: '0.5rem' }}>A little glimpse into who I am outside the therapy room.</p>
                <BehindTheCouchCarousel items={behindTheCouch} />
              </section>
            )}
          </aside>
        </div>

        <section className={styles.contactStrip} aria-labelledby="profile-contact-title">
          <div className={styles.contactContent}>
            <div>
              <h2 id="profile-contact-title">Still have questions?</h2>
              <p>Get in touch if you’d like to talk through where to start.</p>
            </div>
            <div className={styles.contactActions}>
              <a className="site-link" href={`mailto:${contact.email}`}><Mail size={18} strokeWidth={1.8} aria-hidden="true" />Email {contact.email}</a>
              <a className="site-button" href={contact.whatsapp}><WhatsAppIcon />Message us on WhatsApp</a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
