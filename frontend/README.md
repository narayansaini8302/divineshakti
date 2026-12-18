# DivineShakti Corporate Website

A production-ready Next.js website for **Divine Shakti Labour Solution Pvt. Limited** (`DivineShakti`).

## Technology stack

- Next.js App Router
- JavaScript
- Tailwind CSS
- Framer Motion
- Lucide React
- React Hook Form
- Nodemailer and Next.js Route Handlers

## Installation

Run all commands from the `frontend` directory:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Copy `.env.example` to `.env.local` and configure:

```text
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
COMPANY_EMAIL=approved-company-email
RECRUITMENT_EMAIL=approved-recruitment-email
```

Never commit real SMTP credentials.

## Email testing

1. Configure all SMTP variables.
2. Submit the contact form, quote form and careers form.
3. Verify the company notification and applicant acknowledgement emails.
4. Test PDF resume type, size and required-field validation.

Resume uploads are processed in memory and attached to email. They are not stored on the Vercel filesystem.

## Production build

```bash
npm run build
npm run start
```

## Vercel deployment

1. Import this repository into Vercel and set the Root Directory to `frontend`.
2. Add the environment variables in the Vercel project settings.
3. Deploy using the default Next.js build configuration.
4. Replace example domain values and contact placeholders with verified company information.
