import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ServiceCycleFlow from '@/components/ServiceCycleFlow';
import ServiceDirectory from '@/components/ServiceDirectory';
import type { Testimonial } from '@/data/db';
import { consultationHref } from '@/data/site';
import { therapistPracticeCycle } from '@/data/services';
import { getTestimonials } from '@/lib/sanity';
import styles from './page.module.css';

export const metadata = { title: 'Services | Ankahee' };

export default async function ServicesPage() {
  const testimonials: Testimonial[] = await getTestimonials();

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <h1>Services</h1>
            <p>Find support for yourself, your relationship, or your workplace. Explore what each service involves and how to get started.</p>
          </div>
        </section>

        <section className={styles.directory} aria-labelledby="directory-title">
          <div className={styles.directoryIntro}>
            <p className={styles.eyebrow}>Start where you are</p>
            <h2 id="directory-title">How we can work together</h2>
            <p className={styles.directoryLead}>Choose the kind of support that feels closest to what you need right now. We can help you find the right next step if you are unsure.</p>
            <Link className="site-link" href={consultationHref}>Talk to us about finding a fit</Link>
          </div>
          <ServiceDirectory />
        </section>

        <section className={styles.training} id="training-programmes" aria-labelledby="training-title">
          <div className={styles.trainingCopy}>
            <p className={styles.eyebrow}>For mental health professionals</p>
            <h2 id="training-title">Learning that returns to practice</h2>
            <p>Experiential training for students, early-career mental health professionals, and organisations on counselling microskills, therapeutic relationships, and reflective practice.</p>
            <Link className="site-link" href={consultationHref}>Enquire about training</Link>
          </div>
          <ServiceCycleFlow cycle={therapistPracticeCycle} />
        </section>

        {testimonials.length > 0 && (
          <section className={styles.reflections} aria-labelledby="reflections-title">
            <h2 id="reflections-title">Client reflections</h2>
            <blockquote>{testimonials[0].text}</blockquote>
            {testimonials.length > 1 && (
              <details>
                <summary>Read more client reflections</summary>
                <ul>{testimonials.slice(1).map(({ text }, index) => <li key={`${index}-${text}`}><blockquote>{text}</blockquote></li>)}</ul>
              </details>
            )}
          </section>
        )}

        <section className={styles.contact} aria-labelledby="services-contact-title">
          <div className={styles.wrap}>
            <h2 id="services-contact-title">Unsure where to start?</h2>
            <Link className="site-button" href={consultationHref}>Request a consultation</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
