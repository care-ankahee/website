import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { BookingCrmError, getBookingWorkspace, resolveBookingMember, submitCrmLead } from '@/lib/bookingCrm';
import { sendFormToGoogleSheet } from '@/lib/googleAppsScript';

const LEADS_FILE = path.join(process.cwd(), 'leads.json');

interface BookingRequest {
  name?: string;
  email?: string;
  phone?: string;
  contactMethod?: string;
  enquiryType?: string;
  message?: string;
  therapist?: string;
  consent?: boolean;
}

function isObject(value: unknown): value is BookingRequest {
  return typeof value === 'object' && value !== null;
}

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

async function saveLeadLocally(lead: Record<string, unknown>) {
  let leads: Record<string, unknown>[] = [];

  if (fs.existsSync(LEADS_FILE)) {
    try {
      leads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf-8')) as Record<string, unknown>[];
    } catch (error) {
      console.error('Unable to read local booking submissions:', error);
    }
  }

  leads.push(lead);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf-8');
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid form submission.' }, { status: 400 });
  }

  if (!isObject(payload)) {
    return NextResponse.json({ success: false, error: 'Invalid form submission.' }, { status: 400 });
  }

  const name = text(payload.name);
  const email = text(payload.email);
  const consent = payload.consent === true;

  const phone = text(payload.phone);
  const message = text(payload.message);

  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !phone || phone.length > 50 || message.length > 1000 || !consent) {
    return NextResponse.json({ success: false, error: 'Please add your name, email, mobile number and consent to being contacted.' }, { status: 400 });
  }

  const newLead = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    name,
    email,
    phone,
    contactMethod: text(payload.contactMethod) || 'Email',
    enquiryType: text(payload.enquiryType) || 'Individual Therapy',
    message,
    therapist: text(payload.therapist) || 'any',
    consent,
  };

  try {
    const workspace = getBookingWorkspace();
    if (workspace) {
      let assignedUserId: number | undefined;
      const selectedTherapist = text(payload.therapist);
      if (workspace.therapistOrganization && selectedTherapist && selectedTherapist !== 'any') {
        const memberId = await resolveBookingMember(workspace, selectedTherapist);
        if (memberId === undefined || memberId === null) {
          return NextResponse.json({ success: false, error: 'That therapist is no longer available. Please choose another or contact us.' }, { status: 404 });
        }
        assignedUserId = memberId;
      }

      await submitCrmLead(workspace, { name, email, phone, notes: message, assignedUserId });
    } else {
      if (process.env.CRM_BACKEND_API_URL || process.env.CRM_ORG_IDENTIFIER) {
        return NextResponse.json({ success: false, error: 'Online enquiries are unavailable. Please email Ankahee.' }, { status: 503 });
      }
      const sentToSheet = await sendFormToGoogleSheet('booking', newLead);
      if (!sentToSheet) await saveLeadLocally(newLead);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof BookingCrmError && error.status === 400) {
      return NextResponse.json({ success: false, error: 'Check your contact details and try again.' }, { status: 400 });
    }
    if (error instanceof BookingCrmError && error.status === 404) {
      return NextResponse.json({ success: false, error: 'That therapist is no longer available. Please choose another or contact us.' }, { status: 404 });
    }
    if (error instanceof BookingCrmError && error.status === 503) {
      return NextResponse.json({ success: false, error: 'The selected therapist is unavailable right now. Please try again or contact us.' }, { status: 503 });
    }
    if (error instanceof BookingCrmError && error.status === 409) {
      return NextResponse.json({ success: false, error: error.message }, { status: 409 });
    }
    console.error('Enquiry submission failed');
    return NextResponse.json({ success: false, error: 'We could not send your request right now. Please try again.' }, { status: 502 });
  }
}
