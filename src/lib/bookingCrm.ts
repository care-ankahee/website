import { bookingTimezone } from '@/data/booking';
import type { BookableSlot, SlotListing, SlotStatus } from '@/data/booking';
import { therapists } from '@/data/db';

export function getBookingWorkspace() {
  const org = process.env.CRM_ORG_IDENTIFIER?.trim();
  const configuredBase = process.env.CRM_BACKEND_API_URL?.trim();

  if (!configuredBase || !org || !/^[a-z0-9][a-z0-9-]*$/i.test(org)) return null;

  try {
    const base = new URL(configuredBase);
    const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
    if ((base.protocol !== 'https:' && !(isLocal && base.protocol === 'http:')) ||
        base.username || base.password || base.search || base.hash) return null;

    return {
      endpoint: `${base.href.replace(/\/+$/, '')}/crm/public/${encodeURIComponent(org)}`,
      therapistOrganization: (process.env.CRM_ORGANIZATION_TYPE?.trim().toLowerCase() || 'therapist') === 'therapist',
    };
  } catch {
    return null;
  }
}

type Workspace = NonNullable<ReturnType<typeof getBookingWorkspace>>;

export class BookingCrmError extends Error {
  constructor(readonly status: number, message = 'Booking service returned an error') {
    super(message);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function publicMemberId(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function publicUrl(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    const localHost = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if ((url.protocol !== 'https:' && !(localHost && url.protocol === 'http:')) || url.username || url.password) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

function publicSocialLinks(value: unknown) {
  if (!isRecord(value)) return null;
  const links: Record<string, string> = {};
  for (const [rawKey, rawUrl] of Object.entries(value)) {
    const key = rawKey.trim().toLowerCase().replace(/[\s-]+/g, '_');
    if (!/^[a-z0-9][a-z0-9_]{0,39}$/.test(key)) continue;
    const url = publicUrl(rawUrl);
    if (url) links[key] = url;
  }
  return Object.keys(links).length ? links : null;
}

export function isSlotInstant(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.test(value) &&
    Number.isFinite(Date.parse(value));
}

export async function getCrmTeam(workspace: Workspace) {
  if (!workspace.therapistOrganization) return [];

  const response = await fetch(`${workspace.endpoint}/team`, {
    cache: 'no-store', signal: AbortSignal.timeout(8_000), redirect: 'error',
  });
  if (!response.ok) throw new BookingCrmError(response.status === 404 ? 503 : 502);

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) throw new BookingCrmError(502);

  return payload.flatMap((member: unknown) => {
    if (!isRecord(member) || !publicMemberId(member.id) ||
        typeof member.calendar_connected !== 'boolean') {
      throw new BookingCrmError(502);
    }
    if (member.is_active === false) return [];

    const name = [member.full_name, member.display_name, member.name]
      .find((value): value is string => typeof value === 'string' && Boolean(value.trim()));
    if (!name) throw new BookingCrmError(502);

    const description = typeof member.description === 'string' && member.description.trim().length <= 2_000
      ? member.description.trim() || null
      : null;

    return [{
      id: member.id,
      name: name.trim(),
      connected: member.calendar_connected,
      profilePhotoUrl: publicUrl(
        member.profile_photo_url ?? member.profilePhotoUrl ?? member.photo_url ?? member.avatar_url,
      ) ?? null,
      description,
      socialLinks: publicSocialLinks(member.social_links),
    }];
  });
}

type Member = Awaited<ReturnType<typeof getCrmTeam>>[number];
const profileNames = new Map(therapists.map(({ slug, name }) => [slug, name]));
const configuredProfileIds: Record<string, string | undefined> = {
  'reetika-shah': process.env.CRM_REETIKA_THERAPIST_ID,
  'manvi-jain': process.env.CRM_MANVI_THERAPIST_ID,
};

function normalizedName(name: string) {
  return name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
}

export function findProfileMember(team: Member[], slug: string) {
  const configuredId = configuredProfileIds[slug]?.trim();
  const name = profileNames.get(slug);
  if (!name) return undefined;

  const matches = team.filter((member) => configuredId
    ? String(member.id) === configuredId
    : normalizedName(member.name) === normalizedName(name));
  if (matches.length !== 1) return undefined;

  const member = matches[0];
  const reservedForAnotherProfile = Object.entries(configuredProfileIds).some(([otherSlug, id]) =>
    otherSlug !== slug && id?.trim() === String(member.id));
  return reservedForAnotherProfile ? undefined : member;
}

export async function resolveBookingMember(workspace: Workspace, key: string) {
  if (!workspace.therapistOrganization) return key === 'organization' ? null : undefined;
  const team = await getCrmTeam(workspace);
  const member = /^\d+$/.test(key)
    ? team.find(({ id }) => String(id) === key)
    : findProfileMember(team, key);

  if (!member) return undefined;
  if (!member.connected) throw new BookingCrmError(503);
  return member.id;
}

function isSlotStatus(value: unknown): value is SlotStatus {
  return value === 'available' || value === 'pending' || value === 'booked' || value === 'unavailable';
}

export async function getCrmSlots(workspace: Workspace, date: string, memberId: number | null): Promise<SlotListing> {
  const url = new URL(`${workspace.endpoint}/slots`);
  url.searchParams.set('date', date);
  if (memberId !== null) url.searchParams.set('therapist_id', String(memberId));

  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(10_000), redirect: 'error' });
  if (!response.ok) throw new BookingCrmError(response.status === 404 ? 503 : 502);
  const payload: unknown = await response.json();

  if (!isRecord(payload) || !Array.isArray(payload.slots)) throw new BookingCrmError(502);
  if (payload.schedule_configured !== true || payload.calendar_connected !== true) throw new BookingCrmError(503);
  if (memberId !== null && payload.assigned_user_id !== memberId) throw new BookingCrmError(502);

  const now = Date.now();
  const slots = payload.slots.flatMap((slot) => {
    if (!isRecord(slot) || !isSlotStatus(slot.status) || !isSlotInstant(slot.start_time) || !isSlotInstant(slot.end_time)) return [];
    if (Date.parse(slot.start_time) <= now || Date.parse(slot.end_time) <= Date.parse(slot.start_time)) return [];

    return [{ start: slot.start_time, end: slot.end_time, status: slot.status }];
  });
  const timezone = typeof payload.timezone === 'string' ? payload.timezone : bookingTimezone;
  new Intl.DateTimeFormat('en', { timeZone: timezone });
  const assignedUserId = memberId === null || !publicMemberId(payload.assigned_user_id) ? null : payload.assigned_user_id;
  return { timezone, slots, assignedUserId };
}

export async function submitCrmLead(
  workspace: Workspace,
  request: { name: string; email: string; phone?: string; notes?: string; slot?: BookableSlot; assignedUserId?: number },
) {
  const response = await fetch(`${workspace.endpoint}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    signal: AbortSignal.timeout(12_000),
    redirect: 'error',
    body: JSON.stringify({
      name: request.name,
      email: request.email,
      phone: request.phone || undefined,
      source: 'landing_website',
      notes: request.notes || undefined,
      assigned_user_id: request.assignedUserId,
      requested_slot: request.slot && { start_time: request.slot.start, end_time: request.slot.end },
    }),
  });

  if (response.status === 409) {
    const payload: unknown = await response.json().catch(() => null);
    const detail = isRecord(payload) && typeof payload.detail === 'string' ? payload.detail.trim() : '';
    throw new BookingCrmError(409, detail && detail.length <= 240 ? detail : 'This time is no longer available.');
  }
  if (response.status === 422) throw new BookingCrmError(400);
  if (!response.ok) throw new BookingCrmError(502);
}
