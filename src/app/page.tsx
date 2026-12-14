import WhatsAppIcon from '@/components/WhatsAppIcon';
import LinkedInIcon from '@/components/LinkedInIcon';
import { Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { BookSessionButton } from '@/components/BookingChooser';
import GeneralEnquiry from '@/components/GeneralEnquiry';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ServiceDirectory from '@/components/ServiceDirectory';
import { contact, individualSessionFee } from '@/data/site';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <h1 id="hero-title">
              Between where you are and where you <span className={styles.taglineHighlight}>want to be</span>
            </h1>
            <p>Online therapy and counselling across India. Wherever you find yourself right now, we are here to help you explore, understand, and find your way forward.</p>
          </div>
          <div className={styles.actions}>
            <BookSessionButton />
            <Link className="site-link" href="#consultation-form">Contact us</Link>
          </div>
          <Image
            className={styles.heroArt}
            src="/ankahee-feelings.svg"
            alt=""
            width={1250}
            height={500}
            priority
            unoptimized
          />
        </section>

        <section className={styles.welcome} aria-labelledby="welcome-title" id="welcome">
          <div className={styles.wrap}>
            <h2 id="welcome-title">Everyone is welcome here</h2>
            <p>Between the things we feel and the things we eventually find words for, there&apos;s often a lot left unsaid, unexplored, and unprocessed.</p>
            <p>At Ankahee, we create space for those conversations. Our therapists approach your experiences with warmth, curiosity, and an understanding of the social, cultural, and political contexts that shape how we experience the world.</p>
            <Link className="site-link" href="/about">Get to know us</Link>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.split} ${styles.services}`} id="services" aria-labelledby="services-title">
          <div className="sticky-section-intro">
            <h2 id="services-title">Services</h2>
            <p>Therapy, workplace wellbeing, and spaces to learn and connect.</p>
          </div>
          <ServiceDirectory />
        </section>

        <section id="pricing" className={styles.pricing} aria-labelledby="pricing-title">
          <div className={`${styles.wrap} ${styles.split}`}>
            <h2 id="pricing-title">Individual therapy fees</h2>
            <div>
              <p className={styles.fee}>{individualSessionFee}</p>
              <Link className="site-link" href="/services/individual-therapy">Explore individual therapy</Link>
            </div>
          </div>
        </section>

        <section id="booking" className={styles.booking} aria-labelledby="consultation-form">
          <div className={`${styles.wrap} ${styles.split}`}>
            <div>
              <h2 id="consultation-form">Request a consultation</h2>
              <p>Talk to us about the support you’re looking for and where to start.</p>
              <div className={styles.actions}>
                <a className="site-link" href={contact.whatsapp}><WhatsAppIcon />WhatsApp</a>
                <a className="site-link" href={`mailto:${contact.email}`}><Mail size={18} strokeWidth={1.8} aria-hidden="true" />Email us</a>
                <a className="site-link" href={contact.linkedin}><LinkedInIcon />LinkedIn</a>
              </div>
            </div>
            <GeneralEnquiry />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
