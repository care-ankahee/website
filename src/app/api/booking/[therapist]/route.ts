import { bookingDate, bookingWindow, normalizeWhatsAppNumber } from '@/data/booking';
import { BookingCrmError, getBookingWorkspace, getCrmSlots, isSlotInstant, resolveBookingMember, submitCrmLead } from '@/lib/bookingCrm';

type Context = { params: Promise<{ therapist: string }> };

function error(status: number, message: string) {
  return Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function GET(request: Request, { params }: Context) {
  const { therapist } = await params;
  const workspace = getBookingWorkspace();
  if (!workspace) return error(503, 'Online booking is unavailable. Please email your therapist for times.');

  const date = new URL(request.url).searchParams.get('date');
  const { today, lastDay } = bookingWindow();
  const parsedDate = date ? new Date(`${date}T00:00:00Z`) : null;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || date > lastDay ||
      !parsedDate || !Number.isFinite(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return error(400, 'Choose a date in the next 30 days.');
  }

  try {
    const member = await resolveBookingMember(workspace, therapist);
    if (member === undefined) return error(404, 'This therapist is unavailable for online booking. Please contact us.');
    return Response.json(await getCrmSlots(workspace, date, member), { headers: { 'Cache-Control': 'no-store' } });
  } catch (failure) {
    if (failure instanceof BookingCrmError && failure.status === 503) {
      return error(503, 'Online booking is unavailable. Please email your therapist for times.');
    }
    return error(502, 'We couldn’t load appointment times. Try again or email your therapist.');
  }
}

export async function POST(request: Request, { params }: Context) {
  const { therapist } = await params;
  const workspace = getBookingWorkspace();
  if (!workspace) return error(503, 'Online booking is unavailable. Please email your therapist for times.');

  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return error(415, 'Send the booking request as JSON.');
  }

  try {
    const data: unknown = await request.json().catch(() => null);
    if (!data || typeof data !== 'object') return error(400, 'Check your details and selected time.');
    const { name, email, phone, start, end, consent, assignedUserId } = data as Record<string, unknown>;

    const whatsapp = typeof phone === 'string' ? normalizeWhatsAppNumber(phone) : null;
    if (!whatsapp) return error(400, 'Enter your WhatsApp number with its country code.');

    if (typeof name !== 'string' || !name.trim() || name.trim().length > 120 ||
        typeof email !== 'string' || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        consent !== true ||
        !isSlotInstant(start) || !isSlotInstant(end) || Date.parse(end) <= Date.parse(start)) {
      return error(400, 'Check your details and selected time.');
    }

    if (Date.parse(start) <= Date.now()) return error(409, 'This time is no longer available. Choose another time.');
    if (bookingDate(new Date(start)) > bookingWindow().lastDay) return error(400, 'Choose a date in the next 30 days.');
    const member = await resolveBookingMember(workspace, therapist);
    if (member === undefined) return error(404, 'This therapist is unavailable for online booking. Please contact us.');
    if (member !== assignedUserId) return error(409, 'Availability changed. Choose an appointment time again.');
    await submitCrmLead(workspace, {
      name: name.trim(), email: email.trim(), phone: whatsapp,
      notes: 'Service: Individual Therapy', assignedUserId: typeof assignedUserId === 'number' ? assignedUserId : undefined,
      slot: { start, end },
    });
    return Response.json({ requested: true }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch (failure) {
    if (failure instanceof BookingCrmError && failure.status === 409) {
      return error(409, `${failure.message} Choose another time.`);
    }
    if (failure instanceof BookingCrmError && failure.status === 503) {
      return error(503, 'Online booking is unavailable. Please email your therapist for times.');
    }
    if (failure instanceof BookingCrmError && failure.status === 400) {
      return error(400, 'Check your name, WhatsApp number and email, then try again.');
    }
    return error(502, 'We couldn’t verify your request. Refresh the times or email your therapist for help.');
  }
}
