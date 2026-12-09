import { useEffect, useState, type FormEvent } from 'react'
import { eventConfig } from './config/event'
import './App.css'

type Choice = 'yes' | 'no' | ''
type ConsentKey = 'adult' | 'terms' | 'privacy' | 'filming' | 'story'
type Participant = {
  firstName: string
  lastName: string
  email: string
  age: string
  socialHandle: string
  phone: string
}
type ApplicationForm = {
  groupName: string
  usesTinder: Choice
  triedGroupHangouts: Choice
  story: string
  referral: string
  participants: Participant[]
  consents: Record<ConsentKey, boolean>
}

const initialParticipant = (): Participant => ({
  firstName: '',
  lastName: '',
  email: '',
  age: '',
  socialHandle: '',
  phone: '',
})

const initialForm = (): ApplicationForm => ({
  groupName: '',
  usesTinder: '',
  triedGroupHangouts: '',
  story: '',
  referral: '',
  participants: [initialParticipant(), initialParticipant(), initialParticipant()],
  consents: { adult: false, terms: false, privacy: false, filming: false, story: false },
})

const consentItems: { key: ConsentKey; text: string }[] = [
  { key: 'adult', text: 'Ich bin mindestens 18 und bringe am Abend einen Ausweis mit.' },
  {
    key: 'terms',
    text: 'Ich akzeptiere die Teilnahmebedingungen und weiß, dass die Bewerbung keinen Einlass garantiert.',
  },
  { key: 'privacy', text: 'Ich habe die Datenschutzhinweise gelesen.' },
  {
    key: 'filming',
    text: 'Ich bin einverstanden, dass am Abend gefilmt wird und Tinder die Aufnahmen auf seinen Kanälen nutzt.',
  },
  {
    key: 'story',
    text: 'Der Host darf unsere Story auf der Bühne vorlesen, auf Wunsch ohne Namen.',
  },
]

const stepNames = ['Eure Gruppe', 'Drei Personen', 'Prüfen & bestätigen']
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function App() {
  const [form, setForm] = useState<ApplicationForm>(initialForm)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<string[]>([])
  const [previewComplete, setPreviewComplete] = useState(false)

  useEffect(() => {
    document.getElementById('application-step-title')?.focus({ preventScroll: true })
  }, [step])

  useEffect(() => {
    if (errors.length > 0) document.getElementById('form-error-summary')?.focus()
  }, [errors])

  function updateParticipant(index: number, field: keyof Participant, value: string) {
    setForm((current) => ({
      ...current,
      participants: current.participants.map((participant, participantIndex) =>
        participantIndex === index ? { ...participant, [field]: value } : participant,
      ),
    }))
  }

  function validateStep(currentStep: number) {
    const issues: string[] = []

    if (currentStep === 0) {
      if (!form.groupName.trim()) issues.push('Bitte gib eurer Gruppe einen Namen.')
      if (!form.usesTinder) issues.push('Bitte wähle aus, ob ihr Tinder nutzt.')
      if (!form.triedGroupHangouts) issues.push('Bitte wähle aus, ob ihr Group Hangouts schon ausprobiert habt.')
      if (!form.story.trim()) issues.push('Bitte erzähl eure Gruppenchat-Story.')
      if (form.story.length > 500) issues.push('Eure Story darf höchstens 500 Zeichen lang sein.')
    }

    if (currentStep === 1) {
      form.participants.forEach((participant, index) => {
        const number = index + 1
        if (!participant.firstName.trim()) issues.push(`Person ${number}: Vorname fehlt.`)
        if (!participant.lastName.trim()) issues.push(`Person ${number}: Nachname fehlt.`)
        if (!emailPattern.test(participant.email.trim())) issues.push(`Person ${number}: Bitte prüfe die E-Mail-Adresse.`)
        const age = Number(participant.age)
        if (!participant.age || !Number.isInteger(age) || age < 18) {
          issues.push(`Person ${number}: Alle Teilnehmenden müssen mindestens 18 sein.`)
        }
        if (index === 0 && !participant.phone.trim()) issues.push('Bitte gib eine Handynummer für die Ansprechperson an.')
      })

      const normalizedEmails = form.participants.map((participant) => participant.email.trim().toLowerCase())
      if (normalizedEmails.every(Boolean) && new Set(normalizedEmails).size !== normalizedEmails.length) {
        issues.push('Alle drei E-Mail-Adressen müssen unterschiedlich sein.')
      }
    }

    if (currentStep === 2 && consentItems.some(({ key }) => !form.consents[key])) {
      issues.push('Bitte bestätige jede für dich vorgesehene Erklärung.')
    }

    setErrors(issues)
    return issues.length === 0
  }

  function advance() {
    if (!validateStep(step)) return
    setStep((current) => Math.min(current + 1, stepNames.length - 1))
  }

  function goBack() {
    setErrors([])
    setStep((current) => Math.max(current - 1, 0))
  }

  function completePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validateStep(2)) return
    setPreviewComplete(true)
    setErrors([])
  }

  function resetPreview() {
    setForm(initialForm())
    setStep(0)
    setPreviewComplete(false)
    setErrors([])
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Group Hangouts Comedy Night – Startseite">
          <span>GROUP HANGOUTS<span className="wordmark-sub">COMEDY NIGHT · HAMBURG</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          <a href="#abend">Der Abend</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#fragen">FAQ</a>
        </nav>
        <a className="button button-small header-cta" href="#bewerbung">Zu dritt bewerben <span aria-hidden="true">↗</span></a>
      </header>

      <main id="top">
        <div className="preview-banner" role="status">
          <span className="preview-dot" aria-hidden="true" />
          Vorschau · Bewerbungen sind noch nicht freigeschaltet. Es werden keine Daten gespeichert oder versendet.
        </div>

        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> EIN ABEND FÜR EURE CREW</p>
            <h1 id="hero-title">Group Hangouts<br /><span>Comedy Night</span></h1>
            <p className="hero-claim">Eure Crew trifft andere. Comedy bringt euch ins Gespräch.</p>
            <div className="event-meta" aria-label="Vorläufige Veranstaltungsdaten">
              <span><strong>{eventConfig.date}</strong><small>{eventConfig.eventFactsConfirmed ? 'bestätigt' : 'geplant'}</small></span>
              <i aria-hidden="true" />
              <span><strong>{eventConfig.time}</strong><small>{eventConfig.eventFactsConfirmed ? 'bestätigt' : 'geplant'}</small></span>
              <i aria-hidden="true" />
              <span><strong>{eventConfig.city}</strong><small>{eventConfig.venueLabel}</small></span>
            </div>
            <a className="button button-primary hero-cta" href="#bewerbung">Als Gruppe bewerben <span aria-hidden="true">↓</span></a>
            <p className="hero-note">Kostenlos · Genau 3 Personen · Ab 18 · Auswahl statt Einlassgarantie</p>
          </div>
          <div className="hero-art" aria-label="Grafische Vorschau, keine Eventaufnahme" role="img">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sticker sticker-top">EURE CREW<br />IST DER<br />MAIN ACT</div>
            <div className="art-number">03</div>
            <div className="art-caption"><span>FREUND:INNEN</span><span>×</span><span>GUTE STORYS</span></div>
            <div className="art-star" aria-hidden="true">✳</div>
          </div>
          <div className="hero-bottomline"><span>HAMBURG · JANUAR 2027</span><span>LAUT LACHEN. ZUSAMMEN KOMMEN.</span></div>
        </section>

        <section className="intro-section section-wrap" id="abend" aria-labelledby="intro-title">
          <div className="section-index">01 / DER ABEND</div>
          <div className="intro-content">
            <h2 id="intro-title">Euer Gruppenchat<br /><em>kommt raus.</em></h2>
            <p className="intro-lead">Der Group-Hangouts-Gedanke kommt live nach Hamburg: gemeinsam mit Freund:innen losziehen, zusammen lachen und andere Gruppen treffen. Comedy ist der Icebreaker für einen Abend, der sich mehr nach Ausgehen mit der Crew als nach einem klassischen Date anfühlt.</p>
            <div className="intro-foot"><span className="asterisk" aria-hidden="true">✳</span><p>Auf die Bühne? Nur wenn ihr wollt. Mitmachen ist freiwillig.</p></div>
          </div>
        </section>

        <section className="steps-section section-wrap" id="ablauf" aria-labelledby="steps-title">
          <div className="section-heading">
            <div><p className="eyebrow">02 / IN DREI SCHRITTEN</p><h2 id="steps-title">So läuft’s.</h2></div>
            <p>Alle drei sind dabei? Dann seid ihr startklar für eure Bewerbung.</p>
          </div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><div className="step-graphic graphic-people" aria-hidden="true"><b>●</b><b>●</b><b>●</b></div><h3>Zu dritt bewerben</h3><p>Eine Person trägt eure Gruppe ein. Genau drei Leute, alle mindestens 18.</p></article>
            <article className="step-card"><span className="step-number">02</span><div className="step-graphic graphic-check" aria-hidden="true"><span>✓</span><span>✓</span><span>✓</span></div><h3>Alle bestätigen</h3><p>Jede Person bestätigt selbst per E-Mail. Erst dann ist eure Bewerbung vollständig.</p></article>
            <article className="step-card"><span className="step-number">03</span><div className="step-graphic graphic-date" aria-hidden="true"><span>22</span><small>JAN</small></div><h3>Wir wählen aus</h3><p>Die Teilnahme ist kostenlos, aber nicht garantiert. Die Rückmeldung kommt nach der Auswahl.</p></article>
          </div>
        </section>

        <section className="host-venue section-wrap" aria-label="Host und Veranstaltungsort">
          <article className="placeholder-card host-card">
            <div className="placeholder-image host-placeholder"><span>HOST<br />FOLGT</span><span className="image-tag">FOTO NACH FREIGABE</span></div>
            <div className="placeholder-copy"><p className="eyebrow">03 / HOST</p><h2>Wer bringt<br />euch zum Lachen?</h2><p>Host und Kurz-Bio werden ergänzt, sobald sie bestätigt und freigegeben sind.</p></div>
          </article>
          <article className="placeholder-card venue-card">
            <div className="placeholder-image venue-placeholder"><span>HAMBURG<br />ABENDS</span><span className="image-tag">LOCATION-FOTO FOLGT</span></div>
            <div className="placeholder-copy"><p className="eyebrow">04 / LOCATION</p><h2>Hamburg.<br />Details folgen.</h2><p>Venue und Adresse werden nach der finalen Bestätigung ergänzt.</p></div>
          </article>
        </section>

        <section className="feature-section section-wrap" aria-labelledby="feature-title">
          <figure className="feature-visual">
            <img
              src="/images/tinder-group-hangouts-press-asset.png"
              alt="Vier Tinder Group Hangouts App-Ansichten: Freund:innen einladen, eine Aktivität planen, andere Gruppen entdecken und gemeinsam matchen."
              loading="lazy"
              width="600"
              height="396"
            />
            <figcaption>Produktansichten: <a href="https://www.tinderpressroom.com/2026-09-30-Tinder-Launches-Group-Hangouts-A-New,-Low-Pressure-Way-to-Meet-Someone-New-With-Your-Friends" target="_blank" rel="noreferrer">Tinder Pressroom ↗</a></figcaption>
          </figure>
          <div className="feature-copy">
            <p className="eyebrow">05 / GROUP HANGOUTS AUF TINDER</p>
            <h2 id="feature-title">Erst als Crew matchen.<br /><em>Dann zusammen los.</em></h2>
            <p>In der Tinder-Funktion erstellt ihr eine Gruppe mit mindestens drei Personen, legt eine Aktivität und Zeit fest und entdeckt Gruppen in der Kartenansicht. Wenn ihr euch gegenseitig liked, startet ein gemeinsamer Gruppenchat – für den Plan und den Schritt vom Chat ins echte Leben.</p>
            <ol className="group-feature-flow">
              <li><span>01</span><div><strong>Gruppe starten</strong><p>Du lädst mindestens zwei Freund:innen ein.</p></div></li>
              <li><span>02</span><div><strong>Plan festlegen</strong><p>Ihr wählt eine Aktivität und einen Zeitpunkt.</p></div></li>
              <li><span>03</span><div><strong>Andere Gruppen entdecken</strong><p>Ihr liked Gruppen, die euch interessieren.</p></div></li>
              <li><span>04</span><div><strong>Gemeinsam matchen</strong><p>Bei gegenseitigem Like öffnet sich ein Gruppenchat.</p></div></li>
            </ol>
            <p className="feature-footnote">Jede Person entscheidet selbst, ob sie beitritt. Die Funktion ist in ausgewählten Märkten verfügbar; die Verfügbarkeit kann je nach Region variieren. Die Bewerbung für diese Comedy Night läuft separat über diese Website.</p>
            <a className="feature-link" href="https://www.help.tinder.com/hc/de/articles/46714669437453-Group-Hangouts" target="_blank" rel="noreferrer">Mehr zu Group Hangouts <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="application-section" id="bewerbung" aria-labelledby="application-title">
          <div className="section-wrap application-wrap">
            <div className="application-intro">
              <p className="eyebrow">06 / EURE BEWERBUNG</p>
              <h2 id="application-title">Drei Leute.<br /><em>Eine gute Story.</em></h2>
              <p>Eine Person füllt das Formular für die Gruppe aus. Eure beiden Freund:innen bestätigen anschließend selbst per E-Mail.</p>
              <ul className="application-facts"><li><span>✓</span> Genau 3 Personen</li><li><span>✓</span> Alle mindestens 18</li><li><span>✓</span> Kostenlos, Auswahl erforderlich</li></ul>
              <div className="note-card"><span aria-hidden="true">i</span><p>Diese Vorschau ist noch nicht mit dem Bewerbungsservice verbunden. Bitte keine echten persönlichen Daten eingeben.</p></div>
            </div>

            <div className="form-card">
              {previewComplete ? (
                <div className="preview-complete" role="status" aria-live="polite">
                  <div className="success-mark" aria-hidden="true">✓</div>
                  <p className="eyebrow">VORSCHAU ABGESCHLOSSEN</p>
                  <h3>So würde es weitergehen.</h3>
                  <p>Im Live-System würden die beiden anderen Personen jetzt jeweils eine eigene Bestätigungs-E-Mail erhalten.</p>
                  <p className="privacy-note">Deine Eingaben wurden nicht gespeichert oder versendet.</p>
                  <button className="button button-outline" type="button" onClick={resetPreview}>Vorschau neu starten</button>
                </div>
              ) : (
                <form noValidate onSubmit={completePreview}>
                  <div className="form-topline"><span>GRUPPENBEWERBUNG</span><span>CA. 3 MIN.</span></div>
                  <h3 id="application-step-title" tabIndex={-1}>{stepNames[step]}</h3>
                  <div className="progress-track" role="progressbar" aria-label="Fortschritt im Formular" aria-valuemin={1} aria-valuemax={stepNames.length} aria-valuenow={step + 1}>
                    {stepNames.map((name, index) => <span key={name} className={index <= step ? 'progress-segment active' : 'progress-segment'} />)}
                  </div>
                  <p className="step-count">SCHRITT {step + 1} VON {stepNames.length}</p>

                  {errors.length > 0 && <div id="form-error-summary" className="error-summary" role="alert" tabIndex={-1}><strong>Bitte prüfe noch:</strong><ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul></div>}

                  {step === 0 && <div className="form-fields">
                    <label className="field-label" htmlFor="groupName">Wie heißt eure Gruppe? <span>Pflichtfeld</span></label>
                    <input id="groupName" autoComplete="off" value={form.groupName} onChange={(event) => setForm((current) => ({ ...current, groupName: event.target.value }))} placeholder="z. B. Die Mittwochsrunde" />
                    <fieldset className="choice-field"><legend>Seid ihr auf Tinder? <span>Pflichtfeld</span></legend><ChoiceButtons name="usesTinder" value={form.usesTinder} onChange={(value) => setForm((current) => ({ ...current, usesTinder: value }))} /></fieldset>
                    <fieldset className="choice-field"><legend>Habt ihr Group Hangouts schon ausprobiert? <span>Pflichtfeld</span></legend><ChoiceButtons name="triedGroupHangouts" value={form.triedGroupHangouts} onChange={(value) => setForm((current) => ({ ...current, triedGroupHangouts: value }))} /></fieldset>
                    <label className="field-label" htmlFor="story">Eure beste Gruppenchat-Story übers Daten <span>Pflichtfeld · max. 500 Zeichen</span></label>
                    <textarea id="story" rows={5} maxLength={500} value={form.story} onChange={(event) => setForm((current) => ({ ...current, story: event.target.value }))} placeholder="Was muss der Host unbedingt wissen?" />
                    <div className="character-count">{form.story.length}/500</div>
                    <label className="field-label" htmlFor="referral">Wie habt ihr davon erfahren? <span>Optional</span></label>
                    <input id="referral" value={form.referral} onChange={(event) => setForm((current) => ({ ...current, referral: event.target.value }))} placeholder="Zum Beispiel: Tinder-App" />
                  </div>}

                  {step === 1 && <div className="form-fields participants-fields">
                    <p className="field-help">Trag alle drei Personen ein. Die erste Person ist die Ansprechperson und bestätigt ihre eigenen Angaben und Erklärungen im nächsten Schritt.</p>
                    {form.participants.map((participant, index) => <fieldset className="participant-panel" key={index}>
                      <legend><span className="participant-number">0{index + 1}</span> {index === 0 ? 'Ansprechperson' : `Person ${index + 1}`}</legend>
                      <div className="field-pair">
                        <div><label className="field-label" htmlFor={`first-${index}`}>Vorname <span>Pflichtfeld</span></label><input id={`first-${index}`} autoComplete={index === 0 ? 'given-name' : 'off'} value={participant.firstName} onChange={(event) => updateParticipant(index, 'firstName', event.target.value)} /></div>
                        <div><label className="field-label" htmlFor={`last-${index}`}>Nachname <span>Pflichtfeld</span></label><input id={`last-${index}`} autoComplete={index === 0 ? 'family-name' : 'off'} value={participant.lastName} onChange={(event) => updateParticipant(index, 'lastName', event.target.value)} /></div>
                      </div>
                      <label className="field-label" htmlFor={`email-${index}`}>E-Mail-Adresse <span>Pflichtfeld</span></label>
                      <input id={`email-${index}`} type="email" autoComplete={index === 0 ? 'email' : 'off'} value={participant.email} onChange={(event) => updateParticipant(index, 'email', event.target.value)} placeholder="name@beispiel.de" />
                      <div className="field-pair compact-pair">
                        <div><label className="field-label" htmlFor={`age-${index}`}>Alter <span>Pflichtfeld · ab 18</span></label><input id={`age-${index}`} type="number" min="18" max="120" inputMode="numeric" value={participant.age} onChange={(event) => updateParticipant(index, 'age', event.target.value)} placeholder="18+" /></div>
                        <div><label className="field-label" htmlFor={`social-${index}`}>Instagram / TikTok <span>Optional</span></label><input id={`social-${index}`} autoComplete="off" value={participant.socialHandle} onChange={(event) => updateParticipant(index, 'socialHandle', event.target.value)} placeholder="@handle" /></div>
                      </div>
                      {index === 0 && <><label className="field-label" htmlFor="phone">Handynummer der Ansprechperson <span>Pflichtfeld</span></label><input id="phone" type="tel" autoComplete="tel" value={participant.phone} onChange={(event) => updateParticipant(index, 'phone', event.target.value)} placeholder="+49 …" /></>}
                    </fieldset>)}
                    <p className="privacy-note">Jede E-Mail-Adresse kann nur für eine Bewerbung verwendet werden. Die anderen beiden bestätigen später selbst.</p>
                  </div>}

                  {step === 2 && <div className="form-fields review-fields">
                    <p className="field-help">Prüfe deine Angaben. Du bestätigst nur für dich selbst; deine Freund:innen erhalten eigene Bestätigungslinks.</p>
                    <div className="review-card"><div><span>GRUPPE</span><strong>{form.groupName || 'Noch kein Gruppenname'}</strong></div><button type="button" className="text-button" onClick={() => setStep(0)}>Bearbeiten</button></div>
                    <div className="review-card"><div><span>PERSONEN</span><strong>{form.participants.filter((person) => person.firstName || person.email).map((person) => person.firstName || 'Person').join(' · ') || '3 Personen'}</strong><small>Alle mindestens 18 · E-Mails werden individuell bestätigt</small></div><button type="button" className="text-button" onClick={() => setStep(1)}>Bearbeiten</button></div>
                    <div className="consent-heading"><h4>Deine Erklärungen</h4><p>Diese Texte sind noch Entwürfe und müssen vor Veröffentlichung rechtlich freigegeben werden.</p></div>
                    {consentItems.map(({ key, text }) => <label className="consent-item" key={key}><input type="checkbox" checked={form.consents[key]} onChange={(event) => setForm((current) => ({ ...current, consents: { ...current.consents, [key]: event.target.checked } }))} /><span className="custom-check" aria-hidden="true" /><span>{text}<small>Entwurfswortlaut · nur für dich</small></span></label>)}
                    <p className="privacy-note">Im Live-System zählt eure Bewerbung erst, wenn alle drei Personen ihre eigenen Angaben bestätigt haben.</p>
                  </div>}

                  <div className="form-actions">
                    {step > 0 && <button className="button button-back" type="button" onClick={goBack}>← Zurück</button>}
                    {step < 2 ? <button className="button button-primary" type="button" onClick={advance}>Weiter <span aria-hidden="true">→</span></button> : <button className="button button-primary" type="submit">Vorschau abschließen <span aria-hidden="true">→</span></button>}
                  </div>
                  <p className="form-disclaimer">VORSCHAU · KEINE ECHTE BEWERBUNG · KEINE DATENÜBERMITTLUNG</p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="faq-section section-wrap" id="fragen" aria-labelledby="faq-title">
          <div className="faq-heading"><p className="eyebrow">07 / GUT ZU WISSEN</p><h2 id="faq-title">Noch Fragen?</h2><p>Die Antworten werden vor dem Start mit den finalen Eventdetails ergänzt.</p></div>
          <div className="faq-list">
            <details><summary>Kostet die Teilnahme etwas?<span aria-hidden="true">+</span></summary><p>Laut aktuellem Briefing ist die Teilnahme kostenlos. Die finale Information wird vor der Veröffentlichung bestätigt.</p></details>
            <details><summary>Wer kann sich bewerben?<span aria-hidden="true">+</span></summary><p>Ihr bewerbt euch zu dritt und müsst alle mindestens 18 Jahre alt sein. Am Abend ist ein Ausweis erforderlich.</p></details>
            <details><summary>Bekommen wir sicher einen Platz?<span aria-hidden="true">+</span></summary><p>Nein. Die Bewerbung garantiert keinen Einlass. Die Gruppen werden nach Bewerbungsschluss ausgewählt.</p></details>
            <details><summary>Müssen wir auf die Bühne?<span aria-hidden="true">+</span></summary><p>Nein. Mitmachen auf der Bühne ist freiwillig.</p></details>
            <details><summary>Wird an dem Abend gefilmt?<span aria-hidden="true">+</span></summary><p>Das ist geplant. Die finalen Hinweise zu Aufnahmen und Bildrechten werden vor der Veröffentlichung ergänzt.</p></details>
            <details><summary>Wo findet das Event statt und gibt es Getränke?<span aria-hidden="true">+</span></summary><p>Venue, Adresse, Anreise und Getränkeangebot sind noch nicht final bestätigt.</p></details>
            <details><summary>Was passiert mit unseren Daten?<span aria-hidden="true">+</span></summary><p>Die Datenschutzhinweise und Aufbewahrungsfristen müssen noch rechtlich freigegeben werden. Diese Vorschau übermittelt keine Daten.</p></details>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-main"><a className="wordmark footer-wordmark" href="#top"><span>GROUP HANGOUTS<span className="wordmark-sub">COMEDY NIGHT · HAMBURG</span></span></a><p>Das Beste an Tinder findet nicht auf Tinder statt.</p><a className="back-top" href="#top">Zurück nach oben ↑</a></div>
        <div className="footer-bottom"><span>© 2027 · EVENTDETAILS VORLÄUFIG</span><div><span>Impressum · folgt</span><span>Datenschutz · folgt</span><span>Teilnahmebedingungen · folgen</span></div></div>
      </footer>
    </>
  )
}

function ChoiceButtons({ name, value, onChange }: { name: string; value: Choice; onChange: (choice: Choice) => void }) {
  return <div className="choice-row">
    <label className={value === 'yes' ? 'radio-choice selected' : 'radio-choice'}><input type="radio" name={name} value="yes" checked={value === 'yes'} onChange={() => onChange('yes')} /><span>Ja</span></label>
    <label className={value === 'no' ? 'radio-choice selected' : 'radio-choice'}><input type="radio" name={name} value="no" checked={value === 'no'} onChange={() => onChange('no')} /><span>Nein</span></label>
  </div>
}

export default App
