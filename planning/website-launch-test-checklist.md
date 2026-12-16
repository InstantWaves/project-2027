now comes the Hard part :)

# Website launch test checklist · Group Hangouts Comedy Night

Use this checklist on the final approved staging or production setup. Start with one complete test group: one person applies and shares the confirmation link with two friends. Each friend confirms separately. Verify that the application and both confirmations can be matched, the correct messages are sent, and the team can see the group's status.

**Do not use real participant data during dry runs.** Use controlled test inboxes and clearly marked test records. Run live end-to-end checks only after the backend, forms, and email delivery are connected and approved.

## Decisions to settle before testing

- [ ] Confirm the event date, venue, address, capacity, application close, friend-confirmation deadline, decision date, lead reconfirmation deadline, waitlist dates, and event-day entry time. The draft dates refer to January 2027; confirm they are still correct.
- [ ] Choose one confirmation window. The supplied checklist says **24 hours**; the later proposed process says **48 hours**. Update the form, emails, website, reminders, and tests to the approved value.
- [ ] Confirm entry method. The proposed process removes QR codes and uses a name-based guest list plus ID. The existing project plan still mentions QR ticketing. Remove or retain QR-specific functionality and tests according to the final decision.
- [ ] Confirm group size and minimum attendance rule, vetting criteria, scoring, decision owners, capacity/overbooking policy, and whether a whole group is accepted or declined together.
- [ ] Decide how Tinder-profile eligibility is defined and checked. Confirm whether the form collects an acknowledgement only or whether another verification step is required.
- [ ] Approve the rules for incomplete groups, late confirmations, substitutions, post-acceptance dropouts, duplicate applications, team switches, and no-shows.
- [ ] Approve privacy notice, data controller/processor roles, consent wording, retention, deletion/request process, and any filming or image-use consent.
- [ ] Confirm approved German participant-facing copy and legal/brand approvals, including use of Tinder branding and event naming.

## 1. Website, content, and mobile layout

- [ ] Open the final domain in a private window. Check HTTPS and confirm the application and friend-confirmation pages load.
- [ ] Test on a real phone and desktop. Confirm the layout, embedded or native forms, scrolling, keyboard behavior, error messages, and submit buttons work at common screen sizes.
- [ ] Click every button and link, including the friend-confirmation link on the thank-you page and in emails. Check that links use the final domain and correct routes.
- [ ] Check the German copy, event date, time, venue, address, logo/brand assets, privacy notice, accessibility text, metadata, and placeholders.
- [ ] Search all ticket-giveaway public posts, pages, captions, and the landing page. Confirm each has **“Produced by Instant Waves” at the very bottom**.
- [ ] Where ticket-related copy says “Tinder Event” or “hosted by Tinder,” confirm the required disclaimer appears below that content at the bottom of the asset/page/caption.
- [ ] Confirm the website, form, thank-you pages, FAQ, and emails use the same event details, rules, deadlines, and entry instructions.
- [ ] Confirm the application page and private friend-confirmation page show the required landing-page/event details consistently.

## 2. Group application form

- [ ] Submit a valid test application with a group name, group story, and the required details for each member: full name, email, and date of birth. Include the lead's phone number if the approved form requires it.
- [ ] Confirm every required acknowledgement is present and separately understandable: eligibility/Tinder-profile requirement, event rules, privacy notice, and any legally approved consent. Keep filming/image consent separate from general event acceptance if it is used.
- [ ] Submit with a missing required field, malformed email, invalid date of birth, and unchecked required acknowledgement. Confirm errors are clear, accessible, and in German.
- [ ] Test the minimum age rule, including a person exactly 18 if eligible, and one person below the minimum age. Confirm the form's rule matches approved copy.
- [ ] Test the group-story limit at 500 and 501 characters. Confirm enforcement and explanation.
- [ ] Test duplicate emails within one group and any approved duplicate checks across groups. Confirm the system prevents or flags duplicates in line with the policy.
- [ ] Confirm the form prevents an invalid group size and explains the required number of members.
- [ ] Check the form's data collection against the approved privacy notice: no unnecessary fields, no accidental public exposure, and no collection of Tinder login credentials.
- [ ] Confirm the success page shows the actual group name, explains what happens next, states the approved confirmation deadline, and provides a working link for friends to confirm.
- [ ] Verify the application receipt email confirms receipt only; it must not imply acceptance. It should state when the team expects a decision once the date is approved.

## 3. Friend-confirmation form

- [ ] Have two friends open the same invitation link and confirm separately with different email addresses. Verify both records match the original group and neither overwrites the other.
- [ ] If the group name is prefilled, test names with spaces, an umlaut, and an ampersand. If entered manually, test a typo, extra spaces, and a nonexistent group name.
- [ ] Confirm friends can review and submit their own full name, email, date of birth, and required acknowledgements without seeing or changing another member's private details.
- [ ] Check that the confirmation page and email show the correct group name, confirm the submission was received, and tell the friend what to do next.
- [ ] Try confirming twice with the same email, confirming as an extra member, and using the same email in two different groups. Confirm the system flags or blocks each case as agreed and gives a clear message.
- [ ] Test an expired, already-used, altered, and wrong-group confirmation link. Confirm each is handled safely and the person is told how to contact the team.
- [ ] Verify that each member's confirmation timestamp is recorded and visible to authorized staff for deadline decisions.

## 4. Email delivery and application records

- [ ] Submit both live forms with controlled inboxes, ideally using two email providers. Check inbox and spam/junk folders.
- [ ] Verify each participant autoresponder goes to the address entered in that form, and each internal notification reaches only the intended work inbox.
- [ ] Check sender name/address, reply-to, German subject and copy, submitted details, event/deadline information, and clickable links.
- [ ] Search for literal placeholders such as `[Teamname]`, missing values, incorrect names, or sensitive information included in the wrong recipient's email.
- [ ] Confirm applications and confirmations appear in the authorized admin view with correct timestamps, group linkage, status, and audit history.
- [ ] Verify edits, resends, retries, and duplicate submissions do not create unintended extra confirmation emails or duplicate records.
- [ ] Check Jotform submissions and view allowance if Jotform is used. Include full groups, incomplete groups, replacements, and retries in the estimate. If the custom backend is used instead, check database/storage limits and monitoring.
- [ ] Check that access to records is limited to authorized staff and that exports/downloads are handled according to the approved privacy process.

## 5. Deadlines, vetting, acceptance, and edge cases

- [ ] Run cases where both friends confirm on time, only one confirms, neither confirms, and a friend confirms late. Verify statuses, timestamps, reminders, and the staff member responsible for follow-up.
- [ ] Test the reminder schedule and deadline behavior at the exact boundary, including the case where a confirmation window extends past application close.
- [ ] Test a teammate substitution before acceptance and after acceptance, according to the approved cutoff. Confirm the new member completes their own confirmation and the old member's status is updated.
- [ ] Test a dropout before acceptance, after acceptance, and on event day. Confirm the remaining group members' eligibility follows the approved minimum-group rule.
- [ ] Test a group applying just before registration closes and confirm the system applies the approved cutoff rule consistently.
- [ ] Run a small vetting exercise with complete and incomplete groups, duplicates, and groups with different story scores. Confirm reviewers can apply the criteria consistently, record decisions, and restrict access to applicant data.
- [ ] Test accepted, waitlisted, and declined groups. Confirm each receives the correct message and that all intended group members or only the intended lead are contacted, as agreed.
- [ ] Test lead reconfirmation, no response, waitlist offers, waitlist response deadline, and transfer of a released place to the next eligible group.
- [ ] Test duplicate applications and attempts to join multiple groups. Confirm the agreed rule is applied and staff can resolve flagged cases.
- [ ] Test a request to switch teams and confirm the process either supports it or clearly explains that it is not allowed.
- [ ] Confirm cancellation links update the group's status and release the place or notify the team as designed.

## 6. Ticket or guest-list entry

Run the applicable path only after the entry method is approved.

**If using the proposed name-based guest list:**

- [ ] Confirm the final guest list includes the correct group and accepted member names, with no declined, cancelled, or duplicate entries.
- [ ] Rehearse check-in using group name, attendee's full name, and ID. Check name variations, misspellings, late arrivals, a person arriving without their group, and an attendee missing from the list.
- [ ] Confirm authorized staff can find and mark attendees as checked in without exposing the full applicant database.
- [ ] Confirm the acceptance email clearly acts as entry confirmation and says no QR ticket is needed; state the ID requirement and arrival information.

**If QR tickets are retained:**

- [ ] Scan a valid ticket, scan it twice, and try a cancelled ticket. Confirm duplicate and invalid scans are rejected clearly.
- [ ] Test ticket delivery, name matching, replacement/cancellation, offline or poor-network handling, and the guest-list fallback for someone without a usable QR code.

## 7. Final end-to-end rehearsal

- [ ] Run the complete journey on the final domain: application, two friend confirmations, internal review, acceptance/waitlist/decline, lead reconfirmation, reminder, cancellation or replacement, and event-day check-in.
- [ ] Have someone unfamiliar with the process complete the flow on their phone without instructions. Confirm they can tell what they have completed, what happens next, when they will hear back, and what they need to bring.
- [ ] Verify all approved launch gates are closed: live backend and storage, email delivery, admin access, privacy/legal copy, branding approval, capacity controls, retention/deletion process, backups, and support ownership.
- [ ] Record test date, environment, tester, result, evidence or issue link, owner, and retest result for every failed check.
- [ ] Do not share the application link publicly until the responsible team approves the test results and launch readiness.
