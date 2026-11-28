# Sushant Kumar Portfolio — V1

A focused single-page portfolio for a 3-day launch.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS

## Requirements

- Node.js 20.19+ or 22.12+

## Run locally

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Launch configuration

Configured in `src/data/site.ts`:

- Email: `sushant843120@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/sushant-kumar-05a5342b4/`
- GitHub: `https://github.com/sushantapi`
- Production domain: `https://www.sushantkumar.co.in`

## ApplyMate AI product page

The portfolio includes a dedicated product case study at `/projects/applymate-ai`, with the product overview, problem, workflow, architecture, stack, synthetic UI preview, and GitHub repository link. The ApplyMate source repository is currently private, and a public app deployment is not yet configured.

After an HTTPS demo is deployed, set `VITE_APPLYMATE_DEMO_URL` using `.env.example` during the portfolio build to show the live-demo link. Keep it blank until a real deployment URL exists.

## Launch readiness

1. Final resume PDF is available as `public/Sushant-Kumar-Resume.pdf`.
2. `resumeAvailable` is enabled in `src/data/site.ts`.
3. Re-check the professional case studies for confidentiality before publishing.
4. Run lint/build and test desktop + mobile.
5. Deploy and connect `sushantkumar.co.in`.

## V1 scope intentionally excluded

No blog, CMS, auth, booking, admin, newsletter, payments, client portal, analytics platform, or backend contact form.
