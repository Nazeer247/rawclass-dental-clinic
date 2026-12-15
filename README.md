# Rawclass Dental Clinic — Website Demo

A responsive Next.js website concept for Rawclass Dental Clinic.

## Cloudflare Pages settings
- Build command: `npm run build`
- Build output directory: `out`
- Root directory: `/`
- Build system: Next.js static export

The project uses Next.js static export (`output: "export"`) so Cloudflare Pages can serve the generated `out` folder.

## Local development
```bash
npm install
npm run dev
```

## Before publication
This is an independent demo, not an official clinic website. Confirm the clinic's phone, email, location, listed services, logo and permission before publishing. The appointment form opens WhatsApp with a draft message; it does not transmit anything until the visitor taps Send.

Clinic interior image files from the original design still need to be uploaded to `public/`; until then, the image slots may be blank.
