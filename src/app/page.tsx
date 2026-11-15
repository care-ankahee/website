import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';
import { faqData } from '@/data/db';
import styles from './page.module.css';

const services = [
  { title: 'Individual Therapy', href: '/services#individual-therapy', description: 'Online support for anxiety, stress, trauma, grief, relationships, identity, and life transitions.' },
  { title: 'Couples Therapy', href: '/services#couples-therapy', description: 'A supportive space to understand patterns, work through conflict, and strengthen connection.' },
  { title: 'Employee Assistance (EAP)', href: '/services#employee-assistance', description: 'Counselling, workshops, and wellbeing programmes for organisations.' },
  { title: 'Workshops', href: '/services#workshops', description: 'Interactive sessions on emotional wellbeing, boundaries, stress, and resilience.' },
  { title: 'Training Programmes', href: '/services#training-programmes', description: 'Learning experiences for students and early-career mental health professionals.' },
];

const processSteps = [
  { title: 'Reach out', description: 'Drop us a message on Instagram or WhatsApp to get connected with a suitable therapist on our team.' },
  { title: 'Book your appointment', description: 'Choose a convenient slot with your therapist and confirm your session by making the payment.' },
  { title: 'Pay and confirm', description: 'Make your payment using UPI or another payment method that is convenient for you.' },
  { title: 'Pre-session process', description: 'Your therapist will share a consent form. Once you sign it, they will share the session link.' },
  { title: 'Session', description: 'Meet your therapist online and begin wherever you are.' },
];

function PhoneIllustration() {
  return (
    <svg className={styles.phoneIllustration} viewBox="0 0 180 220" role="img" aria-label="A phone showing a message conversation">
      <rect x="48" y="8" width="84" height="185" rx="18" fill="var(--color-purple)" stroke="var(--foreground)" strokeWidth="5" />
      <rect x="57" y="28" width="66" height="145" rx="8" fill="var(--background)" />
      <rect x="77" y="17" width="26" height="4" rx="2" fill="var(--foreground)" />
      <rect x="66" y="45" width="45" height="22" rx="8" fill="var(--color-sage)" />
      <path d="M75 54h27m-27 6h18" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round" />
      <rect x="72" y="78" width="42" height="26" rx="8" fill="var(--color-teal)" />
      <path d="M81 87h24m-24 7h16" stroke="var(--background)" strokeWidth="3" strokeLinecap="round" />
      <rect x="65" y="115" width="48" height="23" rx="8" fill="var(--color-sage)" />
      <path d="M74 124h29m-29 6h19" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="89" cy="184" r="3" fill="var(--foreground)" />
      <path d="M30 71h9m-5-4v9m116 62h9m-5-4v9M29 165c9-9 18-9 25 0m92-121c8-8 16-8 23 0" stroke="var(--color-peach)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="143" cy="184" r="13" fill="var(--color-gold)" />
      <path d="M139 184q4-7 8 0-4 7-8 0" fill="var(--foreground)" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className={styles.container}>
      <Header />
      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>A space to feel heard</p>
            <h1 id="hero-title" className={styles.heroTitle}>Between where you are and where you want to be</h1>
            <p className={styles.heroText}>Wherever you find yourself right now, we are here to help you explore, understand, and find your way forward.</p>
          </div>
          <div className={styles.heroArt}>
            <Image src="/ankahee-feelings.svg" alt="Five gentle feelings, shown as colorful animated characters" width={1250} height={500} priority unoptimized className={styles.heroFeelings} />
          </div>
          <div className={styles.heroActions}>
            <Link href="/team" className={styles.heroButton}>Book a Session</Link>
            <Link href="#consultation-form" className={styles.discoveryLink}>Request a discovery call</Link>
            <a href="#welcome" className={styles.scrollCue}>Scroll down <span aria-hidden="true">⌄</span></a>
          </div>
        </section>

        <section id="welcome" className={styles.welcomeSection} aria-labelledby="welcome-title">
          <div className={styles.waveTop} aria-hidden="true"><span /><span /><span /></div>
          <div className={styles.welcomeContent}>
            <span className={styles.eyebrow}>Welcome to Ankahee</span>
            <h2 id="welcome-title">Everyone is welcome here</h2>
            <p>Between the things we feel and the things we eventually find words for, there&apos;s often a lot left unsaid, unexplored, and unprocessed.</p>
            <p>At Ankahee, we create space for those conversations. We bring together qualified, open-minded therapists who approach your experiences with warmth, curiosity, and an understanding of the social, cultural, and political contexts that shape who we are and how we experience the world.</p>
            <p className={styles.welcomeClosing}>Because being seen means being understood in all the ways that make you, you.</p>
            <div className={styles.welcomeLinks}>
              <Link href="/about">Get to Know Us <span aria-hidden="true">↗</span></Link>
              <Link href="/team">Start Your Journey <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>

        <section className={styles.whatWeDo} aria-labelledby="what-we-do-title">
          <div className={styles.whatLogo}>
            <Image src="/short-logo.png" alt="Ankahee flower logo" width={256} height={256} />
          </div>
          <div className={styles.whatContent}>
            <span className={styles.eyebrow}>What we do</span>
            <h2 id="what-we-do-title">A space for the conversations that matter</h2>
            <p>With so many different kinds of support to choose from, knowing where to start can feel difficult. We bring together thoughtful, qualified therapists and learning experiences to help you find a way forward.</p>
            <div className={styles.servicePills} aria-label="Explore our services">
              {services.map((service) => <Link key={service.title} href={service.href}>{service.title}</Link>)}
              <Link href="#pricing">Pricing</Link>
            </div>
          </div>
        </section>

        <section id="services" className={styles.servicesSection} aria-labelledby="services-title">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Support, shaped around you</span>
            <h2 id="services-title">What We Do</h2>
            <p>At Ankahee, we build spaces for the conversations that can feel difficult to hold on your own, and for the parts of yourself that have not always had the space to be understood. Through therapy, workplace initiatives, and learning experiences, we invite you to explore what&apos;s often left unsaid, understand ourselves and others, and make sense of the world we inhabit.</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <Link key={service.title} href={service.href} className={styles.serviceCard}>
                <span className={`${styles.serviceMark} ${styles[`serviceMark${index + 1}`]}`} aria-hidden="true">✳</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className={styles.serviceLink}>Learn more <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
        </section>

        <section id="booking" className={styles.bookingSection} aria-labelledby="booking-title">
          <div className={styles.bookingIntro}>
            <span className={styles.eyebrow}>Book a consultation</span>
            <h2 id="booking-title">Your first step can be a small one.</h2>
          </div>
          <div className={styles.bookingLayout}>
            <aside className={styles.processAside}>
              <div>
                <span className={styles.processLabel}>Our Process</span>
                <PhoneIllustration />
              </div>
              <Link href="#consultation-form" className={styles.processButton}>Book a Session</Link>
            </aside>
            <ol className={styles.processTimeline}>
              {processSteps.map((step, index) => (
                <li key={step.title} className={styles.processStep}>
                  <span className={styles.stepMarker} aria-hidden="true">{index === processSteps.length - 1 ? '♡' : '↓'}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div id="pricing" className={styles.pricingCard}>
            <div>
              <span className={styles.eyebrow}>Our fees</span>
              <h3>Therapy that meets you where you are</h3>
            </div>
            <p>Sessions range from ₹1,200 to ₹1,500. Sliding scale and discounts are available on inquiry.</p>
          </div>
          <div id="consultation-form" className={styles.formHeading}>
            <span className={styles.eyebrow}>Tell us a little about what you need</span>
            <h2>Request a consultation</h2>
          </div>
          <BookingForm variant="postcard" />
        </section>

        <section id="faq" className={styles.faqSection} aria-labelledby="faq-title">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>A few things you may be wondering</span>
            <h2 id="faq-title">Common Questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqData.map(({ q, a }) => (
              <details key={q} className={styles.faqItem}>
                <summary>{q}<span aria-hidden="true">+</span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
