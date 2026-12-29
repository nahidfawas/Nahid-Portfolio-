# Nahid Ahmed · Developer portfolio

A Next.js App Router portfolio with Tailwind CSS, responsive sections, case studies, a blog and a contact form. All biography, projects, testimonials and contact details are illustrative samples. Replace them before publishing.

## Run locally

Install Node.js 20.9 or newer, then run `npm install` and `npm run dev`. Open http://localhost:3000. Use `npm run build`, `npm start` and `npm run lint` for production checks.

To create a fresh equivalent project, run `npx create-next-app@latest nahid-portfolio --js --tailwind --eslint --app --no-src-dir --use-npm`. This repository is already set up.

## Configuration

Copy `.env.example` to `.env.local`. Set NEXT_PUBLIC_SITE_URL to the full production origin. Configure RESEND_API_KEY, CONTACT_FROM (a verified sender) and CONTACT_TO to deliver form messages. Development without email credentials saves test submissions in the ignored .data/messages.jsonl file. Production returns an error until delivery is configured. Replace the example email, phone and social links in lib/site.js.

## Structure

- app/ contains the shared layout, styles, routes, metadata, sitemap, robots and contact API.
- components/ contains the page sections, navigation, animation, demo and form. components/ui/ contains reusable controls.
- lib/ holds site details, project case studies and blog posts.
- public/ contains the supplied portrait and font license. The portrait is stored at public/images/nahid-portrait.jpeg.
- app/Manrope-Variable.ttf is the locally loaded Manrope font, licensed under the SIL Open Font License.
- SOURCE.md contains the full source for the components, routes and configuration. Regenerate it with `node scripts/export-source.mjs` after edits.

## Launch

1. Create an empty GitHub repository. In this folder run `git add .`, `git commit -m "Initial portfolio"`, `git branch -M main`, `git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git`, then `git push -u origin main`.
2. In Vercel, import the GitHub repository, choose the free Hobby plan and deploy. Add the environment variables in Project Settings, then redeploy.
3. Add your domain under Settings → Domains and follow the DNS instructions. Vercel provisions HTTPS automatically after verification.
4. Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin and redeploy. In Google Search Console verify the domain and submit `https://YOUR-DOMAIN/sitemap.xml`.
5. Replace sample text, resume, links and contact details. Check any prices you add. Test every link and form, keyboard navigation and a real phone before launch.

## Review

Check the production build in Chrome DevTools Lighthouse on mobile and desktop. Aim for 90+ in Performance, Accessibility, Best Practices and SEO, and investigate any failures. Test widths 360, 768, 1024 and 1440, reduced motion, visible keyboard focus and form errors. The project demos use sample metrics and shared source code.
