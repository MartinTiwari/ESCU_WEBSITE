# ESCU SEO and AI-search implementation checklist

Implementation date: 27 October 2026. Owner: Everest Super Chemical Udhyog.

Follow-up: the owner requested removal of the entry animation. The homepage now opens directly; historical before/after measurements below describe the earlier SEO release and are not a new performance measurement after removal.

## Follow-up audit — 13 December 2026

### Commercial-page and backlink follow-up

- Added tailored buying/quotation answers and focused metadata to Ceramic Cleaner, Copper Sulphate, Glass Cleaner, Multi Cleaner Liquid, Soda Ash Powder and Wax Fuel. All six now expose six unique visible FAQs with matching schema. Improved confirmed-pack quotation answers for Bleaching Powder and Caustic Soda Flakes. No specifications, stock, prices or dosing claims were invented.
- Product ordering information now precedes the longer description on small screens, with direct product-prefilled quote and WhatsApp actions. Desktop retains the two-column arrangement; mobile reading and keyboard order put ordering information first.
- Production build/TypeScript, source lint, CommonJS syntax check and 47 rendered structured-data checks passed; the exact-six-FAQ guard includes all six affected products. Quote prefill and 52 mocked API checks passed without real emails.
- Backlink research and ready-to-copy business details/unsent drafts are in `docs/BACKLINK-OUTREACH-2026-12-13.txt`. Directory of Nepal's live free-listing form was inspected and subsequently submitted as recorded below. Chamber membership and public-link eligibility are unconfirmed. No outreach, paid listing, private document upload or fabricated relationship was used.
- Released `a43c713` and verified the new mobile ordering panel without horizontal overflow, product-prefilled quote link, and eight products with six rendered FAQs. The live 44-page SEO crawl passed. IndexNow received the eight genuinely changed product URLs with HTTP 200; this is not indexing confirmation.
- Individual Google inspection superseded the older aggregate report: Ceramic Cleaner and Multi Cleaner Liquid are already indexed. Google accepted crawl requests for Copper Sulphate, Glass Cleaner, Soda Ash Powder, Wax Fuel, the guide index and Privacy. Wax Fuel and the guide index showed unknown-to-Google status during inspection, while Copper/Glass/Soda/Privacy showed discovered/not indexed. All eight URLs were checked; six requests were accepted and the two already indexed were not resubmitted. Acceptance is not indexing confirmation. No repeated requests were made for the same URL.
- With explicit owner CAPTCHA approval, submitted the free Directory of Nepal form. It displayed ACCOUNT created successfully and email verification sent to the business email. Verification and editorial approval remain; no live backlink is claimed. No outreach messages or payments were sent.

- Live baseline crawl passed 44 sitemap pages, 80 internal targets and eight page images. Public search returned the homepage, contact and multiple product/category pages; some cached category results still contained old business details. This is not a complete search index count or a Nepal ranking measurement.
- Legacy category-only `/products?category=...` URLs now permanently redirect to their dedicated category landing pages. The catalogue and category-plus-industry filters remain available. Local production HTTP checks confirmed all three 308 destinations and four retained catalogue/filter cases.
- Corrected unsupported floor-surface/equipment compatibility, Cleaning Powder formulation/performance and Polyelectrolyte identity/preparation claims. Product FAQs and public AI exports use the corrected shared content. Confirmed packaging remains unchanged; product-specific SDS and instructions are provided after enquiry.
- Production build, TypeScript, changed-source lint and all 47 rendered structured-data checks passed. Quote prefill checks and all 52 mocked quote API cases passed without sending real enquiry emails.
- Product modification dates updated only for Floor Cleaner, Cleaning Powder and Polyelectrolyte. No new account report, real-user performance measurement, guaranteed ranking or AI-citation claim is implied.

## Follow-up audit — 7 December 2026

- Live technical crawl passed 44 sitemap pages, 80 internal targets and eight image targets before this release. Metadata, canonicals, headings, robots, image alternatives, OG images, structured data and expected missing-product 404s passed.
- Category product lists now expose the centrally maintained, owner-confirmed pack sizes. Smaller-quantity wording appears only for the seven confirmed products. No price, stock or grade was inferred.
- Removed unconfirmed marble-floor suitability, TCCA tablet form and light-grade soda ash aliases from shared product data, including the visible aliases, metadata and Product alternateName output.
- Sitemap modification dates change only for the three category pages and three corrected product pages. Existing quote and WhatsApp destinations are retained.
- Quote prefill regression checks and all 52 mocked API cases passed without sending real emails. No new Search Console, GA4, ranking or performance measurement is implied by this audit.

## Follow-up audit — 28 October 2026

- Live crawl passed all 44 sitemap pages, 80 internal link targets and eight page-image targets. No missing metadata, canonical, H1, image alt attribute, broken internal target or indexing tag blocker was found by these checks.
- Verified permanent redirects from HTTP to HTTPS and the apex host to the canonical www host.
- Fixed a content assembly bug that omitted prepared price/suitability FAQs on seven product pages. These answers now feed the visible accordions, matching FAQ schema and full public AI export; each affected page has six unique answers.
- Made fallback product descriptions identify the existing product use case instead of repeating the same generic document/enquiry wording. Prices, grades and packaging still require enquiry.
- Updated sitemap modification dates only for changed product pages and added a rendered-output regression check against losing the tailored FAQs again.
- No new ranking, Search Console, GA4 account or real-user performance measurement is implied by this code/live-crawl audit. The performance figures below remain the 27 October measurements.

## Follow-up audit — 30 October 2026

- Live crawl again passed 44 sitemap pages, 80 internal targets and eight image targets. The stronger audit now checks HTTP indexing headers, crawler-specific indexing meta tags and robots rules for each sitemap path, including Google, Bing, OpenAI search, Claude search, Perplexity and Brave. These checks do not prove actual crawler visits or bypass a CDN challenge.
- Product search descriptions now include owner-confirmed packaging rather than asking buyers to confirm already-known standard packs. No price, grade, concentration or stock claim was invented.
- Public AI-readable exports now distinguish listed standard packs from order-specific availability and packaging requests; SDS remains available after enquiry.
- Updated modification dates for the changed product metadata. Search Console/GA4 account reports, rankings and Lighthouse were not remeasured in this follow-up.

## Follow-up audit — 22 November 2026

- Live audit passed 44 sitemap pages, 80 internal link targets and eight image targets. All 52 mocked quote API cases passed without sending real emails.
- Search Console's all-country Web report for the selected 28-day range (24 October–20 November as displayed) showed 69 clicks, about 1,300 impressions, 5.3% CTR and average position 6.6. The three-month view showed 144 clicks, 3.39K impressions, 4.2% CTR and average position 7.1. These are different windows, not a growth comparison or a fixed Nepal ranking.
- Indexing report last updated 16 November: 35 indexed, nine discovered/not indexed, nine redirect exclusions and five proper-canonical alternates. Redirect and alternate exclusions are not automatically errors.
- Pending examples: pool category, guide index, privacy, Ceramic Cleaner, Copper Sulphate, Glass Cleaner, Multi Cleaner Liquid, Soda Ash Powder and Wax Fuel. No new indexing request was completed. Browser access stopped before URL inspection and GA4 account checks; no current GA4 account claim is made.
- Mobile Lighthouse single run: performance 92, accessibility 100, best practices 100, SEO 100; LCP 2.9 s, CLS 0, TBT 180 ms, FCP 1.1 s. Search Console still has insufficient field Core Web Vitals data. These results do not establish a performance regression against October's single runs or a passing real-user INP result. Report: `output/seo-lighthouse-2026-11-22.json`.
- Fixed quote product prefill when the URL changes and draft storage is empty, corrupt or unavailable. Added component-effect regression checks for five storage states, retaining valid saved contact details.
- Aligned all 27 packaging notes with confirmed standard sizes; preserved unknown product-form/concentration details, Wax Fuel tin weight and Cleaning Powder container type. No new specifications or stock claims were inferred.
- Existing Product entities remain semantic catalogue information. The overview showed seven invalid product-snippet items; no invented offers, prices or ratings were added to obtain rich-result eligibility. Detail status was not rechecked in this session.
- Deployment diagnosis: `7793b99` initially failed on Vercel (`dpl_2QES5mMeYi9nv8Gn8DUDaAgm7gfP`). The owner restored access to `milans-projects-44d07115/escu-site`; the build log showed the Google-font resolver failing on Fraunces with `Can't resolve @vercel/turbopack-next/internal/font/google/font` and `next/font/google queries have exactly one entry`. Replaced build-time Google font fetching with the same cached Latin Inter, Fraunces normal/italic and Space Mono font assets through `next/font/local`, retaining weights, CSS variables and licences. Production build, TypeScript, source lint and all 47 rendered structured-data checks passed. No enquiry safeguard or Vercel security setting was weakened.

## Search coverage actions — 23 November 2026

- The corrected font deployment `a38cda3` reached Ready in Vercel and served the custom domain. The post-deployment live crawl passed all 44 sitemap pages and 80 internal targets.
- Google URL Inspection confirmed the pool category was discovered but not indexed, with no previous crawl recorded. Request indexing completed successfully: Google displayed "Indexing requested" and added the URL to a priority crawl queue. This is not confirmation of indexing or ranking; do not repeatedly request it.
- Brave's `site:everestsuperchemical.com.np` query returned one Bleaching Powder result with an older snippet and apex URL. This query is not an exhaustive index count. Brave's public submit-url form accepted refresh requests for the canonical www homepage and Bleaching Powder page, displaying Success for both. Acceptance does not establish refreshed content or improved rank.
- Search Console Links reported External links Total 0 and Internal links Total 269. This is Google's reported sample, not proof no external link exists anywhere. Prioritize genuine manufacturer, partner and relevant association/directory references; no outreach was sent and no membership was invented.
- Bing setup completed after the owner explicitly approved sign-in with `martintiwari0@gmail.com`. Basic Google sign-in was used; no Search Console account import/access was granted. Direct ownership was verified using the public `msvalidate.01` homepage tag deployed in `ce0bd39`; retain the tag to preserve verification.
- Bing accepted `https://www.everestsuperchemical.com.np/sitemap.xml` on 23 November, status Processing. The initial display reported zero discovered URLs while processing; do not equate submission with completed crawl or indexing.
- Bing's URL Submission tool confirmed "Success: 4 URLs submitted" for the canonical homepage, PAC Powder, TCCA and Bleaching Powder. No duplicate or repeated submissions were made. Screenshot evidence is kept in `output/website-preview/bing-sitemap-nov23.png` and `bing-priority-urls-nov23.png`.

- Later Bing check: sitemap status Success with all 44 URLs discovered. This is not an indexed-page count.
- Google Business Profile: submitted Chemical wholesaler as an accurate additional category, retaining Chemical Manufacturer as primary. The edit is pending Google review. Website, phone, customer address and normal opening hours match the confirmed business details. Google has not approved the existing WhatsApp Chat field; no repeated resubmission or policy workaround was attempted. Website WhatsApp links are separate from that profile field.
- Added manual IndexNow tooling with explicit submission, canonical-sitemap allowlisting, live-page and ownership checks, redirect rejection and clear HTTP 200 versus 202 reporting. Mocked regression and production build checks passed. The planned first notification covers 24 products plus the quote page genuinely changed on 22 November, excluding the four URLs manually submitted to Bing earlier today.

- IndexNow receipt: deployed `ab3fd4b`, verified the live ownership file, and sent the one-time notification for those 25 updated URLs. The endpoint returned HTTP 202: URLs received, ownership-key validation pending. No indexing or ranking result is implied, and no automatic retries were performed.

## Release verification — 27 October 2026

### Final account and performance verification — 23 November 2026

- Fresh production mobile Lighthouse run: performance 98, accessibility 100, best practices 100, SEO 100; LCP 2.3 s, CLS 0, TBT 40 ms and FCP 1.1 s. Report: `output/seo-lighthouse-2026-11-23.json`. This is one lab run, not a real-user Core Web Vitals or ranking guarantee.
- GA4 admin confirms the domain Search Console property is linked to ESCU Website stream 15767935168, created 16 October 2026. No duplicate property or link was created.
- GA4 Events confirms `contact_click` and `generate_lead` are marked as key events. Contact clicks show stream activity; generate_lead shows no detected stream data. A contact click measures intent, not a completed sale. No live enquiry was sent just to create a conversion.
- GA4 Home's selected last-seven-day view showed one active user, seven events, three views and zero key events. This does not establish organic lead growth; consent choices and owner/test traffic affect coverage.
- Google indexing of the remaining discovered commercial pages, review of the new GBP category, and approval of its existing WhatsApp field remain external outcomes, not completed website fixes. No repeated indexing requests, fabricated reviews, paid links or unsupported product claims were used.

- Deployed commits: `bc57ffe`, `e01f3f4`, `0d6dc68`, `16d0505`.
- Production build and TypeScript passed. Structured-data checks passed for 47 rendered pages, including 27 semantic Product entities and visible FAQs; invented offers and ratings are blocked.
- Source lint passed. All 52 mocked quote API cases passed, with no real enquiry emails sent.
- Live audit passed all 44 sitemap pages and 80 internal link targets. Unique metadata, canonical URLs, one H1, heading hierarchy, alt attributes, OG images, JSON-LD, robots and expected missing-product 404s passed.
- Phone preview passed at 390px with no horizontal overflow. PAC quote prefill and progression to the contact step passed without submitting a live enquiry.
- All five cited public guidance URLs returned HTTP 200 after redirects.
- Search Console accepted the sitemap submission on 27 October and reported Success, last read 27 October and 44 discovered pages. Discovered does not mean indexed.

| Mobile Lighthouse, same public homepage | Before | After |
|---|---:|---:|
| Performance | 95 | 97 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| LCP | 2.9 s | 2.6 s |
| CLS | 0 | 0 |
| Total blocking time | 40 ms | 30 ms |
| First contentful paint | 1.1 s | 0.9 s |

These are single-run laboratory measurements, subject to network variability. LCP remains slightly above the 2.5-second good threshold in this run. No passing real-user INP claim is made. Before/after JSON reports are kept locally in `output/`.

## Measurement rules

- Track the same Nepal-filtered queries and equivalent 28-day windows in Search Console; split mobile and desktop. Record clicks, impressions, CTR, average position and the actual landing URL. Average position is not a fixed ranking for every person.
- Baseline mobile Lighthouse: performance 95, accessibility 100, best practices 100, SEO 100; LCP 2.9 seconds, CLS 0, TBT 40 ms. These lab values do not measure real-user INP. Record after-deployment results separately, including date/device/consent state.
- Preserve GA4 consent. `contact_click` measures contact intent, `quote_open` an opening, `generate_lead` a successful website submission. None proves a completed sale. Separate staff/test visits from business reporting where possible.
- Do not equate llms exports, bot access, valid JSON-LD or a Lighthouse score with guaranteed rankings or AI citations.

## Technical release

- [ ] Confirm production redirects HTTP/apex to the canonical HTTPS www host.
- [ ] Validate all sitemap URLs, page titles/descriptions, one H1, breadcrumbs, image alt attributes, canonical URLs and incoming links.
- [ ] Verify the homepage opens directly with no entry animation, opaque overlay or scroll lock, including without JavaScript.
- [ ] Run source lint, TypeScript/production build, structured-data regression checks and the mocked quote API cases.
- [ ] Verify quote prefill, WhatsApp enquiry, consent withdrawal and client-side page views after deployment. Never submit a fabricated customer enquiry to test live delivery without identifying it as a test.
- [ ] Confirm generated `/llms.txt` and `/llms-full.txt` reflect public canonical content, with no customer data or internal TODOs.
- [ ] Check actual CDN/WAF logs for verified search crawlers. User-agent spoof tests alone cannot prove crawler access. Preserve security controls rather than disabling the firewall.

## Google Search Console

- [x] Resubmit the updated sitemap once after release and confirm Success and discovered URL count (44, 27 October 2026).
- [ ] Inspect priority pages: PAC Powder, TCCA, Bleaching Powder and pool category. Request indexing where eligible; do not repeatedly submit unchanged pages.
- [ ] Follow up discovered/not-indexed URLs. The last audit showed nine; exclusions for redirect URLs are expected. Check current data before reporting a new count.
- [ ] Check manual actions, security issues, HTTPS and real-user Core Web Vitals. Improve only confirmed issues; do not treat insufficient field data as a passing result.

## Bing Webmaster Tools

- [x] Verify the canonical property and submit its sitemap (23 November). Used direct homepage verification instead of linking Search Console. Bing processed the sitemap successfully and discovered 44 URLs.
- [ ] Review indexing and crawler reports; ensure Bingbot is not challenged by CDN rules.
- [x] Configure an IndexNow ownership file and a reviewed manual submission tool for genuine updates. It is not a Google indexing API. Run `node scripts/submit-indexnow.cjs /changed-page` for a read-only preflight; add `--submit` only after the content and ownership file are live. There is no build, page-view or scheduled submission hook.

## Google Business Profile and identity

- [ ] Keep the customer location **Banshidhar Marg, Kathmandu 44600, Nepal**, phone **01-4543654**, website and hours consistent across verified listings.
- [ ] Keep **Gokarneshor-06, Kathmandu** separately labeled as the registered address. Do not create duplicate location profiles for an office that does not receive customers.
- [ ] Confirm the most accurate business category, products and service areas. Add original packaging, dispatch and team photos with permission.
- [ ] Ask actual customers for honest reviews using the existing Google review link. Do not preselect stars, offer rewards or gate negative feedback.
- [ ] Add the website and contact details to legitimate Nepal business/industry directories with accurate information; review each listing before submission.

## Relevant links and original evidence

- [ ] Ask real manufacturers/import partners, associations and customers with appropriate public supplier pages for factual mentions or links. Obtain permission before sending outreach.
- [ ] Publish real product/label photos, documented grades and useful source-reviewed guidance. Do not buy links, fabricate customers or create repeated city doorway pages.
- [ ] Keep Everest Beverage labeled as a sister company, not an alternative identity of ESCU.

## Content and documentation TODO register

The owner confirmed SDS and related product documents are shared after an enquiry. This is a confirmed workflow, not a public document download library.

- TODO: verify product labels/specifications for every listed product before publishing numerical concentration, purity, physical properties or dosage. In particular, confirm the meaning of the existing TCCA 90% product name. No PAC 30% grade should be inferred from a search alias.
- Owner confirmed pack sizes in kg on 28 October, including liquid drums. Published for all 27 products; smaller quantities only on the seven specified cleaning products. Wax Fuel remains a tin with weight confirmed on enquiry; Cleaning Powder's container type remains unspecified.
- TODO: confirm Wax Fuel tin weight, Cleaning Powder container type, minimum order quantities, origin/manufacturer, price validity and current stock per product. Do not infer any from a generic chemical name.
- TODO: supply original product and packaging photos with usage rights. The shared hero is illustrative, not evidence of ESCU stock.
- TODO: identify a real, qualified technical reviewer before publishing quantitative treatment or pool-dosing calculations. Company editorial attribution is not a chemical qualification.
- TODO: obtain and review true equivalent Nepali translations before adding `/ne/...`, reciprocal hreflang and a language selector. Do not relabel English pages or use partial translations as equivalents.
- TODO: publish only genuine certifications, approvals, reviews and customer examples, with permission. No placeholders should appear in public copy or schema.

## Structured-data policy

- A single organization/local-business identity, a WebSite entity, page/breadcrumb entities, visible FAQs and semantic Product identities describe the real catalogue.
- The catalogue is quotation-based. Product schema does not claim Google product-rich-result eligibility. No fake offers, zero prices, ratings, brand/manufacturer, GTIN or stock status may be added to satisfy a test.
- FAQPage describes visible answers; Google retired FAQ rich results in May 2026. Validate schema vocabulary and visible-content consistency separately from Google feature eligibility.
- Use Schema.org validation for semantic Product entities; use Google's Rich Results Test only for supported features. An ineligible rich result is not the same as invalid JSON-LD.

## 90-day plan

### Days 1–14: establish accurate coverage

Release in small commits, verify all routes/flows, submit sitemap, establish query/landing-page baselines and confirm GA4 events. Review labels/documents for PAC, TCCA and bleaching powder first. Record exact AI-search prompts, date, language, country context, answer and citations across ChatGPT Search, Claude web search, Perplexity and Gemini; do not infer broad absence from one answer.

### Days 15–45: deepen first-party information

Add verified packaging and specification information, real photos and reviewed answers to the highest-impression pages. Improve guides based on actual enquiries. Complete Bing verification and legitimate profile consistency. Seek a small number of relevant real-world mentions. Compare equal 28-day periods; avoid rewriting every page weekly because rankings fluctuate.

### Days 46–90: measure and refine

Review Nepal organic leads, quote outcomes, contact intent, indexed coverage and target-query landing pages. Improve titles/content where query intent is mismatched. Assess guide usefulness and internal links. Publish reviewed Nepali equivalents when ready. Repeat the same AI-citation prompt set and record results without guaranteeing citation or page-one placement.
