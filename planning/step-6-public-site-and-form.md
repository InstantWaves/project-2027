# Step 6 — Public site and application flow

**Status:** Frontend experience implemented as a reviewable preview; not connected to a live application service.  
**Scope:** Public landing-page UI, mobile-first form journey, client-side preview validation, and placeholder content. No real applicant data is collected.

## Implemented in the frontend

- German landing page with hero, event details marked provisional, event overview, three-step explainer, host/venue placeholders, Group Hangouts section, application form, FAQ, and footer/legal placeholders.
- Responsive layouts for mobile and desktop, system-font stack, keyboard focus styling, reduced-motion handling, field labels, semantic sections, expandable FAQ, and an accessible error summary.
- Draft three-step form: group information; three participant records; review and the primary applicant's individual acknowledgements/consents.
- Client-side validation for required fields, yes/no choices, 500-character story limit, distinct email addresses within the group, valid email shape, minimum age 18, and primary applicant phone.
- Event date, time, city, provisional venue label, and confirmation state moved into `frontend/src/config/event.ts`.
- Preview completion state explaining that, in the eventual live flow, the other two people confirm individually. It explicitly states the preview did not save or send data.
- No analytics, tracking scripts, external font provider, logos, or unapproved photos are loaded.

## Deliberately not connected yet

- The submit action stays in the browser preview. There is no API request, database write, confirmation email, token generation, or real application receipt.
- Consent language is still draft wording from the supplied brief and is visibly marked for legal review. Do not activate real consent collection until legal approval.
- Event date/time, venue, address, capacity, application window, selection date, final Group Hangouts product description, and app link remain provisional or absent.
- Host/venue photography is represented by abstract placeholders; no people or venue photos were supplied/approved.
- Optional uploads are not shown because private storage and safe media handling are not verified.
- The frontend form does not check whether an email already exists across other groups; that must be enforced by the future backend/database.
- Real form submission and individual confirmation belong in the backend workflow and must be implemented before public launch.

## Code locations

- `frontend/src/App.tsx` — page sections and multi-step form.
- `frontend/src/App.css` and `frontend/src/index.css` — temporary design tokens and responsive styles.
- `frontend/src/config/event.ts` — provisional event values.
- `frontend/index.html` — German document metadata/title.

## Step tracking

Step 6's front-end landing page and preview form flow are implemented. The live application flow remains incomplete until connected to secure backend storage and individual email-confirmation services. **Work recorded: 6 of 10 steps. Remaining: 4 steps.**
