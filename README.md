This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Therapist bookings

Ankahee uses the public booking endpoints for one FlowNext therapist organization. Add each therapist to the same organization in ChaiBytes Admin. Each member connects their own Google Calendar under **Settings → Google Calendar**. The owner manages the organization’s shared schedule under **Bookings → Weekly hours**.

| Environment variable | Value |
| --- | --- |
| `CRM_BACKEND_API_URL` | FlowNext API base URL including `/api` |
| `CRM_ORG_IDENTIFIER` | Public slug for the Ankahee organization |
| `CRM_ORGANIZATION_TYPE` | Defaults to `therapist`. Use the actual type when deploying against a legacy organization with a single calendar |
| `CRM_REETIKA_THERAPIST_ID`, `CRM_MANVI_THERAPIST_ID` | Optional public team IDs for matching members to their existing Ankahee profiles. Without these, a unique matching display name is used |
| `CRM_ADMIN_PORTAL_URL` | HTTPS URL of the existing admin portal for the `/admin` shortcut |

The website calls its own server routes; the FlowNext base URL and organization identifier remain server-side.

| Landing-site route | Purpose |
| --- | --- |
| `GET /api/booking/team` | Returns active public therapist profiles and calendar availability for the chooser |
| `GET /api/booking/{therapist}?date=YYYY-MM-DD` | Loads slots for the selected therapist (or organization calendar) |
| `POST /api/booking/{therapist}` | Creates a lead with the selected slot and server-verified therapist assignment |
| `POST /api/booking` | Saves a general enquiry and assigns it only when a therapist was selected |

The public chooser shows profile photos, descriptions, and approved social links. Members without a connected calendar are shown as unavailable for online booking and can still be contacted through the general enquiry form. Booking calendars start on today’s date in `Asia/Kolkata`, including when the page was statically generated earlier.

Booking requests include the visitor’s name, WhatsApp number, and the email address required for the calendar invitation. The lead is assigned to the therapist identified by the slots API. The team handles confirmation in **Bookings → Requests**. General enquiries go to the organization inbox without an assignee or a slot. Couples counselling uses Reetika’s enquiry link.

Page navigation uses the browser’s View Transitions API where supported, with a subtle fade and short rise. In-page links scroll smoothly; both effects are disabled for visitors who prefer reduced motion.
