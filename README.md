# Shreepad Avhad: Portfolio

Personal portfolio of a Senior Gen AI Engineer: https://shreepad-avhad.vercel.app/

It features the Smart Bank Customer Support Agent (a deployed LangGraph multi-agent system), skills, projects and a work timeline.

## Tech stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 3 with shadcn/ui (Radix UI) components
- Framer Motion for animations
- Nodemailer (Gmail SMTP) in a server action for the contact form
- Deployed on Vercel

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Environment variables

The contact form sends mail through Gmail SMTP. Create `.env.local` (never commit it):

```
EMAIL_USER=your-address@gmail.com
EMAIL_PASS=your-gmail-app-password
```

Use a Gmail app password, not your account password. Set the same variables in the Vercel project settings.

## Where to edit content

- `components/header.tsx`: hero text and social links
- `components/about.tsx`: summary and headline numbers
- `components/ai-agent.tsx`: Smart Bank agent case study (metrics, flow, design decisions)
- `components/skills.tsx`: skill categories
- `components/projects.tsx`: other projects
- `components/experience.tsx`: work timeline
- `public/resume.pdf`: downloadable resume
