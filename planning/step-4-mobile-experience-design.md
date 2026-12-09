# Step 4 — Mobile-first experience and content specification

**Status:** Design direction drafted; brand, event facts, copy, and legal approvals pending  
**Scope:** UX/content specification only. No frontend or visual assets have been built.  
**Working assumption:** Hamburg audience group-application flow from the landing-page brief. The ticket journey is not yet confirmed.

## Design goals

- Make the event and “apply as a group of three” clear within the first mobile screen.
- Explain selection, timing, individual confirmation, and lack of admission guarantee before collecting information.
- Keep the form manageable on a phone, with clear progress, field labels, error summaries, and recovery from interruption.
- Make each participant responsible for their own required acknowledgements/consents.
- Use German and informal “Du” language after copy approval.
- Meet keyboard, screen-reader, contrast, zoom, and touch-target accessibility needs.

## Page architecture and low-fidelity wireframe

```text
[Header: approved Tinder / Group Hangouts identity, if supplied]
[Hero: event title, confirmed date + Hamburg location, approved claim]
[Primary CTA: Als Gruppe bewerben]
[Short note: free; exactly 3 people; selection; no admission guarantee]

[Was euch erwartet]
[Comedy / audience interaction / groups meet groups]
[Participation on stage is voluntary]

[So funktioniert's]
1. Apply with three people
2. Everyone confirms individually
3. Organizers select; response date shown when confirmed

[Host + venue]
[Approved host image + short bio]
[Approved venue image + address/event details]

[Group Hangouts]
[Short approved product explanation + approved app link]

[Application form]
[FAQ]
[Footer: legal links + organizer/contact details]
```

Mobile layout uses one column, full-width primary actions, short text blocks, and generous spacing. On wide screens, host and venue information may sit side by side; keep the reading and action order consistent with mobile. The header should stay compact; a fixed CTA may be considered only if it does not obscure form controls or consent text.

### Above-the-fold content hierarchy

1. Event name.
2. Final date/time and Hamburg venue/city. Do not display provisional details as confirmed.
3. Approved campaign claim (the brief proposes: “Das Beste an Tinder findet nicht auf Tinder statt.”).
4. “Als Gruppe bewerben” primary action.
5. A short eligibility line: three people, 18+, free, selection-based.

## Application journey

Use a short, clearly numbered multi-step form with progress text such as “Schritt 2 von 4”. Preserve valid data when the user goes back. Avoid unexpectedly clearing fields. On submit, prevent duplicate requests and show a useful pending state.

### Proposed screens

1. **Group details:** group name; Tinder and Group Hangouts yes/no questions; best group-chat story (max 500 characters); optional referral source. Show why the story is requested and that it is reviewed for selection.
2. **Participants:** three participant panels with first name, last name, email, age, optional social handle; primary applicant phone number only. Label the primary applicant clearly. Do not let the applicant accept consent on behalf of the other two.
3. **Optional media:** show only if upload scope and hosting capability are approved. Explain allowed type, size, duration, access, and use before selection. Hide this step entirely if uploads are excluded.
4. **Review and submit:** accessible summary with edit links; show the primary applicant’s own required consent/acknowledgements using only approved text. Explain that participants two and three must confirm through their own email links and the group is not complete until all three have acted.
5. **Application received (pending friends):** explain next steps, email delivery expectations, deadline if confirmed, resend/help path, and that there is no admission guarantee. Avoid saying the application is complete until all three have confirmed.
6. **Individual confirmation page:** explain that the link belongs to one participant; show the approved statements and an explicit confirm action. Opening the link alone must not confirm. Show expired/used/invalid link recovery.
7. **Fully confirmed receipt:** shown only when all three have completed the required actions. Repeat the selection timeline and no-guarantee statement using approved wording.

### Validation and accessibility behavior

- Put errors next to fields and provide a linked summary at the top after submit.
- Use text and accessible state, not color alone, to identify errors or completion.
- Announce step changes, upload status, and submission state to assistive technology.
- Keep keyboard focus visible and move it sensibly after validation errors or step changes.
- Use appropriate email, numeric age, and telephone input modes without relying on browser validation alone.
- Use a character counter for the 500-character story and include the remaining count in accessible text.
- Do not use disabled styling as the only way to communicate why submission is blocked.

## FAQ structure and draft topics

Draft answers must be written and approved after event facts and legal decisions are final. Include:

- Is admission free?
- Who can apply? (18+; exactly three; ID requirement)
- Does applying guarantee a place?
- How does individual confirmation work?
- When and how will the group hear back?
- Will there be filming or photography, and how will image permissions work?
- Do we have to go on stage? (No; participation is voluntary, subject to final host format.)
- Are drinks provided? (Answer pending; do not imply alcohol or availability.)
- How do we get to the venue? (Final venue/address and transport wording pending.)
- How are personal data and uploaded media used, stored, and deleted? (Legal approval pending.)

## Email template design

Use a consistent, accessible German email shell with plain-text fallback, clear sender/reply-to, descriptive subject and preheader, a single main action, and a concise plain URL fallback. Keep each send tied to an approved template version and record delivery outcome. No real campaign email is sent during development.

| Template | Trigger/audience | Main action/content |
|---|---|---|
| Individual confirmation | Immediately after application; participants two and three | Confirm personally; explain consent and expiry; provide support/resend route. |
| Complete-application receipt | When all three participants complete their actions | Confirm application receipt, selection timeline, and no admission guarantee. |
| Acceptance and ticket | On approved selection date; all group members | Individual ticket/QR, attendance-confirmation deadline, venue/date/ID details (all configurable). |
| Waiting list | Selection date; all group members | Explain waitlist status and when an update is expected. |
| Rejection | Selection date; all group members | Friendly outcome and approved Group Hangouts link. |
| Waitlist promotion | When a place becomes available | Explain offer and response deadline; issue/activate ticket as approved. |
| Attendance confirmation reminder | Only if the final workflow requires it | Remind accepted participants to confirm by the stated deadline. |
| Event reminder | Before event to confirmed attendees | Final venue, entry time, ID, and approved filming notice. |
| Post-event thanks | After event to the approved recipient list | Thank-you and approved follow-up link. |

## Temporary design system (not final Tinder branding)

Use token names so supplied brand values can replace placeholders without changing layouts. Until official files arrive, use a quiet neutral prototype palette and labeled placeholder assets only; do not present a guessed accent color as Tinder-approved.

- `color.background`, `color.surface`, `color.text`, `color.text-muted`, `color.border`, `color.action`, `color.focus`, `color.error`, `color.success` — values awaiting approved brand/accessibility review.
- `font.body`, `font.display` — system fallback during wireframing; replace only with supplied/licensed approved fonts.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64 px.
- Content width: narrow reading measure for text; wider container for desktop sections; one column on mobile.
- Buttons and fields: large touch targets, persistent visible labels, clear focus and disabled/error states.
- Motion: subtle and nonessential; respect reduced-motion preferences; no animation required to understand or complete a task.
- Images: use neutral labeled placeholders until cleared assets are supplied. No yellow, alcohol imagery, unrelated logos, blurry images, or unapproved people.

## Wording and image rules from the briefs

- Always use “Group Hangouts”.
- Avoid “Swipe”, “Catfish”, hook-up references, and describing Group Hangouts as a date.
- Romance may be described only as a possible bonus, never as the promise.
- No alcohol imagery. Do not invent drinks information.
- All people shown need approved image rights.
- Brand assets, all page copy, and all email content require Tinder approval before publication/sending.

## Approval checklist before implementation

- Confirm final event facts, venue, ticketing/application flow, CTA destination, and deadlines.
- Obtain brand guidelines, approved logos, fonts, colors, image assets, and the referenced mockup.
- Approve German landing-page copy, FAQ answers, and all email text.
- Approve consent wording, filming/image permissions, privacy/terms copy, and confirmation screen text with legal stakeholders.
- Confirm which optional media upload fields appear and their rules.
- Review mobile and desktop wireframes, keyboard flow, screen-reader states, contrast, and reduced-motion behavior.

## Step tracking

Step 4 has a page/content structure and interaction specification. It remains a draft pending brand and content approval. **Planning artifacts created: 4 of 10 steps. Remaining: 6 steps.**
