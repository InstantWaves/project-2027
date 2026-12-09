import { useEffect, useState, type FormEvent } from 'react'
import { eventConfig } from './config/event'
import './App.css'

const en: Record<string, string> = {
  'Hauptnavigation':'Main navigation','Der Abend':'The night','Ablauf':'How it works','Zu dritt bewerben':'Apply as a group','Vorschau · Bewerbungen sind noch nicht freigeschaltet. Es werden keine Daten gespeichert oder versendet.':'Preview · Applications are not open yet. No data is stored or sent.',
  'EIN ABEND FÜR EURE CREW':'A NIGHT FOR YOUR CREW','Eure Crew trifft andere. Comedy bringt euch ins Gespräch.':'Your crew meets other crews. Comedy gets the conversation going.','Vorläufige Veranstaltungsdaten':'Tentative event details','bestätigt':'confirmed','geplant':'planned','Als Gruppe bewerben':'Apply as a group','Kostenlos · Genau 3 Personen · Ab 18 · Auswahl statt Einlassgarantie':'Free · Exactly 3 people · 18+ · Selection required, entry not guaranteed.',
  'Grafische Vorschau, keine Eventaufnahme':'Illustrative preview, not event footage','EURE CREW':'YOUR CREW','IST DER':'IS THE','MAIN ACT':'MAIN ACT','FREUND:INNEN':'FRIENDS','GUTE STORYS':'GOOD STORIES','LAUT LACHEN. ZUSAMMEN KOMMEN.':'LAUGH LOUD. GET TOGETHER.','01 / DER ABEND':'01 / THE NIGHT','Euer Gruppenchat':'Your group chat','kommt raus.':'goes live.','Der Group-Hangouts-Gedanke kommt live nach Hamburg: gemeinsam mit Freund:innen losziehen, zusammen lachen und andere Gruppen treffen. Comedy ist der Icebreaker für einen Abend, der sich mehr nach Ausgehen mit der Crew als nach einem klassischen Date anfühlt.':'The Group Hangouts spirit is coming to Hamburg: go out with friends, laugh together and meet other groups. Comedy breaks the ice for a night that feels more like going out with your crew than a classic date.','Auf die Bühne? Nur wenn ihr wollt. Mitmachen ist freiwillig.':'On stage? Only if you want to. Taking part is optional.',
  '02 / IN DREI SCHRITTEN':'02 / THREE SIMPLE STEPS','So läuft’s.':'How it works.','Alle drei sind dabei? Dann seid ihr startklar für eure Bewerbung.':'All three in? Then you’re ready to apply.','Eine Person trägt eure Gruppe ein. Genau drei Leute, alle mindestens 18.':'One person registers your group. Exactly three people, all aged 18 or over.','Alle bestätigen':'Everyone confirms','Jede Person bestätigt selbst per E-Mail. Erst dann ist eure Bewerbung vollständig.':'Each person confirms by email. Your application is complete only after everyone confirms.','Wir wählen aus':'We select groups','Die Teilnahme ist kostenlos, aber nicht garantiert. Die Rückmeldung kommt nach der Auswahl.':'Taking part is free, but not guaranteed. We’ll get back to you after selection.',
  'Host und Veranstaltungsort':'Host and venue','HOST':'HOST','FOLGT':'COMING SOON','FOTO NACH FREIGABE':'PHOTO TO FOLLOW','03 / HOST':'03 / HOST','Wer bringt':'Who will make','euch zum Lachen?':'you laugh?','Host und Kurz-Bio werden ergänzt, sobald sie bestätigt und freigegeben sind.':'The host and bio will be added once confirmed and approved.','HAMBURG':'HAMBURG','ABENDS':'AFTER DARK','LOCATION-FOTO FOLGT':'VENUE PHOTO TO FOLLOW','04 / LOCATION':'04 / VENUE','Hamburg.':'Hamburg.','Details folgen.':'Details to come.','Venue und Adresse werden nach der finalen Bestätigung ergänzt.':'The venue and address will be added once confirmed.',
  'Produktansichten:':'Product screens:','05 / GROUP HANGOUTS AUF TINDER':'05 / TINDER GROUP HANGOUTS','Erst als Crew matchen.':'Match as a crew.','Dann zusammen los.':'Then head out together.','In der Tinder-Funktion erstellt ihr eine Gruppe mit mindestens drei Personen, legt eine Aktivität und Zeit fest und entdeckt Gruppen in der Kartenansicht. Wenn ihr euch gegenseitig liked, startet ein gemeinsamer Gruppenchat – für den Plan und den Schritt vom Chat ins echte Leben.':'With Tinder Group Hangouts, create a group of at least three, choose an activity and time, and discover groups on the map. If you like each other, a group chat opens so you can make a plan and take things offline.','Gruppe starten':'Start a group','Du lädst mindestens zwei Freund:innen ein.':'Invite at least two friends.','Plan festlegen':'Choose a plan','Ihr wählt eine Aktivität und einen Zeitpunkt.':'Pick an activity and a time.','Andere Gruppen entdecken':'Discover other groups','Ihr liked Gruppen, die euch interessieren.':'Like groups that interest you.','Gemeinsam matchen':'Match together','Bei gegenseitigem Like öffnet sich ein Gruppenchat.':'A mutual like opens a group chat.','Jede Person entscheidet selbst, ob sie beitritt. Die Funktion ist in ausgewählten Märkten verfügbar; die Verfügbarkeit kann je nach Region variieren. Die Bewerbung für diese Comedy Night läuft separat über diese Website.':'Everyone chooses whether to join. Group Hangouts is available in selected markets; availability varies by region. Applications for this comedy night are handled separately on this website.','Mehr zu Group Hangouts':'Learn more about Group Hangouts',
  '06 / EURE BEWERBUNG':'06 / YOUR APPLICATION','Drei Leute.':'Three people.','Eine gute Story.':'One great story.','Eine Person füllt das Formular für die Gruppe aus. Eure beiden Freund:innen bestätigen anschließend selbst per E-Mail.':'One person fills in the group application. Your two friends then confirm by email themselves.','Genau 3 Personen':'Exactly 3 people','Alle mindestens 18':'Everyone aged 18 or over','Kostenlos, Auswahl erforderlich':'Free, selection required','Diese Vorschau ist noch nicht mit dem Bewerbungsservice verbunden. Bitte keine echten persönlichen Daten eingeben.':'This preview is not connected to an application service. Please do not enter real personal information.','VORSCHAU ABGESCHLOSSEN':'PREVIEW COMPLETE','So würde es weitergehen.':'Here’s what would happen next.','Im Live-System würden die beiden anderen Personen jetzt jeweils eine eigene Bestätigungs-E-Mail erhalten.':'In the live system, the other two people would each receive a confirmation email now.','Deine Eingaben wurden nicht gespeichert oder versendet.':'Your entries were not saved or sent.','Vorschau neu starten':'Start preview again','GRUPPENBEWERBUNG':'GROUP APPLICATION','CA. 3 MIN.':'ABOUT 3 MIN.','Eure Gruppe':'Your group','Drei Personen':'Three people','Prüfen & bestätigen':'Review & confirm','Fortschritt im Formular':'Form progress','SCHRITT':'STEP','VON':'OF','Bitte prüfe noch:':'Please check the following:','Wie heißt eure Gruppe?':'What’s your group called?','Pflichtfeld':'Required','Seid ihr auf Tinder?':'Are you on Tinder?','Ja':'Yes','Nein':'No','Habt ihr Group Hangouts schon ausprobiert?':'Have you tried Group Hangouts yet?','Eure beste Gruppenchat-Story übers Daten':'Your best group chat dating story','Pflichtfeld · max. 500 Zeichen':'Required · max. 500 characters','Was muss der Host unbedingt wissen?':'What should the host know?','Wie habt ihr davon erfahren?':'How did you hear about this?','Optional':'Optional','Zum Beispiel: Tinder-App':'For example: Tinder app','Trag alle drei Personen ein. Die erste Person ist die Ansprechperson und bestätigt ihre eigenen Angaben und Erklärungen im nächsten Schritt.':'Add all three people. The first person is the contact and will confirm their own details and declarations in the next step.','Ansprechperson':'Contact person','Person':'Person','Vorname':'First name','Nachname':'Last name','E-Mail-Adresse':'Email address','name@beispiel.de':'name@example.com','Alter':'Age','Pflichtfeld · ab 18':'Required · 18+','Instagram / TikTok':'Instagram / TikTok','Handynummer der Ansprechperson':'Contact person’s mobile number','Jede E-Mail-Adresse kann nur für eine Bewerbung verwendet werden. Die anderen beiden bestätigen später selbst.':'Each email address can only be used for one application. The other two people will confirm themselves later.','Prüfe deine Angaben. Du bestätigst nur für dich selbst; deine Freund:innen erhalten eigene Bestätigungslinks.':'Review your details. You confirm only for yourself; your friends will receive their own confirmation links.','GRUPPE':'GROUP','Noch kein Gruppenname':'No group name yet','Bearbeiten':'Edit','PERSONEN':'PEOPLE','3 Personen':'3 people','Alle mindestens 18 · E-Mails werden individuell bestätigt':'Everyone 18+ · Each person confirms by email','Deine Erklärungen':'Your declarations','Diese Texte sind noch Entwürfe und müssen vor Veröffentlichung rechtlich freigegeben werden.':'These are draft texts and must receive legal approval before publication.','Entwurfswortlaut · nur für dich':'Draft wording · for you only','Im Live-System zählt eure Bewerbung erst, wenn alle drei Personen ihre eigenen Angaben bestätigt haben.':'In the live system, your application is complete only after all three people confirm their own details.','← Zurück':'← Back','Weiter':'Continue','Vorschau abschließen':'Complete preview','VORSCHAU · KEINE ECHTE BEWERBUNG · KEINE DATENÜBERMITTLUNG':'PREVIEW · NOT A REAL APPLICATION · NO DATA TRANSMITTED',
  '07 / GUT ZU WISSEN':'07 / GOOD TO KNOW','Noch Fragen?':'Questions?','Die Antworten werden vor dem Start mit den finalen Eventdetails ergänzt.':'Answers will be updated with final event details before launch.','Kostet die Teilnahme etwas?':'Does it cost anything to take part?','Laut aktuellem Briefing ist die Teilnahme kostenlos. Die finale Information wird vor der Veröffentlichung bestätigt.':'According to the current brief, taking part is free. This will be confirmed before publication.','Wer kann sich bewerben?':'Who can apply?','Ihr bewerbt euch zu dritt und müsst alle mindestens 18 Jahre alt sein. Am Abend ist ein Ausweis erforderlich.':'Apply as a group of three. Everyone must be at least 18 and bring ID on the night.','Bekommen wir sicher einen Platz?':'Are we guaranteed a place?','Nein. Die Bewerbung garantiert keinen Einlass. Die Gruppen werden nach Bewerbungsschluss ausgewählt.':'No. Applying does not guarantee entry. Groups will be selected after applications close.','Müssen wir auf die Bühne?':'Do we have to go on stage?','Nein. Mitmachen auf der Bühne ist freiwillig.':'No. Going on stage is optional.','Wird an dem Abend gefilmt?':'Will there be filming?','Das ist geplant. Die finalen Hinweise zu Aufnahmen und Bildrechten werden vor der Veröffentlichung ergänzt.':'Filming is planned. Final information about footage and image rights will be added before publication.','Wo findet das Event statt und gibt es Getränke?':'Where is the event and will drinks be available?','Venue, Adresse, Anreise und Getränkeangebot sind noch nicht final bestätigt.':'The venue, address, travel details and drinks are not yet confirmed.','Was passiert mit unseren Daten?':'What happens to our data?','Die Datenschutzhinweise und Aufbewahrungsfristen müssen noch rechtlich freigegeben werden. Diese Vorschau übermittelt keine Daten.':'The privacy notice and retention periods still need legal approval. This preview does not transmit data.','Zurück nach oben ↑':'Back to top ↑','© 2027 · EVENTDETAILS VORLÄUFIG':'© 2027 · TENTATIVE EVENT DETAILS','Impressum · folgt':'Imprint · coming soon','Datenschutz · folgt':'Privacy · coming soon','Teilnahmebedingungen · folgen':'Terms · coming soon',
  'Bitte gib eurer Gruppe einen Namen.':'Please enter a name for your group.','Bitte wähle aus, ob ihr Tinder nutzt.':'Please say whether you use Tinder.','Bitte wähle aus, ob ihr Group Hangouts schon ausprobiert habt.':'Please say whether you have tried Group Hangouts.','Bitte erzähl eure Gruppenchat-Story.':'Please tell us your group chat story.','Eure Story darf höchstens 500 Zeichen lang sein.':'Your story can be up to 500 characters.','Vorname fehlt.':'First name is missing.','Nachname fehlt.':'Last name is missing.','Bitte prüfe die E-Mail-Adresse.':'Please check the email address.','Alle Teilnehmenden müssen mindestens 18 sein.':'Everyone taking part must be at least 18.','Bitte gib eine Handynummer für die Ansprechperson an.':'Please enter a mobile number for the contact person.','Alle drei E-Mail-Adressen müssen unterschiedlich sein.':'All three email addresses must be different.','Bitte bestätige jede für dich vorgesehene Erklärung.':'Please confirm each declaration that applies to you.',
  'Ich bin mindestens 18 und bringe am Abend einen Ausweis mit.':'I am at least 18 and will bring ID on the night.','Ich akzeptiere die Teilnahmebedingungen und weiß, dass die Bewerbung keinen Einlass garantiert.':'I accept the terms and understand that applying does not guarantee entry.','Ich habe die Datenschutzhinweise gelesen.':'I have read the privacy notice.','Ich bin einverstanden, dass am Abend gefilmt wird und Tinder die Aufnahmen auf seinen Kanälen nutzt.':'I agree to filming at the event and to Tinder using the footage on its channels.','Der Host darf unsere Story auf der Bühne vorlesen, auf Wunsch ohne Namen.':'The host may read our story on stage, without names if we prefer.','Group Hangouts Comedy Night – Startseite':'Group Hangouts Comedy Night – Home','Vier Tinder Group Hangouts App-Ansichten: Freund:innen einladen, eine Aktivität planen, andere Gruppen entdecken und gemeinsam matchen.':'Four Tinder Group Hangouts app screens: invite friends, plan an activity, discover other groups and match together.','Vorschau':'Preview',
  'language-label':'Choose language',
  '29. Januar 2027':'January 29, 2027','20:00 Uhr':'8:00 PM','Location folgt':'Venue to be announced','HAMBURG · JANUAR 2027':'HAMBURG · JANUARY 2027',
  'HAMBURG · COMEDY · GOOD COMPANY':'HAMBURG · COMEDY · GOOD COMPANY','ZUSAMMEN RAUS.':'OUT TOGETHER.','Ein Abend, der sich leicht anfühlt.':'A night that feels easy.','Gute Leute, gute Geschichten und ein Anlass, endlich gemeinsam auszugehen.':'Good people, great stories and a reason to finally go out together.','COMEDY NIGHT · HAMBURG':'COMEDY NIGHT · HAMBURG','Foto-Inspiration von ColdApproach: ein möglicher Look für einen Abend in der Stadt.':'Photo inspiration by ColdApproach: one way a night out in the city might look.','Foto: ColdApproach':'Photo: ColdApproach','Group Hangouts öffnen':'Explore Group Hangouts','EURE CREW, EUER ABEND':'YOUR CREW, YOUR NIGHT','Drei Freund:innen. Ein gemeinsamer Abend.':'Three friends. One night out.','Tinder Group Hangouts':'Tinder Group Hangouts','Events entdecken':'Discover events','Über Tinder':'About Tinder','Hilfe & Sicherheit':'Help & safety','Instagram':'Instagram','TikTok':'TikTok','Datenschutz':'Privacy','Nutzungsbedingungen':'Terms of service','App herunterladen':'Get the app','Ein Konzept für die Group Hangouts Comedy Night in Hamburg.':'A concept page for the Group Hangouts Comedy Night in Hamburg.','TINDER ist eine Marke von Tinder LLC.':'TINDER is a trademark of Tinder LLC.','Symbolik für Comedy, Freund:innen und echtes Zusammenkommen.':'A little icon language for comedy, friends and getting together in real life.',
  'ZUSAMMEN':'TOGETHER','RAUS.':'OUT.','Ein Abend für Freund:innen, Comedy und echte Begegnungen in Hamburg.':'A night for friends, comedy and real-life connections in Hamburg.','Ein unabhängiges Eventkonzept · Markenfreigabe ausstehend.':'Independent event concept · brand approval pending.','EVENT':'EVENT','TINDER':'TINDER','SOCIAL':'SOCIAL','GET THE APP':'GET THE APP','TINDER™ ist eine Marke von Tinder LLC.':'TINDER™ is a trademark of Tinder LLC.','Eventkonzept · nicht von Tinder LLC betrieben.':'Event concept · not operated by Tinder LLC.',
  'Foto-Inspiration von':'Photo inspiration by','Eine Besucherin genießt einen Abend in einem warm beleuchteten Restaurant.':'A guest enjoying an evening out in a warmly lit restaurant.',
  'Erstellt eine Gruppe mit mindestens drei Personen, wählt Aktivität und Zeit und entdeckt andere Gruppen. Bei gegenseitigem Like startet euer Gruppenchat.':'Create a group of at least three, choose an activity and time, and discover other groups. A mutual like starts your group chat.',
  'Es ist ein Match.':'It’s a Match.','Mit Group Hangouts könnt ihr gemeinsam mit euren Freund:innen neue Leute kennenlernen. Erst matchen, dann gemeinsam etwas erleben.':'With Group Hangouts, you and your friends can meet new people together. Match first, then make something happen.','„Kommt mit! Was: Comedy Night. Wann: 29. Januar.“':'“Come along! What: Comedy Night. When: January 29.”','Group Hangouts entdecken':'Discover Group Hangouts','Drei Freund:innen, eine Comedy Night.':'Three friends, one comedy night.','Das Tinder Group Hangouts App-Erlebnis.':'The Tinder Group Hangouts app experience.','Foto von drei Freund:innen':'Photo of three friends','Profilbild':'Profile photo',
}
const de = Object.fromEntries(Object.entries(en).map(([german, english]) => [english, german]))
function localizePage(language: 'en' | 'de') {
  const dictionary = language === 'en' ? en : de
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let node: Node | null
  while ((node = walker.nextNode())) {
    const text = node.textContent ?? ''
    const trimmed = text.trim()
    if (dictionary[trimmed]) node.textContent = text.replace(trimmed, dictionary[trimmed])
  }
  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[placeholder], textarea[placeholder]').forEach((el) => {
    const value = el.getAttribute('placeholder') ?? ''
    if (dictionary[value]) el.setAttribute('placeholder', dictionary[value])
  })
  document.querySelectorAll<HTMLElement>('[aria-label], [alt], [title]').forEach((el) => {
    for (const attr of ['aria-label', 'alt', 'title']) {
      const value = el.getAttribute(attr)
      if (value && dictionary[value]) el.setAttribute(attr, dictionary[value])
    }
  })
}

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
const tinderAppUrl = 'https://open.tinder.com/9K8a/ddbsovjl'
function PhotoCard({ src, alt, className, objectPosition = 'center' }: { src: string; alt: string; className: string; objectPosition?: string }) {
  return <figure className={`photo-card ${className}`}><img src={src} alt={alt} loading="lazy" style={{ objectPosition }} /></figure>
}

function App() {
  const [language, setLanguage] = useState<'en' | 'de'>(() => {
    try { return window.localStorage.getItem('group-hangouts-language') === 'de' ? 'de' : 'en' } catch { return 'en' }
  })
  const [form, setForm] = useState<ApplicationForm>(initialForm)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<string[]>([])
  const [previewComplete, setPreviewComplete] = useState(false)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'en' ? 'Group Hangouts Comedy Night · Hamburg' : 'Group Hangouts Comedy Night · Hamburg'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', language === 'en'
      ? 'Group Hangouts Comedy Night in Hamburg — a comedy night for groups of friends. Event details and application preview.'
      : 'Group Hangouts Comedy Night in Hamburg — eine Comedy-Nacht für Freundesgruppen. Eventdetails und Bewerbungsvorschau.')
    try { window.localStorage.setItem('group-hangouts-language', language) } catch { /* storage can be disabled */ }
    localizePage(language)
  })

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
        <a className="tinder-header-logo" href="https://tinder.com/about#tinder-features" aria-label="Tinder — About Tinder"><img src="/images/tinder-logo-red.png" alt="TINDER" /></a>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          <a href="#abend">Der Abend</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#fragen">FAQ</a>
        </nav>
        <div className="language-toggle" role="group" aria-label={language === 'en' ? 'Choose language' : 'Sprache wählen'}>
          <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" aria-pressed={language === 'de'} onClick={() => setLanguage('de')}>DE</button>
        </div>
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
          <div className="hero-art" role="group" aria-label={language === 'en' ? 'Group Hangouts photo collage' : 'Group Hangouts Fotocollage'}>
            <PhotoCard className="hero-friends-main" src="/images/group-hangouts-friends.jpeg" alt={language === 'en' ? 'Two friends posing together in a profile photo' : 'Zwei Freund:innen zusammen auf einem Profilfoto'} objectPosition="center" />
            <PhotoCard className="hero-friends-crop crop-one" src="/images/group-profile-one.jpeg" alt={language === 'en' ? 'A friend smiling outdoors' : 'Eine Freund:in lächelt draußen'} />
            <PhotoCard className="hero-friends-crop crop-two" src="/images/group-profile-two.jpeg" alt={language === 'en' ? 'A friend relaxing' : 'Eine Freund:in entspannt'} />
            <PhotoCard className="hero-friends-crop crop-three" src="/images/group-profile-three.jpeg" alt={language === 'en' ? 'A friend at a party' : 'Eine Freund:in auf einer Party'} />
            <img className="hero-product-shot" src="/images/tinder-group-hangouts-press-asset.png" alt={language === 'en' ? 'Official Tinder Group Hangouts app screenshot' : 'Offizieller Screenshot der Tinder Group Hangouts App'} loading="lazy" />
            <span className="hero-collage-label">HAMBURG · JAN 2027</span>
          </div>
          <div className="hero-bottomline"><span>HAMBURG · JANUAR 2027</span><span>LAUT LACHEN. ZUSAMMEN KOMMEN.</span></div>
        </section>

        <section className="night-out section-wrap" aria-labelledby="night-out-title">
          <div className="night-out-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> HAMBURG · COMEDY · GOOD COMPANY</p>
            <h2 id="night-out-title">ZUSAMMEN<br /><em>RAUS.</em></h2>
            <p>Gute Leute, gute Geschichten und ein Anlass, endlich gemeinsam auszugehen.</p>
            <div className="event-symbols" aria-label="Symbolik für Comedy, Freund:innen und echtes Zusammenkommen.">
              <span><b aria-hidden="true">✳</b> Comedy</span><span><b aria-hidden="true">♡</b> Crew</span><span><b aria-hidden="true">⌖</b> Hamburg</span>
            </div>
          </div>
          <figure className="night-out-photo">
            <img src="/images/date-proof-35.jpg" alt="Eine Besucherin genießt einen Abend in einem warm beleuchteten Restaurant." width="640" height="932" loading="lazy" />
            <figcaption>Foto-Inspiration von <a href="https://coldapproach.io/" target="_blank" rel="noreferrer">ColdApproach</a></figcaption>
            <span className="photo-stamp" aria-hidden="true">GROUP<br />HANGOUTS<br />✳ HAMBURG</span>
          </figure>
        </section>

        <section className="intro-section section-wrap" id="abend" aria-labelledby="intro-title">
          <div className="section-index">01 / DER ABEND</div>
          <div className="intro-content">
            <h2 id="intro-title">Euer Gruppenchat<br /><em>kommt raus.</em></h2>
            <p className="intro-lead">Gemeinsam losziehen, zusammen lachen und andere Gruppen treffen. Comedy ist der Icebreaker für einen Abend mit eurer Crew.</p>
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
            <p>Erstellt eine Gruppe mit mindestens drei Personen, wählt Aktivität und Zeit und entdeckt andere Gruppen. Bei gegenseitigem Like startet euer Gruppenchat.</p>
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

        <section className="match-section" aria-labelledby="match-title">
          <div className="match-inner">
            <div className="match-heading">
              <p className="eyebrow">GROUP HANGOUTS · HAMBURG</p>
              <h2 id="match-title">Es ist ein Match.</h2>
            </div>
            <div className="match-composition" role="group" aria-label={language === 'en' ? 'Illustrative group match collage' : 'Illustrative Group-Match-Collage'}>
              <PhotoCard className="match-profile match-profile-left" src="/images/group-profile-one.jpeg" alt={language === 'en' ? 'Group profile photo: friend outdoors' : 'Gruppenprofilfoto: Freund:in draußen'} />
              <PhotoCard className="match-profile match-profile-center" src="/images/group-profile-two.jpeg" alt={language === 'en' ? 'Group profile photo: friend relaxing' : 'Gruppenprofilfoto: Freund:in entspannt'} />
              <PhotoCard className="match-profile match-profile-right" src="/images/group-profile-four.jpeg" alt={language === 'en' ? 'Group profile photo: friend smiling' : 'Gruppenprofilfoto: Freund:in lächelt'} />
              <img className="match-product-shot" src="/images/tinder-group-hangouts-press-asset.png" alt={language === 'en' ? 'Illustrative Tinder Group Hangouts app screenshot' : 'Illustrativer Screenshot der Tinder Group Hangouts App'} loading="lazy" />
              <div className="match-chat" aria-label={language === 'en' ? 'Suggested group chat message' : 'Vorgeschlagene Gruppenchat-Nachricht'}>„Kommt mit! Was: Comedy Night. Wann: 29. Januar.“</div>
            </div>
            <div className="match-copy">
              <p>Mit Group Hangouts könnt ihr gemeinsam mit euren Freund:innen neue Leute kennenlernen. Erst matchen, dann gemeinsam etwas erleben.</p>
              <a className="button match-cta" href={tinderAppUrl} target="_blank" rel="noreferrer">Group Hangouts entdecken <span aria-hidden="true">↗</span></a>
            </div>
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
                    {consentItems.map(({ key, text }) => <label className="consent-item" key={key}><input type="checkbox" checked={form.consents[key]} onChange={(event) => setForm((current) => ({ ...current, consents: { ...current.consents, [key]: event.target.checked } }))} /><span className="custom-check" aria-hidden="true" /><span>{language === 'en' ? en[text] : text}<small>{language === 'en' ? 'Draft wording · for you only' : 'Entwurfswortlaut · nur für dich'}</small></span></label>)}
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
        <div className="footer-columns">
          <div className="footer-brand"><a href="#top" aria-label="Zurück nach oben"><img className="footer-flame" src="/images/tinder-flame.png" alt="" /><span>Ein unabhängiges Eventkonzept · Markenfreigabe ausstehend.</span></a><p>Ein Abend für Freund:innen, Comedy und echte Begegnungen in Hamburg.</p><small>Eventkonzept · nicht von Tinder LLC betrieben.</small></div>
          <div className="footer-link-column"><h3>Event</h3><a href="#abend">Der Abend</a><a href="#ablauf">Ablauf</a><a href="#fragen">FAQ</a><a href="#bewerbung">Bewerbung</a></div>
          <div className="footer-link-column"><h3>Tinder</h3><a href="https://tinder.com/about#tinder-features" target="_blank" rel="noreferrer">Über Tinder</a><a href="https://events.tinder.com/en/events/" target="_blank" rel="noreferrer">Events entdecken</a><a href="https://www.help.tinder.com/hc/de/articles/46714669437453-Group-Hangouts" target="_blank" rel="noreferrer">Group Hangouts</a><a href="https://www.help.tinder.com/" target="_blank" rel="noreferrer">Hilfe & Sicherheit</a></div>
          <div className="footer-link-column"><h3>Social</h3><a href="https://www.instagram.com/tinder/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.tiktok.com/@tinder" target="_blank" rel="noreferrer">TikTok</a><a href="https://www.tinder.com/privacy" target="_blank" rel="noreferrer">Datenschutz</a><a href="https://www.tinder.com/terms" target="_blank" rel="noreferrer">Nutzungsbedingungen</a></div>
          <div className="footer-link-column"><h3>App herunterladen</h3><a href="https://apps.apple.com/app/tinder-dating-app-chat-date/id547702041" target="_blank" rel="noreferrer">App Store</a><a href="https://play.google.com/store/apps/details?id=com.tinder" target="_blank" rel="noreferrer">Google Play</a><a className="back-top" href="#top">Zurück nach oben ↑</a></div>
        </div>
        <a className="tinder-wordmark-bottom" href="https://tinder.com/about#tinder-features" target="_blank" rel="noreferrer" aria-label="Tinder website"><img src="/images/tinder-logo-red.png" alt="TINDER" /></a>
        <div className="footer-bottom"><span>© 2027 · EVENTDETAILS VORLÄUFIG</span><span>TINDER™ ist eine Marke von Tinder LLC.</span></div>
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
