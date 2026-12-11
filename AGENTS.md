UGC acceptance/onboarding mutations use authenticated server functions to validate invitations, progress and post ownership.
<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Creator data uses separate tables and /creators, /fr/createurs, /en/creators routes; never reuse author tables, to prevent mixing.
- Public creator forms write through server functions in src/lib/creator-apply.functions.ts (honeypot + IP/email rate limit, service role); the tables have no anon policies.
- Creator Account Agreement lives in `documents` (slug `creator-agreement`); the slideshow variant is derived in code by dropping clause 5 and renumbering — keep one text, never two.
- Public creator application forms use distinct localized routes (`/fr/candidature-*`, `/en/*-application`); legacy `/creators/*/apply` paths only detect language and redirect.

- Only admins have a space here: src/lib/account-role.ts homeFor sends admins to /hub/slideshows and everyone else to /account-not-set-up; why: the site is slideshow-only.

- Slideshow pay zones: country_zones/pay_zones drive slideshow_applications.zone by trigger; the guide is merged server-side (slideshow-zones.functions.ts) so no other zone figures reach the client. UGC never uses zones.
- Creator-facing forms use the shared creator-validation utility before showing failures; why: raw validation, database, or payment-provider errors must never reach creators.
- Hub scheduled jobs live in src/lib/hub-automation.server.ts behind /api/public/cron/ugc/$job with job_locks leases; why: one authenticated entry point and no overlapping runs.
- The OS bridge is live for slideshow posters (17/10): contract signature triggers createPosterInOs (failure never blocks signing; Retry on the card); weekly rows stay an explicit admin action; why: only poster creation is automatic, money never moves by itself.
- Slideshows use slideshows.server.ts/functions.ts and slideshow_applications, never creators. Signing saves startMondayAtSignature with signature/status before OS so dates agree. vitest.config.ts skips RPC transforms for mocked handler tests.
- No components defined inside render around inputs; save on button/blur; why: remounts broke typing.

- Slideshows uses its own PosterGuideEditor with poster labels and zone merge fields; why: keep author editing pages unchanged.
- Slideshow CRM styling is scoped by slides-crm; shared detail Sheets reuse PosterCard and all existing server actions, and Rates uses an opt-in compact view; why: keep other tracks, settings, public pages and lifecycle behavior unchanged.

- Slideshow landing/form copy for all 30 languages comes only from src/i18n/slideshow-pages.json via slideshow-pages.ts (EN/FR keep historic URLs, others /{urlCode}/creators/slideshow[/apply]); why: one final translated source, no hardcoded strings.
- Public slideshow pay previews reuse getSlideshowPayInfo and carry only a validated ISO country query into the form; why: show existing rates before applying without changing payouts or storing personal data.
- Slideshow OS referral codes use separate expiring browser storage and slideshow_applications.ref, then non-blocking request.waitUntil notifications and the existing signing payload; why: preserve other tracks and application success.
- OS email and Brevo event receivers are authenticated TanStack public server routes using the existing Brevo credential, never Lovable's managed generic sender; why: external OS-authored referral messages need provider headers and event tracking without changing existing email call sites.
- Ruul journey uses a dedicated protected route and pure read model in ruul-journey.ts, with OS referral mapping isolated in normalizeReferral; why: tracking must not change slideshow lifecycle and incomplete OS timestamps must never be invented.
- Slideshow attribution lives in slideshow-attribution.ts plus its DB trigger; last UTM touch wins, declared answers separate, consent gates identifiers/Meta (shared Lead UUIDs); why: auditable tracking without altering funnels.
- Site is slideshow-only: other tracks' routes were removed (tables kept; code before 2908c0bc); src/server.ts redirects /, all supported /{lang} homes and slideshow recruiting pages to the join site with a query-preserving 302; home beforeLoad hooks also redirect client navigation, and old creator URLs redirect to slideshow pages; why: new applications happen on the join site without affecting existing applicants or Hub.
- Slideshow auto-accept lives in slideshow-auto-accept.ts (pure rule, also drives Hub reason badges) and .server.ts (runs before acknowledgement on submit and via the hourly slides-auto-accept cron, max 100, audited in activity_log); it always calls acceptSlideshowApplication and marks decided_via='auto' because decided_by is a profile uuid; why: one acceptance path.
- Every absolute link comes from SITE_URL in src/config/site.ts (server code may override via env SITE_URL); why: the domain moved once already and must change in one place.
- Admin auth email callbacks use admin-auth-links.ts with the current origin and public /auth or /reset-password paths; /auth validates the recovered user's role before routing, so removed author paths and anonymous account creation are not used.

- Poster email layout stays in slideshow-email-render.ts; slideshow-start.ts shares Paris Sunday-midnight dates across emails, signing and the signing-page preview; why: dates agree without lifecycle changes.
- Poster templates share the Help footer and one payment-copy helper; reminder jobs preserve the seven-day no-backfill window and report send/timeline failures, with no arbitrary 500-row cut; why: consistent messages and observable reminders without contacting historical applicants.
- Poster/OS-relay emails audit every Brevo result via slideshow-email-audit.server.ts (service-role atomic timeline merge); Hub shows failures/IDs, acceptance is not delivery; why: visible provider failures.
- Poster email copy: static per-language dicts in slideshow-email-i18n.ts, picked by country, English if incomplete; why: no half-translated emails.
- Bulk acceptance uses confirmed IDs and preview-order country quotas; why: no other applicants or later arrivals.
