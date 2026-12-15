import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import PageTransition from '@/components/PageTransition';
import { BookingChooser } from '@/components/BookingChooser';
import { therapists } from '@/data/db';
import { getBookingWorkspace } from '@/lib/bookingCrm';

const ptSerif = localFont({
  src: './fonts/pt-serif-bold.woff2',
  weight: '700',
  variable: '--font-pt-serif',
  adjustFontFallback: 'Times New Roman',
});

const firaSans = localFont({
  src: [
    { path: './fonts/fira-sans-regular.woff2', weight: '400' },
    { path: './fonts/fira-sans-semibold.woff2', weight: '600' },
    { path: './fonts/fira-sans-bold.woff2', weight: '700' },
    { path: './fonts/fira-sans-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-fira-sans',
});

export const metadata: Metadata = {
  title: 'Ankahee — Online Therapy & Counselling',
  description: 'At Ankahee, we offer online individual and couples therapy across India, supporting people through anxiety, relationship concerns, grief, trauma, and life transitions.',
  keywords: ['online therapy india', 'counselling psychology', 'reetika shah therapist', 'manvi jain therapist', 'IFS therapy india', 'CAT therapy india', 'couples counselling', 'mental health support'],
  icons: {
    icon: [{ url: '/short-logo.png', type: 'image/png' }],
    apple: '/short-logo.png',
  },
  other: { 'page-type': 'service', 'site-kind': 'other' },
};

const bookingDescriptions: Record<string, string> = {
  'reetika-shah': 'Works with adults and couples on anxiety, loss, trauma, and recurring relationship patterns.',
  'manvi-jain': 'Works with adolescents and adults on stress, relationships, grief, and life changes.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const workspace = getBookingWorkspace();
  const bookingTherapists = workspace ? [] : therapists.map(({ slug, name, role, headshot }) => ({
      id: slug,
      name,
      connected: true,
      role,
      headshot,
      description: bookingDescriptions[slug],
      profileSlug: slug,
    }));

  return (
    <html lang="en" data-type="service" className={`${ptSerif.variable} ${firaSans.variable}`}>
      <body>
        <BookingChooser
          singleCalendar={workspace?.therapistOrganization === false}
          teamEnabled={workspace?.therapistOrganization === true}
          therapists={bookingTherapists}
        >
          <PageTransition>{children}</PageTransition>
        </BookingChooser>
      </body>
    </html>
  );
}
