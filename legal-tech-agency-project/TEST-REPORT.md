# Static Website Test Report

Latest automated test date: 2026-11-30
Target: generated `public` directory, served by the local preview in integration tests.
Configured production origin: https://legaltechagency.my.id/ (hosted on Netlify).

## Automated Checks

Command: `node --test tests/web.test.js`
Result: 18 tests passed, 0 failed, including homepage Organization JSON-LD, both foundation services, and the WBS case study. Earlier foundation-page runs intermittently failed in the verification-token build test and a subsequent service fetch. Captured child stderr identified an EBUSY file lock while unlinking generated public/cookies.html. Build cleanup uses the standard filesystem API's bounded retries (5 retries, 100 ms retry delay) inside the existing verified public directory. Child stderr is retained by the test for future diagnosis.

- Deployment output contains only the explicitly allowed static files.
- HTML pages, local links, anchor targets, scripts, styles, and images resolve.
- Eight product cards, ten native FAQ entries, and consultation links exist in HTML without requiring JavaScript to generate them.
- Default, service-specific, and audit-specific WhatsApp links use the official PIC number 6285181760072.
- Canonical URLs, Open Graph URLs, sitemap, and robots configuration use the official custom domain. Explicit domain overrides, preview URL isolation, and invalid origins are covered.
- Admin, article, API, database, and private source paths are not served; POST is rejected.
- Security headers and MIME types are present in the local static preview.
- Root Netlify configuration builds and publishes only generated static output without backend functions or catch-all rewrites. The build includes `_headers` for Netlify and the local preview.
- Search metadata, business microdata, indexing directives, production origin precedence, and opt-in Search Console verification are covered.
- Legacy Vercel configuration explicitly redirects `/` and all other paths permanently to the official domain. Netlify `_redirects` redirects only the old Netlify hostname and www, without a wildcard host loop.
- The local build sitemap contains the homepage, foundation website service, WBS case study, and foundation establishment service, each indexable with a separate canonical URL. All five policy pages stay accessible from the footer and use `noindex, follow`, without robots.txt blocking crawler access.
- Nested service HTML and its links/assets are covered by recursive publish/link checks. The clean service URL responds to GET and HEAD with HTTP 200, including a query string; unknown service paths remain HTTP 404. Static and JavaScript-configured consultation links preserve the official WhatsApp number and service-specific message.

## Homepage Identity and Organization (2026-11-30)

- Preview: `http://localhost:4176/`. HTTP 200, exact new title, one Organization JSON-LD block, and unchanged homepage canonical `https://legaltechagency.my.id/`. AI and other existing service sections remain. Normal build restored the official origin after tests.
- JSON.parse validation checks the schema context/type, entity ID, name, URL, logo, address, telephone, ContactPoint, and sameAs against visible content and configuration. Only the homepage gets the Organization block; it is present in the initial HTML, not inserted by client JavaScript. No executable inline script was added.
- Submitted the generated JSON-LD block (not the deployed production URL) to Schema Markup Validator via its code-snippet UI. Result: Organization recognized, no errors, no warnings. This is schema validation, not a Google indexing or rich-result guarantee. No Google recrawl request was made.
- Existing LocalBusiness publisher microdata uses the same @id as the Organization block. CSP remains script-src self with no unsafe-inline or unsafe-eval; no CSP or application error/warning appeared in inspected browser logs.
- The owner confirmed @legaltechagency for all platforms in this chat. Visible and sameAs URLs use Instagram, Facebook, and TikTok. Automated public profile inspection was unavailable (cache/robots restrictions), so ownership is owner-confirmed rather than independently demonstrated through profile content. LinkedIn/Google Business Profile were not guessed. No social login or message was performed.
- Browser checks at actual widths 320 and 390 found no document-level horizontal overflow or clipped headings, buttons, or contact links. On mobile, the menu opens, choosing Kontak closes it and targets #kontak, and Escape closes it. Every rendered consultation URL uses wa.me/6285181760072 with the expected message; no WhatsApp message was sent.
- Saved desktop/mobile homepage, mobile contact, and schema-validator screenshots. Production deployment, Git push, and public indexing validation remain outside this stage.

## Foundation Establishment Preview (2026-11-29)

- Final resumed verification on 2026-11-30: 17/17 tests passed and normal build succeeded after the final layout/documentation changes. The local preview was restarted on port 4176. Legal-source review remains dated 2026-11-29; the technical rerun is not a new legal review. No production deployment or Git push was performed.
- Local URL: `http://localhost:4176/layanan/pendirian-yayasan`. Homepage, service URL, and sitemap returned HTTP 200. Generated canonical uses the official domain and the new clean path. No push, production deploy, or Search Console submission was performed.
- Exact requested H1, distinct title/description, one canonical, index/follow, four sitemap URLs, five native FAQ entries, and the service-specific official WhatsApp message are covered by tests. GET/HEAD and query-string access succeed; removed admin/API paths remain 404.
- The homepage Legalitas card link opens the new service. Browser-tested mobile menu, FAQ expansion, legal-source section, and JavaScript-configured consultation URLs. No WhatsApp message or private document was sent.
- Widths 320, 390, 768, and 1440 showed no document-level horizontal overflow or clipped headings, buttons, FAQ summaries, or source-list items. Desktop/mobile and source-section screenshots were inspected. Existing logos and hero visual loaded; no error appeared in inspected browser logs.
- Official legal references were checked through public sources on 2026-11-29. Evidence, limitations, and pre-publication review items are in `LEGAL-REVIEW-PENDIRIAN-20261129.md`. Automated assertions check the presence of links and review date, not ongoing validity of laws.
- An initial static-content scan falsely rejected the official external JDIH URL because its path contains /api/. The scan now distinguishes quoted first-party /api/ paths from an external document link. Backend endpoint rejection tests remain in place; no backend was introduced. The corrected suite passed 17/17.
- No service price, official tariff amount, guaranteed approval, fixed completion period, exhaustive legal checklist, or claim of notarial authority was added. Final client documents and case-specific legal decisions remain for the responsible professional.

## WBS Case Study Preview (2026-11-29)

- Local URL: `http://localhost:4175/portofolio/wbs-digital-operations`. Homepage, WBS page, related foundation service, and sitemap returned HTTP 200. No production deploy, Git push, Search Console submission, or indexing request was performed.
- Added title, description, one canonical, index/follow, and the clean URL to the local sitemap. Open Graph/Twitter use the existing operations illustration, with an explicit mockup label in og:image:alt. Policy-page indexing behavior remains unchanged.
- Browser-tested homepage portfolio link to WBS and the in-context Website Yayasan link. Mobile menu opens and closes on anchor selection. Existing logo and mockup loaded. No error was observed in inspected browser logs.
- Widths 320, 390, 768, and 1440 showed no document-level horizontal overflow or clipped headings, buttons, or table cells. Desktop/mobile screenshots and the mobile component table were visually inspected.
- The source is the existing homepage summary only. No additional WBS project repository or acceptance record was available in the workspace. Project-level trial status is distinct from component-level usage status, which remains unspecified for all seven listed components.
- Existing qualitative outcomes are attributed to the summary, not presented as measured changes. No impact figures, user counts, client quote, live URL, go-live date, or completion claim was invented. The visual is a mockup, not a production screenshot.
- Pending evidence: component-specific statuses, acceptance/handover records, website release details, and measured outcome records with dates and baseline. These omissions do not block this explicitly limited summary.
- Netlify CDN rewrite behavior and production availability remain unverified until a separately authorized deploy. An older preview on port 4174 still had the prior route table; the current preview uses port 4175.

## Foundation Service Preview (2026-11-29)

- Local URL: `http://localhost:4174/layanan/website-yayasan`. No production deploy, Git push, Search Console submission, or indexing request was performed.
- Exact requested title/H1, one canonical, index/follow, and the two sitemap URLs were verified in generated output. A normal build restored the official domain after tests used a test origin.
- The homepage Website card opens the new service URL. Navigation, native ownership FAQ, and mobile menu open/close behavior were tested in the browser. The WhatsApp link/message was inspected; no message was sent.
- Viewport widths 320, 390, 768, and 1440 had no horizontal overflow or clipped headings/buttons/FAQ summaries. Desktop and mobile screenshots were inspected; logo and the existing hero background loaded. No browser error was observed in the inspected logs.
- The page describes optional foundation profile, programs, contacts, forms, WhatsApp, project phases, cost factors, handover discussion, and maintenance. No active form, backend, new price, client claim, or ownership promise was added.
- Confirmation needed: domain/hosting account holder, exact access handover, renewal responsibilities, maintenance scope/fees, and project-specific schedule. Current public terms leave rights and obligations to a separate proposal/agreement; the ownership FAQ says this explicitly.
- Preview routing reads the exact local 200 rewrite from `_redirects`; it is not an SPA fallback. Netlify CDN behavior can only be verified after a separately authorized deploy.

## Browser Checks (2026-10-07)

- Tested configured viewport widths: 320, 390, 768, 1440, and 1920 pixels. No document-level horizontal overflow was detected.
- Desktop and phone first-screen layouts were visually inspected.
- Client tabs switch by click and arrow keys, updating the selected tab.
- Native FAQ entries expand and display their answers.
- Phone navigation opens, closes after choosing a link, and closes with Escape.
- Contact navigation reaches the official phone number and complete office address.
- The embedded Google Maps area loaded in the contact section.
- No application warning or error appeared in the inspected browser log.

## Public Deployment Checks

Search Console checks on 2026-11-26:

- With the owner's explicit approval, added an apex TXT Google verification record in Domainesia, preserving A, CNAME, and nameservers. Public TXT lookup returned the expected value.
- Google confirmed successful DNS ownership verification of Domain property `sc-domain:legaltechagency.my.id` for `legaltechagency@gmail.com`.
- Submitted the full official sitemap URL. After an initial fetch error, Google's live URL test of that sitemap reported crawling allowed and page fetch successful. No indexing request was made for the XML file or homepage.
- Public requests returned HTTP 200 and application/xml for the valid XML sitemap containing only the official homepage. robots.txt allows crawling and references this exact sitemap.
- Resubmission was accepted, but the Sitemaps report still showed a fetch failure and 0 discovered pages at the end of the check. Processing success and new-domain homepage indexing are not claimed. The cause of the report failure remains unresolved despite successful live access.
- The owner reported completing registrar email verification; this completion was not independently rechecked in the registrar UI.

Verified on 2026-11-26 after commit `87d6989`:

- Domainesia DNS retained its existing nameservers (`nsx1.domainesia.com`, `nsx2.domainesia.com`). Added apex A `75.2.60.5` and www CNAME `legaltechagency.netlify.app`, matching Netlify's guidance. No existing mail records were removed.
- Netlify primary domain is `legaltechagency.my.id`; its Let's Encrypt certificate covers both apex and www. HTTPS requests passed normal certificate validation without bypasses.
- All six public HTML pages, CSS, both JavaScript files, three images, robots.txt, and sitemap.xml returned HTTP 200 directly on the official domain. No old host metadata was found in HTML or SEO files.
- Old Netlify homepage and a policy URL with a query string return HTTP 301 to the same custom-domain path. www and HTTP also return HTTP 301 to the HTTPS apex. All tested destinations return HTTP 200 without loops.
- The homepage canonical and sole sitemap URL are `https://legaltechagency.my.id/`. The previous Google verification tag is preserved; this is not a claim of Search Console verification or indexing for the new domain.
- At that earlier deployment check, the registrar displayed an outstanding email activation reminder. The owner subsequently reported completing verification, as recorded above.

Verified on 2026-11-21 after commit `c5ee754`:

- The Netlify sitemap returns HTTP 200 and contains exactly one URL: the production homepage.
- The homepage remains HTTP 200 with `index, follow, max-image-preview:large` and its Netlify canonical.
- All five policy pages return HTTP 200 with `noindex, follow`. Both `/disclaimer` and `/disclaimer.html` were checked and serve the same noindex directive.
- Existing Google results were not removed during this change. Google must recrawl to process redirects and noindex; no immediate ranking or homepage indexing is claimed.

Verified on 2026-11-21 after commit `a396044`:

- The legacy Vercel homepage, all five published legal pages, robots.txt, sitemap.xml, and a logo asset return HTTP 308 with Location pointing to the matching Netlify URL, then HTTP 200 from Netlify.
- Homepage and privacy-page query strings are preserved. Unknown URLs redirect to the same Netlify path and correctly return HTTP 404 rather than a soft 404 homepage.
- All 12 redirect cases passed without a redirect loop. Direct Netlify requests still return HTTP 200, the production canonical remains Netlify, and the approved Google verification tag remains present.
- Keep the legacy Vercel project and domain enabled for redirects to work. A permanent redirect does not prove Google has indexed the Netlify homepage or bypass Search Console request quotas.

Verified on 2026-11-08 after commit `9e78d3e` was pushed:

- The Netlify homepage switched from HTTP 404 to HTTP 200 and serves the expected title and production canonical. The former Vercel homepage returned HTTP 402 before the migration; no redirect was configured there.
- All six sitemap URLs return HTTP 200 over HTTPS with matching canonicals and no URL rewrite. `robots.txt` returns HTTP 200 and points to the new sitemap.
- Security headers are present and no `X-Robots-Tag: noindex` was found on the homepage. The official WhatsApp destination is present, and `/admin.html` returns HTTP 404.
- After commit `1dbf7c7`, the public homepage served the approved Netlify verification tag. Google Search Console confirmed HTML tag ownership verification for `legaltechagency@gmail.com` and accepted `sitemap.xml` on 2026-11-08. Sitemap processing and indexing were not checked.

Historical Vercel checks on 2026-10-07, before the move:

- https://legaltechagency.vercel.app/ responds with HTTP 200, with the new search title and canonical pointing to that exact production origin.
- The public homepage contains WebSite, LocalBusiness, and PostalAddress microdata and an index/follow directive. No X-Robots-Tag header preventing indexing was found.
- Public robots.txt allows crawling and points to the production sitemap. The sitemap responds successfully and lists the six published content pages, with no admin or preview URLs.
- The old /admin.html URL returns HTTP 404.
- The deployed homepage was inspected in the browser; no horizontal overflow or application console warning/error was detected.
- The approved Google HTML verification tag is present on the production homepage. Search Console confirmed successful ownership verification for `legaltechagency@gmail.com`.
- Search Console successfully processed `sitemap.xml` and reported 6 discovered pages (not a claim that all 6 are indexed).
- Homepage URL Inspection reported "URL ada di Google", "Halaman diindeks", and HTTPS serving.
- A fresh Request Indexing attempt was rejected with "Kuota Terlampaui" because the daily quota was exceeded. No new indexing request was accepted; the UI advised retrying tomorrow.

## Publication Boundaries

- This is a static company website, not an authenticated application.
- There is no admin dashboard, Insight section, backend API, database, Supabase connection, login, submission form, or browser data-storage workflow.
- WhatsApp destinations and message text were validated; no message was sent and account ownership was not independently verified.
- Google Maps and WhatsApp require an internet connection and remain third-party services.
- Confirm production HTTP, HTTPS, and response headers after deploying to Netlify. Local tests alone do not prove a site is live.
- Search Console verification of Netlify is separate from the old Vercel property. Sitemap submission does not prove indexing.

Deploy only the contents of `public`, or the deployment ZIP. Do not publish the previous demo backup or the entire source directory.

## Production Deployment: 2026-11-30

Application commit `1dc5e2c` was pushed to GitHub main and the updated output was verified on `https://legaltechagency.my.id/`. All 18 automated tests passed before publication. The homepage, three new pages, robots.txt and sitemap.xml return HTTP 200. The four content pages have their own official-domain canonicals and index/follow metadata; the production sitemap contains all four. Public content matches the tested build after text-format normalization, WhatsApp links use the official PIC, and the logo matches by SHA-256. Legacy Netlify/www redirects return 301 to the corresponding official service URL. Admin and the internal GEO report path return 404. See `DEPLOYMENT-20261130.md` for details and limitations; no Google index status or conversion data is inferred from deployment success.
