# Deploying

There are two ways to publish this site. Pick one.

## Option A: GitHub Pages (free)

The repository includes `.github/workflows/deploy.yml`, which builds the site as plain static files and publishes it on
every push to `main`. The address will be `https://<your-github-name>.github.io/<repository-name>/`.

**One-time setup**

1. The repository must be **public**. On a free GitHub plan, Pages does not work for private repositories
   (private-repo Pages needs a paid plan). The repo holds no secrets: `.env` files are git-ignored.
2. In the repository go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab). The first run takes a couple of minutes.
4. If the push that adds the workflow is refused, your access token is missing the permission to edit workflows:
   classic tokens need the `workflow` scope, fine-grained tokens need **Workflows: Read and write**.

**Contact form on GitHub Pages.** Pages cannot run server code, so the form cannot send email by itself. Use a form
service (free plans exist, e.g. Formspree or Web3Forms):

1. Create a form there that forwards to your email and copy its URL (looks like `https://formspree.io/f/abcd1234`).
2. In the repository go to **Settings > Secrets and variables > Actions > Variables**, add a variable named
   `FORM_ENDPOINT` with that URL, then re-run the workflow.

Until that is set, the form shows "The contact form is not connected yet". Test it locally with a static build:
`STATIC_EXPORT=true NEXT_PUBLIC_FORM_ENDPOINT=<url> npm run build` (output goes to the `out` folder).

**Custom domain.** Add it under Settings > Pages. Then, in `.github/workflows/deploy.yml`, set `NEXT_PUBLIC_BASE_PATH` to an
empty value (a custom domain serves the site from `/`) and set `NEXT_PUBLIC_SITE_URL` to your domain.

## Option B: Vercel (runs the server action, so the form works without a form service)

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
