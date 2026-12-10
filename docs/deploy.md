# Deploying to Vercel

1. Push the project to a Git repository (GitHub, GitLab or Bitbucket).
2. On vercel.com choose **Add New → Project**, import the repository. The Next.js defaults are right.
3. Add environment variables (Project → Settings → Environment Variables):
   - `RESEND_API_KEY`: from resend.com
   - `CONTACT_TO_EMAIL`: where enquiries should arrive
   - `CONTACT_FROM_EMAIL`: e.g. `Company <hello@yourdomain.com>` (the domain must be verified in Resend;
     `onboarding@resend.dev` only works for testing)
   - `NEXT_PUBLIC_SITE_URL`: the final address, e.g. `https://yourdomain.com` (used for SEO, sitemap and share image)
4. Deploy. Add your domain under Project → Settings → Domains.

## Before launch checklist

- Replace the placeholder name, projects and statistics (see `change-content.md`).
- Send a test message through the contact form and confirm it arrives.
- The form has a honeypot and a small in-memory rate limit. For heavier spam protection, add a captcha or a shared
  rate limiter (e.g. Upstash Redis) in `app/lib/actions.ts`.
- Check the share image at `/opengraph-image` and the favicon (`app/icon.svg`).
