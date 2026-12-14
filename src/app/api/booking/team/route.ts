import { getBookingWorkspace, getCrmTeam } from '@/lib/bookingCrm';

export async function GET() {
  const workspace = getBookingWorkspace();
  if (!workspace?.therapistOrganization) {
    return Response.json([], { headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const team = await getCrmTeam(workspace);
    return Response.json(team.map(({ id, name, connected }) => ({
      id,
      full_name: name,
      calendar_connected: connected,
    })), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json(
      { message: 'Therapist choices are temporarily unavailable.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
