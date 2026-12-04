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

The contact form prepares a `mailto:` draft in the visitor's email app; it does
not send mail from the server. It includes copy-draft and direct-email fallbacks.

Development output lives in `.next-dev`; production builds use `.next` so an
open dev server cannot overwrite a production preview. Run `npm ci` for the
locked dependency versions, then `npm run build` and `npm start` for production.

The monogram is `public/logo.svg`. CollabCanvas has an illustrative SVG cover,
not a product screenshot; the desk and space artwork reuse the existing assets.
