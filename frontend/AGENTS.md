# Website language requirements

- The website is German only for now. German is the only language shown to visitors across the main page, application page, private confirmation page, navigation, metadata, accessibility text, and messages.
- Do not show a language toggle. Keep German as the only visitor facing language for now, with language dependent copy structured so English can be added later without duplicating page markup.
- Do not ship mixed language screens. Keep dates, names, brand terms, and URLs unchanged where appropriate.
- Jotform embeds should request German with the `language=de` parameter. The corresponding German translation must also be enabled in the Jotform form settings.
- Before completing a content change, verify the production build.
- The confirmation page must render its confirmation form first, followed by the same landing-page details from the shared landing-page component. Whenever landing-page content or details change, keep the confirmation page in sync by reusing that component rather than maintaining a separate copy.
- Preserve visible source credits for third party and official brand imagery; the Tinder branding remains subject to approval before launch.
