import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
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

  if (!name || !email || !consent) {
    return NextResponse.json({ success: false, error: 'Please add your name and email and consent to being contacted.' }, { status: 400 });
  }

  const newLead = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    name,
    email,
    phone: text(payload.phone),
    contactMethod: text(payload.contactMethod) || 'Email',
    enquiryType: text(payload.enquiryType) || 'Individual Therapy',
    message: text(payload.message),
    therapist: text(payload.therapist) || 'any',
    consent,
  };

  try {
    const sentToSheet = await sendFormToGoogleSheet('booking', newLead);
    if (!sentToSheet) await saveLeadLocally(newLead);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Booking submission failed:', error);
    return NextResponse.json({ success: false, error: 'We could not send your request right now. Please try again.' }, { status: 502 });
  }
}
