# Website language requirements

- The website is English only for now. English is the only language shown to visitors, including on the main page, application page, confirmation page, navigation, forms, metadata, accessibility text, and messages.
- Do not show language toggles or add German user-facing copy yet.
- Keep language-dependent copy organized so a German translation can be added later without duplicating page markup. When German is introduced, add complete translations for all user-visible content and restore a language selector as a coordinated change.
- Do not ship mixed-language screens. Keep dates, names, brand terms, and URLs unchanged where appropriate.
- Preserve entered form data if language selection is introduced later. Set the document `lang` attribute and localized metadata when additional languages are added.
- Before completing a content change, verify the production build.
- Preserve visible source credits for third-party and official brand imagery; the Tinder branding remains subject to approval before launch.
