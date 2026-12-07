# HUSNIX Website

A Next.js App Router website for HUSNIX.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Editing Content

- Website navigation: `src/data/navigation.js`
- Company details: `src/data/company.js`
- Services: `src/data/services.js`
- Company-owned products: `src/data/products.js`
- Client-owned studio projects: `src/data/projects.js`
- Insights: `src/data/insights.js`
- Careers: `src/data/careers.js`
- Page sections: `src/components/sections`
- Shared layout: `src/components/layout`
- Design tokens: `src/app/globals.css`

## Assets

Place final HUSNIX logo and reference images in `public/images`. No supplied Figma file or final logo asset was present in the workspace, so the current implementation uses a text wordmark and intentionally does not invent permanent external image URLs.

## UI Improvement Status

The homepage, shared navigation, listing pages and reusable detail templates have a premium dark engineering-technology visual system. Product and studio assets are clearly labeled visual mockups rather than fabricated screenshots or real client proof. The careers section intentionally has no vacancy cards because no real openings were supplied.

Before public launch:

- Replace the text wordmark with the approved HUSNIX logo asset.
- Replace illustrative product and project mockups with genuine approved assets.
- Replace placeholder contact details and add only verified email/social links.
- Have the privacy and terms documents reviewed professionally.
- Configure a verified contact-form backend.

## Contact Form

The form includes client-side validation. It does not claim successful submission because no backend is connected.

Copy `.env.example` to `.env.local` and configure `CONTACT_FORM_ENDPOINT` and `CONTACT_FORM_API_KEY` when a form provider is selected. The browser posts to `src/app/api/contact/route.js`, which forwards submissions only when a backend endpoint is configured and reports integration errors without claiming success.

## Legal Pages

The privacy and terms pages contain clearly identified sample content and require legal review.
