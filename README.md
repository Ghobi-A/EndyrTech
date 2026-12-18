# Endyr Tech

London consultancy site built with React, TypeScript, Vite, Tailwind CSS, GSAP and React Three Fiber. The build pre-renders the page for search engines, then hydrates it in the browser. The animated fibre sculpture loads separately. Reduced motion and browsers without WebGL get a static rendering.

## Local development

Use Node 22.12+ or Node 24 and npm.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Vite previews the frontend only. Use Vercel dev or an isolated Vercel preview environment to exercise the actual function. The Node tests use mocked providers and never send emails.

## Enquiries

By default, the form opens the visitor's email app with the enquiry addressed to the founder. If no app opens, they can copy the brief. Nothing is submitted until the visitor sends that email. No Supabase database, tracking scripts or account is needed.

To enable direct delivery on Vercel, import the repository with the Vite preset, build command npm run build and output directory dist. Configure all five variables from .env.example for the target environment and rebuild.

| Variable | Value |
| --- | --- |
| VITE_TURNSTILE_SITE_KEY | Public Cloudflare Turnstile site key restricted to the intended hostnames |
| TURNSTILE_SECRET_KEY | Server-only matching Turnstile secret |
| RESEND_API_KEY | Server-only Resend key with sending permissions |
| CONTACT_FROM | Sender on a verified Resend domain |
| CONTACT_TO | Destination inbox |

Never use a VITE_ prefix for private keys. Configure rate limits for /api/contact at the host. Test a real enquiry with the owner's permission, check inbox receipt and reply-to, then verify failed delivery shows the copy fallback. Success from Resend means accepted for delivery, not confirmed inbox placement.

## Editing and launch

- src/content.ts contains services, rates, client work, research and FAQs. src/App.tsx holds navigation, hero, about, terms and privacy. src/Contact.tsx handles draft and direct modes.
- Confirm the trading identity, project permissions, privacy wording, pricing and support terms before publishing. No client testimonials or performance claims are implied.
- public/project-3.webp through project-5.webp are previews of UK Asia Grill, Blackhorse Barber and Alpha Autos respectively. Third-party names and logos belong to their owners.
- Smoke test desktop and mobile navigation, keyboard dismissal of dialogs, plan selection, the draft flow and the motion control. Check that the output HTML includes the home, pricing and contact sections before JavaScript runs.
