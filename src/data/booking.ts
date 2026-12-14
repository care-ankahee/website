export const bookingTimezone = 'Asia/Kolkata';

export interface BookableSlot {
  start: string;
  end: string;
}

export type SlotStatus = 'available' | 'pending' | 'booked' | 'unavailable';

export interface SlotListing {
  timezone: string;
  slots: (BookableSlot & { status: SlotStatus })[];
  assignedUserId: number | null;
}

export function bookingProfileHref(slug: string) {
  return `/therapist/${slug}#booking-form`;
}

export function bookingDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: bookingTimezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}


export function bookingWindow(now = new Date()) {
  return { today: bookingDate(now), lastDay: bookingDate(new Date(now.getTime() + 29 * 86_400_000)) };
}


export function normalizeWhatsAppNumber(value: string) {
  const normalized = value.trim().replace(/[\s().-]/g, '');
  return /^\+[1-9][0-9]{6,14}$/.test(normalized) ? normalized : null;
}
