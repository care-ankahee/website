import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Mail } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ServiceCycleFlow from '@/components/ServiceCycleFlow';
import { BookSessionButton } from '@/components/BookingChooser';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { services } from '@/data/services';
import { contact } from '@/data/site';
import styles from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: `${service.title} | Ankahee`, description: service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const isIndividual = slug === 'individual-therapy';
  const couplesHref = slug === 'couples-therapy' ? '/therapist/reetika-shah#couples-enquiry' : null;
  const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent(service.title + ' enquiry')}`;

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero} aria-labelledby="service-title">
          <div className={styles.wrap}>
            <Link href="/services" className="site-link">← All services</Link>
            <div className={styles.introduction}>
              <div className={styles.prose}>
                <h1 id="service-title">{service.title}</h1>
                <p>{service.intro[0]}</p>
                {(service.intro.length > 1 || service.introList || service.introEnd) && (
                  <details className={styles.moreIntro}>
                    <summary>Read more about this approach</summary>
                    {service.intro.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {service.introList && <ul>{service.introList.map((line) => <li key={line}>{line}</li>)}</ul>}
                    {service.introEnd && <p>{service.introEnd}</p>}
                  </details>
                )}
              </div>
              <div className={styles.heroAside}>
                <ServiceCycleFlow cycle={service.cycle} compact />
                <aside className={styles.details} aria-label="Service details">
                  <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  {isIndividual ? <BookSessionButton>{service.cta}</BookSessionButton> : (
                    <Link href={couplesHref ?? '#service-enquiry'} className="site-button">{service.cta}</Link>
                  )}
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.concerns} aria-labelledby="concerns-title">
          <div className={`${styles.wrap} ${styles.split}`}>
            <div className="sticky-section-intro">
              <h2 id="concerns-title">What might bring you here?</h2>
              <p>{service.concernLead}</p>
            </div>
            <div>
              <ul className={styles.concernList}>
                {service.concerns.map((line) => <li key={line}>{line}</li>)}
              </ul>
              {service.concernEnd && <p className={styles.concernEnd}>{service.concernEnd}</p>}
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="approach-title">
          <h2 id="approach-title">The Ankahee approach</h2>
          <ul className={styles.features}>
            {service.features.map(([feature, description], index) => (
              <li key={feature}>
                <span className={styles.featureIcon}><FeatureIcon index={index} /></span>
                <h3>{feature}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.process} aria-labelledby="process-title">
          <div className={styles.wrap}>
            <h2 id="process-title">How it works at Ankahee</h2>
            <ol className={styles.steps} style={{ '--step-count': service.steps.length } as React.CSSProperties}>
              {service.steps.map(([step, description], index) => (
                <li key={step}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div><h3>{step}</h3><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.section} ${styles.split}`} aria-labelledby="faq-title">
          <div className="sticky-section-intro">
            <h2 id="faq-title">Frequently asked questions</h2>
            <div className={styles.faqSupport}>
              <Image src="/short-logo.png" alt="" width={60} height={60} />
              <Link href="#service-enquiry" className="site-link">Still have a question?</Link>
            </div>
          </div>
          <div className={styles.faqs}>
            {service.faqs.map(([question, answer]) => (
              <details key={question} name="service-faq">
                <summary>{question}<span aria-hidden="true" /></summary>
                <div className={styles.answer}><p>{answer}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section id="service-enquiry" className={styles.enquiry} aria-labelledby="service-enquiry-title">
          <div className={`${styles.wrap} ${styles.split}`}>
            <div>
              <h2 id="service-enquiry-title">{service.cta}</h2>
              <p>{isIndividual || couplesHref ? 'Ask us a question or get in touch with a therapist.' : 'Tell us what you’d like to know by email or WhatsApp.'}</p>
            </div>
            <div className={styles.contactLinks}>
              {isIndividual && <BookSessionButton>Choose a therapist</BookSessionButton>}
              {couplesHref && <Link className="site-button" href={couplesHref}><Mail size={18} strokeWidth={1.8} aria-hidden="true" />Contact Reetika</Link>}
              {!isIndividual && !couplesHref && (
                <a className="site-button" href={emailHref}><Mail size={18} strokeWidth={1.8} aria-hidden="true" />Email us</a>
              )}
              <a className="site-link" href={contact.whatsapp}><WhatsAppIcon />WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const featurePaths = [
  'M3 10 12 3l9 7v10H3zM9 20v-6h6v6',
  'M12 20 4.9 13.2A4.4 4.4 0 0 1 12 8.1a4.4 4.4 0 0 1 7.1 5.1z',
  'M12 22s7-3.2 7-10V5l-7-3-7 3v7c0 6.8 7 10 7 10zM9 12l2 2 4-4',
  'M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 0a4 4 0 1 0 0-8M2 21v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1m2-5h2a4 4 0 0 1 4 4v1',
  'M12 6a8 8 0 0 0-9-2v14a8 8 0 0 1 9 2 8 8 0 0 1 9-2V4a8 8 0 0 0-9 2Zm0 0v14',
  'M9 15l6-6m-6 3-2 2a3 3 0 0 0 4 4l3-3m-4-6 3-3a3 3 0 0 1 4 4l-2 2',
  'M12 3v18M3 12h18M5.6 5.6l12.8 12.8m0-12.8L5.6 18.4',
];

function FeatureIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={featurePaths[index]} />
    </svg>
  );
}
