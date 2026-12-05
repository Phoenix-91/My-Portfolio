# Paramveer Rana – Portfolio
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide

    npm install
    npm run dev      # http://localhost:3000
    npm run build

Routes: `/` `/about` `/skills` `/projects` `/experience` `/academics` `/contact`
Content: `lib/data.ts` · Images: `public/images` (see README.txt there)

GitHub activity uses `/api/contributions`, backed by the public
[GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api).
No GitHub token is needed. Results are cached for an hour; if the provider is
unavailable, the UI shows a retry action and a link to GitHub. This requires a
Next.js server deployment (not a static HTML export).

The contact form sends through the [EmailJS REST API](https://www.emailjs.com/docs/rest-api/send/).
Copy `.env.example` to `.env.local` and fill in your EmailJS service ID, template
ID, and public key. Set the same variables in your hosting environment, then
restart development or rebuild for production. These are browser-visible IDs;
never use an EmailJS private key here.

In the EmailJS template, set **To Email** to `paramveerpc2211@gmail.com`,
**Reply To** to `{{reply_to}}`, and **Subject** to `{{subject}}`. Use
`{{from_name}}`, `{{from_email}}`, and `{{message}}` in the body. The form also
supplies `name`, `email`, `title`, and `to_name` for standard template compatibility.
Connect and verify your email service in EmailJS and allow your production domain
and localhost in its domain settings if an allowlist is enabled. Submit a test
message after configuration and confirm that it reaches your inbox.

The home resume button opens `public/Resume.pdf` in a new tab. Replace that file
to update the resume. Decorative panels use `public/gif 2.gif` (animated) and
`public/gif1.jpg` (a still image).

Development output lives in `.next-dev`; production builds use `.next` so an
open dev server cannot overwrite a production preview. Run `npm ci` for the
locked dependency versions, then `npm run build` and `npm start` for production.

The monogram is `public/logo.svg`. CollabCanvas has an illustrative SVG cover,
not a product screenshot. Navigation and search are available in the top bar
on every page; search covers pages, projects, and technical skills.
