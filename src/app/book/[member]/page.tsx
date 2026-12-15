import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TherapistBooking from '@/components/TherapistBooking';
import { bookingDate } from '@/data/booking';
import { consultationHref } from '@/data/site';
import { getBookingWorkspace, getCrmTeam } from '@/lib/bookingCrm';
import styles from './page.module.css';

export const metadata = { title: 'Book a session | Ankahee' };

export default async function BookingPage({ params }: { params: Promise<{ member: string }> }) {
  const { member } = await params;
  const workspace = getBookingWorkspace();
  if (!workspace) notFound();

  let name = 'Ankahee';
  let online = true;
  if (member === 'organization' && workspace.therapistOrganization) notFound();
  if (member !== 'organization') {
    if (!workspace.therapistOrganization || !/^\d+$/.test(member)) notFound();
    const team = await getCrmTeam(workspace).catch(() => null);
    const therapist = team?.find(({ id }) => String(id) === member);
    if (team && !therapist) notFound();
    if (therapist) name = therapist.name;
    online = therapist?.connected === true;
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <section id="booking-form" tabIndex={-1} className={styles.booking} aria-labelledby="booking-title">
          <div className={styles.intro}>
            <h1 id="booking-title">{member === 'organization' ? 'Book a session' : `Book with ${name}`}</h1>
            <Link className="site-link" href={consultationHref}>Contact Ankahee</Link>
          </div>
          <TherapistBooking slug={member} therapistName={name} initialDate={bookingDate()} online={online} headingLevel="h2" />
        </section>
      </main>
      <Footer />
    </>
  );
}
