import { notFound, redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const configured = process.env.CRM_ADMIN_PORTAL_URL;
  if (!configured) notFound();

  let portal: URL;
  try {
    portal = new URL(configured);
  } catch {
    notFound();
  }
  if (portal.protocol !== 'https:' || portal.username || portal.password) notFound();

  redirect(portal.href);
}
