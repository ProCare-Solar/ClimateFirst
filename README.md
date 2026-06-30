# Climate First

Melbourne air conditioning & VEU rebates — marketing site built with React, Vite, and Base44.

**Live site:** [climatefirst.com.au](https://climatefirst.com.au)

## Local development

```bash
npm install
cp .env.example .env.local   # fill in your values
npm run dev
```

## Deploy to Vercel

1. Push this repo to [GitHub](https://github.com/ProCare-Solar/ClimateFirst)
2. Import the project in [Vercel](https://vercel.com)
3. Set environment variables (Production):

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_BASE44_APP_ID` | Yes | Base44 app ID |
| `VITE_BASE44_APP_BASE_URL` | Yes | Your `*.base44.app` backend URL |
| `BASE44_APP_BASE_URL` | Yes | Same as above (server-side API proxy) |
| `RESEND_API_KEY` | Yes | [Resend](https://resend.com) API key for contact form |
| `CONTACT_TO` | Yes | `info@climatefirst.com.au` |
| `CONTACT_FROM` | Optional | Verified sender, e.g. `Climate First <noreply@climatefirst.com.au>` |

4. Add custom domain `climatefirst.com.au` in Vercel → Domains
5. Deploy

## Contact form

Submissions are sent to `info@climatefirst.com.au` via Resend. Verify your domain at [resend.com/domains](https://resend.com/domains) before going live.

## Base44

Synced with [Base44 Builder](https://base44.com). Publish changes from the Base44 dashboard when using the Base44-hosted workflow.
