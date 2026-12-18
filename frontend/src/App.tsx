import { useEffect, useLayoutEffect, useState } from 'react'
import { eventConfig } from './config/event'
import './App.css'

const en: Record<string, string> = {
  'EIN ABEND FÜR EURE CREW':'A NIGHT FOR YOUR CREW','Eure Crew trifft andere. Comedy bringt euch ins Gespräch.':'Your crew meets other crews. Comedy gets the conversation going.','Vorläufige Veranstaltungsdaten':'Tentative event details','bestätigt':'confirmed','geplant':'planned','Gruppen ab 3 Personen · Ab 18 · Auswahl statt Einlassgarantie':'Groups of 3 or more · 18+ · Selection required, entry not guaranteed.',
  'Grafische Vorschau, keine Eventaufnahme':'Illustrative preview, not event footage','EURE CREW':'YOUR CREW','IST DER':'IS THE','MAIN ACT':'MAIN ACT','FREUND:INNEN':'FRIENDS','GUTE STORYS':'GOOD STORIES','LAUT LACHEN. ZUSAMMEN KOMMEN.':'LAUGH LOUD. GET TOGETHER.','01 / DER ABEND':'01 / THE NIGHT','Euer Gruppenchat':'Your group chat','kommt raus.':'goes live.','Der Group Hangouts Gedanke kommt live nach Hamburg: gemeinsam mit Freund:innen losziehen, zusammen lachen und andere Gruppen treffen. Comedy ist der Icebreaker für einen Abend, der sich mehr nach Ausgehen mit der Crew als nach einem klassischen Date anfühlt.':'The Group Hangouts spirit is coming to Hamburg: go out with friends, laugh together and meet other groups. Comedy breaks the ice for a night that feels more like going out with your crew than a classic date.','Auf die Bühne? Nur wenn ihr wollt. Mitmachen ist freiwillig.':'On stage? Only if you want to. Taking part is optional.',
  '02 / IN DREI SCHRITTEN':'02 / THREE SIMPLE STEPS','So läuft’s.':'How it works.','Gruppen ab drei Personen können sich bewerben.':'Groups of three or more can apply.','Eine Person trägt eure Gruppe ein. Gruppen ab drei Personen, alle mindestens 18.':'One person submits the application for your group of three or more. Everyone must be 18 or over.','Alle bestätigen':'Everyone confirms','Alle weiteren Personen bestätigen ihre Teilnahme über den direkten Link mit ihrem Namen und ihrer Email. Das muss innerhalb von 48 Stunden passieren.':'Everyone else confirms using the direct link with their own name and email within 48 hours.',
  'Host und Veranstaltungsort':'Host and venue','HOST':'HOST','FOLGT':'COMING SOON','FOTO NACH FREIGABE':'PHOTO TO FOLLOW','03 / HOST':'03 / HOST','Wer bringt':'Who will make','euch zum Lachen?':'you laugh?','Host und Kurz Bio werden ergänzt, sobald sie bestätigt und freigegeben sind.':'The host and bio will be added once confirmed and approved.','HAMBURG':'HAMBURG','ABENDS':'AFTER DARK','LOCATION FOTO FOLGT':'VENUE PHOTO TO FOLLOW','04 / LOCATION':'04 / VENUE','Hamburg.':'Hamburg.','Details folgen.':'Details to come.','Venue und Adresse werden nach der finalen Bestätigung ergänzt.':'The venue and address will be added once confirmed.',
  'Produktansichten:':'Product screens:','05 / GROUP HANGOUTS AUF TINDER':'05 / TINDER GROUP HANGOUTS','Erst als Crew matchen.':'Match as a crew.','Dann zusammen los.':'Then head out together.','In der Tinder Funktion erstellt ihr eine Gruppe mit mindestens drei Personen, legt eine Aktivität und Zeit fest und entdeckt Gruppen in der Kartenansicht. Wenn ihr euch gegenseitig liked, startet ein gemeinsamer Gruppenchat. Für den Plan und den Schritt vom Chat ins echte Leben.':'With Tinder Group Hangouts, create a group of at least three, choose an activity and time, and discover groups on the map. If you like each other, a group chat opens so you can make a plan and take things offline.','Gruppe starten':'Start a group','Du lädst mindestens zwei Freund:innen ein.':'Invite at least two friends.','Plan festlegen':'Choose a plan','Ihr wählt eine Aktivität und einen Zeitpunkt.':'Pick an activity and a time.','Andere Gruppen entdecken':'Discover other groups','Ihr liked Gruppen, die euch interessieren.':'Like groups that interest you.','Gemeinsam matchen':'Match together','Bei gegenseitigem Like öffnet sich ein Gruppenchat.':'A mutual like opens a group chat.','Jede Person entscheidet selbst, ob sie beitritt. Die Funktion ist in ausgewählten Märkten verfügbar; die Verfügbarkeit kann je nach Region variieren. Die Bewerbung für diese Comedy Night läuft separat über diese Website.':'Everyone chooses whether to join. Group Hangouts is available in selected markets; availability varies by region. Applications for this comedy night are handled separately on this website.','Mehr zu Group Hangouts':'Learn more about Group Hangouts',
  '06 / EURE BEWERBUNG':'06 / YOUR APPLICATION','Drei Leute.':'Your group.','Eine gute Story.':'One great story.','Eine Person füllt das Formular für die Gruppe aus. Alle weiteren Personen bestätigen anschließend selbst per Email.':'One person fills in the group application. Everyone else then confirms by email.','Gruppen ab 3 Personen':'Groups of 3 or more','Alle mindestens 18':'Everyone aged 18 or over','Auswahl erforderlich':'Selection required','Diese Vorschau ist noch nicht mit dem Bewerbungsservice verbunden. Bitte keine echten persönlichen Daten eingeben.':'This preview is not connected to an application service. Please do not enter real personal information.','VORSCHAU ABGESCHLOSSEN':'PREVIEW COMPLETE','So würde es weitergehen.':'Here’s what would happen next.','Im Live System würden alle weiteren Personen jeweils eine eigene Bestätigungs Email erhalten.':'In the live system, everyone else would receive their own confirmation email.','Deine Eingaben wurden nicht gespeichert oder versendet.':'Your entries were not saved or sent.','Vorschau neu starten':'Start preview again','GRUPPENBEWERBUNG':'GROUP APPLICATION','CA. 3 MIN.':'ABOUT 3 MIN.','Eure Gruppe':'Your group','Drei Personen':'Group members','Prüfen & bestätigen':'Review & confirm','Fortschritt im Formular':'Form progress','SCHRITT':'STEP','VON':'OF','Bitte prüfe noch:':'Please check the following:','Wie heißt eure Gruppe?':'What’s your group called?','Pflichtfeld':'Required','Seid ihr auf Tinder?':'Are you on Tinder?','Ja':'Yes','Nein':'No','Habt ihr Group Hangouts schon ausprobiert?':'Have you tried Group Hangouts yet?','Eure beste Gruppenchat Story übers Daten':'Your best group chat dating story','Pflichtfeld · max. 500 Zeichen':'Required · max. 500 characters','Was muss der Host unbedingt wissen?':'What should the host know?','Wie habt ihr davon erfahren?':'How did you hear about this?','Optional':'Optional','Zum Beispiel: Tinder App':'For example: Tinder app','Trag alle drei Personen ein. Die erste Person ist die Ansprechperson und bestätigt ihre eigenen Angaben und Erklärungen im nächsten Schritt.':'Add all three people. The first person is the contact and will confirm their own details and declarations in the next step.','Ansprechperson':'Contact person','Person':'Person','Vorname':'First name','Nachname':'Last name','E Mail Adresse':'Email address','name@beispiel.de':'name@example.com','Alter':'Age','Pflichtfeld · ab 18':'Required · 18+','Instagram / TikTok':'Instagram / TikTok','Handynummer der Ansprechperson':'Contact person’s mobile number','Jede E Mail Adresse kann nur für eine Bewerbung verwendet werden. Alle weiteren Personen bestätigen später selbst.':'Each email address can only be used for one application. Everyone else will confirm themselves later.','Prüfe deine Angaben. Du bestätigst nur für dich selbst; deine Freund:innen erhalten eigene Bestätigungslinks.':'Review your details. You confirm only for yourself; your friends will receive their own confirmation links.','GRUPPE':'GROUP','Noch kein Gruppenname':'No group name yet','Bearbeiten':'Edit','PERSONEN':'PEOPLE','3 Personen':'3 people','Alle mindestens 18 · Emails werden individuell bestätigt':'Everyone 18+ · Each person confirms by email','Deine Erklärungen':'Your declarations','Diese Texte sind noch Entwürfe und müssen vor Veröffentlichung rechtlich freigegeben werden.':'These are draft texts and must receive legal approval before publication.','Entwurfswortlaut · nur für dich':'Draft wording · for you only','Im Live System zählt eure Bewerbung erst, wenn alle Personen ihre eigenen Angaben bestätigt haben.':'In the live system, your application is complete only after everyone confirms their own details.','← Zurück':'← Back','Weiter':'Continue','Vorschau abschließen':'Complete preview','VORSCHAU · KEINE ECHTE BEWERBUNG · KEINE DATENÜBERMITTLUNG':'PREVIEW · NOT A REAL APPLICATION · NO DATA TRANSMITTED',
  '07 / GUT ZU WISSEN':'07 / GOOD TO KNOW','Noch Fragen?':'Questions?','Die Antworten werden vor dem Start mit den finalen Event details ergänzt.':'Answers will be updated with final event details before launch.','Kostet die Teilnahme etwas?':'Does it cost anything to take part?','Laut aktuellem Briefing ist die Teilnahme kostenlos. Die finale Information wird vor der Veröffentlichung bestätigt.':'According to the current brief, taking part is free. This will be confirmed before publication.','Wer kann sich bewerben?':'Who can apply?','Eine Person bewirbt sich für die Gruppe. Alle weiteren Personen bestätigen separat über den direkten Link mit Name und Email innerhalb von 48 Stunden. Alle Teilnehmenden müssen mindestens 18 Jahre alt sein und am Abend einen Ausweis mitbringen.':'One person applies for the group. Everyone else confirms through the direct link with their name and email within 48 hours. Everyone must be at least 18 and bring ID on the night.','Bekommen wir sicher einen Platz?':'Are we guaranteed a place?','Nein. Die Bewerbung garantiert keinen Einlass. Die Gruppen werden nach Bewerbungsschluss ausgewählt.':'No. Applying does not guarantee entry. Groups will be selected after applications close.','Müssen wir auf die Bühne?':'Do we have to go on stage?','Nein. Mitmachen auf der Bühne ist freiwillig.':'No. Going on stage is optional.','Wird an dem Abend gefilmt?':'Will there be filming?','Das ist geplant. Die finalen Hinweise zu Aufnahmen und Bildrechten werden vor der Veröffentlichung ergänzt.':'Filming is planned. Final information about footage and image rights will be added before publication.','Wo findet das Event statt und gibt es Getränke?':'Where is the event and will drinks be available?','Venue, Adresse, Anreise und Getränkeangebot sind noch nicht final bestätigt.':'The venue, address, travel details and drinks are not yet confirmed.','Was passiert mit unseren Daten?':'What happens to our data?','Die Datenschutzhinweise und Aufbewahrungsfristen müssen noch rechtlich freigegeben werden. Diese Vorschau übermittelt keine Daten.':'The privacy notice and retention periods still need legal approval. This preview does not transmit data.','Zurück nach oben ↑':'Back to top ↑','© 2027 · EVENTDETAILS VORLÄUFIG':'© 2027 · TENTATIVE EVENT DETAILS','Impressum · folgt':'Imprint · coming soon','Datenschutz · folgt':'Privacy · coming soon','Teilnahmebedingungen · folgen':'Terms · coming soon',
  'Bitte gib eurer Gruppe einen Namen.':'Please enter a name for your group.','Bitte wähle aus, ob ihr Tinder nutzt.':'Please say whether you use Tinder.','Bitte wähle aus, ob ihr Group Hangouts schon ausprobiert habt.':'Please say whether you have tried Group Hangouts.','Bitte erzähl eure Gruppenchat Story.':'Please tell us your group chat story.','Eure Story darf höchstens 500 Zeichen lang sein.':'Your story can be up to 500 characters.','Vorname fehlt.':'First name is missing.','Nachname fehlt.':'Last name is missing.','Bitte prüfe die E Mail Adresse.':'Please check the email address.','Alle Teilnehmenden müssen mindestens 18 sein.':'Everyone taking part must be at least 18.','Bitte gib eine Handynummer für die Ansprechperson an.':'Please enter a mobile number for the contact person.','Alle drei E Mail Adressen müssen unterschiedlich sein.':'All three email addresses must be different.','Bitte bestätige jede für dich vorgesehene Erklärung.':'Please confirm each declaration that applies to you.',
  'Ich bin mindestens 18 und bringe am Abend einen Ausweis mit.':'I am at least 18 and will bring ID on the night.','Ich akzeptiere die Teilnahmebedingungen und weiß, dass die Bewerbung keinen Einlass garantiert.':'I accept the terms and understand that applying does not guarantee entry.','Ich habe die Datenschutzhinweise gelesen.':'I have read the privacy notice.','Ich bin einverstanden, dass am Abend gefilmt wird und Tinder die Aufnahmen auf seinen Kanälen nutzt.':'I agree to filming at the event and to Tinder using the footage on its channels.','Der Host darf unsere Story auf der Bühne vorlesen, auf Wunsch ohne Namen.':'The host may read our story on stage, without names if we prefer.','Group Hangouts Comedy Night Startseite':'Group Hangouts Comedy Night Home','Vier Tinder Group Hangouts App Ansichten: Freund:innen einladen, eine Aktivität planen, andere Gruppen entdecken und gemeinsam matchen.':'Four Tinder Group Hangouts app screens: invite friends, plan an activity, discover other groups and match together.','Vorschau':'Preview',
  'Trag deine Kontaktdaten und die Informationen zu eurem Team ein. Alle weiteren Personen bestätigen ihre Teilnahme anschließend über einen separaten Link.':'Enter your contact details and information about your team. Everyone else confirms their participation through a separate link.','Das Bestätigungsformular ist eine separate, nicht auf der Eventseite verlinkte Seite. Du teilst den direkten Link mit allen weiteren Personen deiner Gruppe.':'The confirmation form is a separate page that is not linked from the event website. Share its direct link with everyone else in your group.',
  'Name':'Name','Teamname':'Team name','Email':'Email','Telefon':'Phone','Name auf Tinder':'Name on Tinder','Geburtsjahr':'Year of birth','Social Media':'Social media','Bewerbungsformular · Link folgt':'Application form · link to be added','Name der organisierenden Person':'Name of organiser','Deine Teilnahme bestätigen':'Confirm your participation','Ich bestätige, dass ich bereit bin, an':'I confirm that I am willing to participate in','teilzunehmen, organisiert von':'organised by','Deine Bestätigung':'Your confirmation','Das Formular ist nur über den direkten Link erreichbar und wird nicht auf der Eventseite angezeigt.':'This form is available only through its direct link and is not shown on the event website.','Diese Vorschau sendet oder speichert keine Daten. Der Jotform Link wird später ergänzt.':'This preview does not send or store data. The Jotform link will be added later.','Bestätigung absenden · Link folgt':'Submit confirmation · link to be added','Ich habe uns für die Group Hangouts Comedy Night beworben. Bestätige deine Teilnahme hier: [Bestätigungslink]. Bitte innerhalb von 48 Stunden. Du bekommst eine eigene Eingangsbestätigung.':'I applied for us to attend the Group Hangouts Comedy Night. Confirm your participation here: [confirmation link]. Please do so within 48 hours. You’ll receive your own application receipt.',
  'Ich habe uns für die Group Hangouts Comedy Night beworben. Bestätige hier: [Bestätigungslink] und gib unseren Gruppencode [GRUPPENCODE] ein. Bitte innerhalb von 48 Stunden. Du bekommst eine eigene Eingangsbestätigung.':'I applied for us to attend the Group Hangouts Comedy Night. Confirm here: [confirmation link] and enter our group code [GROUP CODE]. Please do this within 48 hours. You’ll receive your own application receipt.',
  'DEINE BEWERBUNG':'YOUR APPLICATION','Du bewirbst deine Gruppe':'You’re applying for your group','Trag die Gruppeninfos, deine eigenen Kontaktdaten und eure Gruppenchat Story ein. Deine Freund:innen geben ihren Namen und ihre Email selbst im Bestätigungsformular an.':'Enter the group details, your own contact information and your group chat story. Your friends enter their own names and email addresses in the confirmation form.','JOTFORM LINK FOLGT':'JOTFORM LINK TO BE ADDED','Bewerbungsformular':'Application form','Nach dem Absenden erhältst du deinen Gruppencode, eine Eingangsbestätigung und den Link zum Weiterleiten.':'After submitting, you’ll receive your group code, an application receipt and the link to share.','Nach dem Absenden erhältst du den direkten Bestätigungslink für deine Freund:innen. Bitte leite ihn sofort weiter. Alle müssen innerhalb von 48 Stunden bestätigen.':'After submitting, you’ll receive the direct confirmation link for your friends. Forward it right away. Everyone must confirm within 48 hours.','JETZT MIT DEINER CREW TEILEN':'SHARE WITH YOUR CREW NOW','Bitte innerhalb von 48 Stunden du bekommst eine eigene Eingangsbestätigung.':'Please do this within 48 hours. You’ll receive your own application receipt.','Bestätigungsformular für Freund:innen':'Friend confirmation form','Alle weiteren Personen müssen innerhalb von 48 Stunden bestätigen. Sonst wird eure Gruppenbewerbung nicht vollständig.':'Everyone else must confirm within 48 hours or your group application will not be complete.','Sobald eure Gruppe vollständig ist, erhalten alle Teilnehmenden eine Eingangsbestätigung. Eine Bewerbung ist noch keine Zusage.':'Once your group is complete, everyone will receive an application receipt. Applying does not guarantee a place.','Wie geht es danach weiter?':'What happens next?','Die Auswahl erfolgt nach Bewerbungsschluss am 17. Januar. Alle Teilnehmenden erhalten am 22. Januar eine Zu oder Absage. Ein persönliches Ticket mit QRCode gibt es mit einer Zusage.':'Groups are selected after applications close on January 17. Everyone will receive an acceptance or decline on January 22. If accepted, each person gets an individual ticket with a QR code.','Wichtig: Schick den Bestätigungslink sofort weiter. Alle weiteren Personen müssen innerhalb von 48 Stunden bestätigen, damit eure Bewerbung vollständig ist.':'Important: Send the confirmation link right away. Everyone else must confirm within 48 hours for your application to be complete.','Eine Person bewirbt sich für die ganze Gruppe. Danach bestätigen alle weiteren Personen ihre Teilnahme separat über einen direkten Link.':'One person applies for the whole group. Then everyone else confirms separately through a direct link.','Eine Person bewirbt die Gruppe. Alle weiteren Personen bestätigen über einen direkten Link innerhalb von 48 Stunden.':'One person applies. Everyone else confirms through a direct link within 48 hours.',
  'languagelabel':'Choose language',
  '29. Januar 2027':'January 29, 2027','20:00 Uhr':'8:00 PM','Location folgt':'Venue to be announced','HAMBURG · JANUAR 2027':'HAMBURG · JANUARY 2027',
  'HAMBURG · COMEDY · GOOD COMPANY':'HAMBURG · COMEDY · GOOD COMPANY','ZUSAMMEN RAUS.':'OUT TOGETHER.','Ein Abend, der sich leicht anfühlt.':'A night that feels easy.','Gute Leute, gute Geschichten und ein Anlass, endlich gemeinsam auszugehen.':'Good people, great stories and a reason to finally go out together.','COMEDY NIGHT · HAMBURG':'COMEDY NIGHT · HAMBURG','Foto Inspiration von ColdApproach: ein möglicher Look für einen Abend in der Stadt.':'Photo inspiration by ColdApproach: one way a night out in the city might look.','Foto: ColdApproach':'Photo: ColdApproach','Group Hangouts öffnen':'Explore Group Hangouts','EURE CREW, EUER ABEND':'YOUR CREW, YOUR NIGHT','Drei Freund:innen. Ein gemeinsamer Abend.':'Three friends. One night out.','Tinder Group Hangouts':'Tinder Group Hangouts','Events entdecken':'Discover events','Über Tinder':'About Tinder','Hilfe & Sicherheit':'Help & safety','Instagram':'Instagram','TikTok':'TikTok','Datenschutz':'Privacy','Nutzungsbedingungen':'Terms of service','App herunterladen':'Get the app','Ein Konzept für die Group Hangouts Comedy Night in Hamburg.':'A concept page for the Group Hangouts Comedy Night in Hamburg.','TINDER ist eine Marke von Tinder LLC.':'TINDER is a trademark of Tinder LLC.','Symbolik für Comedy, Freund:innen und echtes Zusammenkommen.':'A little icon language for comedy, friends and getting together in real life.',
  'ZUSAMMEN':'TOGETHER','RAUS.':'OUT.','Ein Abend für Freund:innen, Comedy und echte Begegnungen in Hamburg.':'A night for friends, comedy and real life connections in Hamburg.','Ein unabhängiges Eventkonzept · Markenfreigabe ausstehend.':'Independent event concept · brand approval pending.','EVENT':'EVENT','TINDER':'TINDER','SOCIAL':'SOCIAL','GET THE APP':'GET THE APP','TINDER™ ist eine Marke von Tinder LLC.':'TINDER™ is a trademark of Tinder LLC.','Eventkonzept · nicht von Tinder LLC betrieben.':'Event concept · not operated by Tinder LLC.',
  'Foto Inspiration von':'Photo inspiration by','Eine Besucherin genießt einen Abend in einem warm beleuchteten Restaurant.':'A guest enjoying an evening out in a warmly lit restaurant.',
  'Erstellt eine Gruppe mit mindestens drei Personen, wählt Aktivität und Zeit und entdeckt andere Gruppen. Bei gegenseitigem Like startet euer Gruppenchat.':'Create a group of at least three, choose an activity and time, and discover other groups. A mutual like starts your group chat.',
  'Drei Freund:innen, eine Comedy Night.':'Three friends, one comedy night.','Das Tinder Group Hangouts App Erlebnis.':'The Tinder Group Hangouts app experience.','Foto von drei Freund:innen':'Photo of three friends','Profilbild':'Profile photo',
}
Object.assign(en, {
  'Hauptnavigation':'Main navigation','Der Abend':'The night','Ablauf':'How it works','Gruppe bewerben':'Apply your group',
  'LIVE SPEED DATING COMEDY SHOW':'LIVE SPEED DATING COMEDY SHOW','Laugh. Meet.':'Laugh. Meet.','Go live.':'Go live.',
  'Live Speed Dating Comedy mit Lead Comedian ':'Live speed dating comedy with lead comedian ',
  ', bring deine Gruppe mit und lerne neue Leute kennen.':', bring your group and meet someone new.',
  'Temporary header photo · ':'Temporary header photo · ',
  'Eine Person bewirbt die Gruppe. Alle weiteren Personen bestätigen über einen direkten Link innerhalb von 48 Stunden.':'One person applies for the group. Everyone else confirms through a direct link within 48 hours.',
  'Eine Person trägt eure Gruppe ein. Gruppen ab drei Personen, alle mindestens 18.':'One person submits the application for your group of three or more. Everyone must be 18 or over.',
  'Alle weiteren Personen bestätigen ihre Teilnahme über den direkten Link mit ihrem Namen und ihrer Email. Das muss innerhalb von 48 Stunden passieren.':'Everyone else confirms using the direct link with their own name and email within 48 hours.',
  'Eine Person bewirbt sich für die ganze Gruppe. Danach bestätigen alle weiteren Personen ihre Teilnahme separat über einen direkten Link.':'One person applies for the whole group. Then everyone else confirms separately through a direct link.',
  'Gruppen ab 3 Personen':'Groups of 3 or more','Drei Leute.':'Your group.',
  'Du bewirbst deine Gruppe':'You’re applying for your group',
  'Trag deine Kontaktdaten und die Informationen zu eurem Team ein. Alle weiteren Personen bestätigen ihre Teilnahme anschließend über einen separaten Link.':'Enter your contact details and information about your team. Everyone else confirms their participation through a separate link.',
  'Nach dem Absenden erhältst du den direkten Bestätigungslink für deine Freund:innen. Bitte leite ihn sofort weiter. Alle müssen innerhalb von 48 Stunden bestätigen.':'After submitting, you’ll receive the direct confirmation link for your friends. Forward it right away. Everyone must confirm within 48 hours.',
  'Alle weiteren Personen müssen innerhalb von 48 Stunden bestätigen. Sonst wird eure Gruppenbewerbung nicht vollständig.':'Everyone else must confirm within 48 hours or your group application will not be complete.',
  'Das Bestätigungsformular ist eine separate, nicht auf der Eventseite verlinkte Seite. Du teilst den direkten Link mit allen weiteren Personen deiner Gruppe.':'The confirmation form is a separate page that is not linked from the event website. Share its direct link with everyone else in your group.',
  'Eine Person bewirbt sich für die Gruppe. Alle weiteren Personen bestätigen separat über den direkten Link mit Name und Email innerhalb von 48 Stunden. Alle Teilnehmenden müssen mindestens 18 Jahre alt sein und am Abend einen Ausweis mitbringen.':'One person applies for the group. Everyone else confirms through the direct link with their name and email within 48 hours. Everyone must be at least 18 and bring ID on the night.',
  'Maria Ziffy, Comedian der Live-Speed-Dating-Show':'Maria Ziffy, comedian for the live speed dating show','Foto: Maria Ziffy · ':'Photo: Maria Ziffy · ',
  'Group Hangouts Comedy Night Startseite':'Group Hangouts Comedy Night Home','Die Sprache wählen':'Choose language',
  'Gemeinsam losziehen, zusammen lachen und andere Gruppen treffen. Comedy ist der Icebreaker für einen Abend mit eurer Crew.':'Go out together, laugh together and meet other groups. Comedy breaks the ice for a night out with your crew.',
  'Hamburg · Comedy · Freund:innen und echtes Zusammenkommen.':'Hamburg · comedy · friends and getting together in real life.',
  'Eine gute Story.':'One great story.','Wichtig: Schick den Bestätigungslink sofort weiter. Alle weiteren Personen müssen innerhalb von 48 Stunden bestätigen, damit eure Bewerbung vollständig ist.':'Important: Send the confirmation link right away. Everyone else must confirm within 48 hours for your application to be complete.',
  'Ich habe uns für die Group Hangouts Comedy Night beworben. Bestätige deine Teilnahme hier: [Bestätigungslink]. Bitte innerhalb von 48 Stunden. Du bekommst eine eigene Eingangsbestätigung.':'I applied for us to attend the Group Hangouts Comedy Night. Confirm your participation here: [confirmation link]. Please do so within 48 hours. You’ll receive your own confirmation.',
  'Alle drei müssen mindestens 18 Jahre alt sein und am Abend einen Ausweis mitbringen.':'Everyone must be at least 18 and bring ID on the night.',
  'Symbolik für Comedy, Freund:innen und echtes Zusammenkommen.':'Icons representing comedy, friends and getting together in real life.',
})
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

const routeBase = import.meta.env.BASE_URL
const routePath = window.location.pathname.startsWith(routeBase)
  ? `/${window.location.pathname.slice(routeBase.length)}`
  : window.location.pathname
const normalizedRoutePath = routePath.replace(/\/$/, '')
const isConfirmPage = normalizedRoutePath === '/confirm'
const isApplicationPage = normalizedRoutePath === '/application-form'
const isPrivacyPage = normalizedRoutePath === '/datenschutzhinweise'
const isImprintPage = normalizedRoutePath === '/impressum'
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

function applicationFormHref() {
  const query = typeof window === 'undefined' ? '' : window.location.search
  return `${import.meta.env.BASE_URL}application-form/${query}`
}

type CtaLocation = 'header' | 'hero' | 'group-hangouts' | 'bottom-band' | 'floating'

function CtaButton({ location, className = '' }: { location: CtaLocation; className?: string }) {
  const label = location === 'header' || location === 'hero' || location === 'floating' ? 'Crew anmelden' : 'Bewirbt euch hier'

  return (
    <a
      className={`button cta-button cta-button--${location} ${className}`.trim()}
      href={applicationFormHref()}
      data-cta={location}
      aria-label={location === 'floating' ? 'Crew anmelden' : undefined}
    >
      <span className="cta-button-label cta-button-label--desktop">{label}</span>
      {location === 'floating' && <span className="cta-button-label cta-button-label--mobile">Bewerbung</span>}
      <span className="cta-button-arrow" aria-hidden="true">→</span>
    </a>
  )
}

function App() {
  const language = 'de' as const

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.title = isApplicationPage ? 'Crew anmelden · Tinder Group Hangouts'
      : isConfirmPage ? 'Bestätigung · Tinder Group Hangouts'
      : isPrivacyPage ? 'Datenschutzhinweise · Tinder Group Hangouts'
      : isImprintPage ? 'Impressum · Tinder Group Hangouts'
      : 'Endlich wieder LOL in IRL statt im Group-Chat. · Tinder Group Hangouts'
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (isConfirmPage || isApplicationPage) {
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots) }
      robots.content = 'noindex, nofollow'
    }
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', isConfirmPage
      ? 'Bestätige deine Teilnahme an der Group Hangouts Comedy Night.'
      : isApplicationPage ? 'Meldet euer Team für die Group Hangouts Comedy Night in Hamburg an.'
      : isPrivacyPage ? 'Datenschutzhinweise zur Anmeldung und Teilnahme an der Group Hangouts Comedy Night in Hamburg.'
      : isImprintPage ? 'Impressumsangaben zur Ticketing-Website von Instant Waves Media GmbH.'
      : 'Das Tinder Group Hangouts Event mit Maria Ziffy: Stand-up-Comedy in Hamburg am 31. Januar 2027. Bewirb dich jetzt mit deiner Gruppe.')
    try { window.localStorage.setItem('grouphangoutslanguage', language) } catch { /* storage can be disabled */ }
    localizePage(language)
  }, [language, isConfirmPage])

  if (isConfirmPage) return <ConfirmationPage />
  if (isApplicationPage) return <ApplicationFormPage />
  if (isPrivacyPage) return <PrivacyPage />
  if (isImprintPage) return <ImpressumPage />

  return <LandingPage />
}

function LandingPage({ confirmationMode = false }: { confirmationMode?: boolean }) {
  const [heroCtaFloating, setHeroCtaFloating] = useState(false)

  useEffect(() => {
    if (confirmationMode) return
    let heroCtaDocumentTop: number | undefined
    const floatTriggerTop = 110
    const updateFloatingState = () => {
      const heroCta = document.querySelector<HTMLElement>('[data-cta="hero"]')
      if (!heroCta) return
      heroCtaDocumentTop ??= heroCta.getBoundingClientRect().top + window.scrollY
      const shouldFloat = window.innerWidth > 800 && window.scrollY >= heroCtaDocumentTop - floatTriggerTop
      setHeroCtaFloating(current => current === shouldFloat ? current : shouldFloat)
    }
    window.addEventListener('scroll', updateFloatingState, { passive: true })
    window.addEventListener('resize', updateFloatingState)
    updateFloatingState()
    return () => {
      window.removeEventListener('scroll', updateFloatingState)
      window.removeEventListener('resize', updateFloatingState)
    }
  }, [confirmationMode])

  return (
    <>
      {!confirmationMode && <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Group Hangouts Comedy Night Startseite">
          <span>GROUP HANGOUTS<span className="wordmark-sub">COMEDY NIGHT · HAMBURG</span></span>
        </a>
        <a className="tinder-header-logo" href="#top" aria-label="Zur Startseite"><img src={publicAsset('images/tinder-logo-brand.png')} alt="TINDER" /></a>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          <a href="#top">Die Show</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#fragen">FAQ</a>
        </nav>
        <nav className="mobile-nav" aria-label="Hauptnavigation">
          <a href="#top">Die Show</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#fragen">FAQ</a>
        </nav>
        <CtaButton location="header" className="button-small header-cta" />
      </header>}

      <main id="top">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Stand-Up Comedy Show mit Maria Ziffy</p>
            <h1 id="hero-title">Live Laugh Love<br />mit deiner Crew</h1>
            <p className="hero-claim">Das Tinder Group Hangouts Event mit <a href="https://www.mariaziffy.de/" target="_blank" rel="noreferrer">Maria Ziffy<span className="sr-only"> (öffnet in neuem Tab)</span></a>. Bewirb dich jetzt mit deiner Gruppe für einen Stand-up-Comedy-Abend. Kommt zu dritt und geht zu sechst.</p>
            <div className="event-meta" aria-label="Veranstaltungsdaten">
              <span><strong>{eventConfig.date}</strong><small>{eventConfig.weekday}</small></span>
              <i aria-hidden="true" />
              <span><strong>{eventConfig.time}</strong><small>Beginn</small></span>
              <i aria-hidden="true" />
              <span><strong>{eventConfig.city}</strong><small><a className="event-venue-link" href={eventConfig.venueUrl} target="_blank" rel="noreferrer">{eventConfig.venueLabel}<span className="sr-only"> (öffnet in neuem Tab)</span></a></small></span>
            </div>
            {!confirmationMode && <div className={`hero-cta-slot${heroCtaFloating ? ' is-floating' : ''}`}><CtaButton location="hero" className={heroCtaFloating ? 'is-floating' : ''} /></div>}
            <p className="hero-note">Dreier-Gruppen · Ab 18 · Nur mit Bewerbung</p>
          </div>
          <figure className="hero-comedian-photo">
            <img
              src={publicAsset('images/maria-1000.webp')}
              srcSet={`${publicAsset('images/maria-640.webp')} 640w, ${publicAsset('images/maria-1000.webp')} 1000w, ${publicAsset('images/maria-1400.webp')} 1400w`}
              sizes="(max-width: 800px) 100vw, 50vw"
              width="1400"
              height="2100"
              alt="Maria Ziffy, Comedian des Tinder Group Hangouts Events"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>Foto: <a href="https://www.mariaziffy.de/" target="_blank" rel="noreferrer">Maria Ziffy<span className="sr-only"> (öffnet in neuem Tab)</span></a></figcaption>
          </figure>
          <div className="hero-bottomline"><span>HAMBURG · JANUAR 2027</span><span>LAUT LACHEN. ZUSAMMEN KOMMEN.</span></div>
        </section>


        <section className="steps-section section-wrap" id="ablauf" aria-labelledby="steps-title">
          <div className="section-heading">
            <div><h2 id="steps-title">So kommt ihr zum Event</h2></div>
          </div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><div className="step-graphic graphic-people" aria-hidden="true"><b>●</b><b>●</b><b>●</b></div><h3>Bewerbt eure Gruppe</h3><p>Ihr müsst zu dritt und über 18 Jahre alt sein. <a className="step-apply-link" href={applicationFormHref()}>Bewerbt euch hier →</a></p></article>
            <article className="step-card"><span className="step-number">02</span><div className="step-graphic graphic-check" aria-hidden="true"><span>✓</span><span>✓</span><span>✓</span></div><h3>Bestätigungsmail</h3><p>Ihr habt 48 Stunden, um eure Teilnahme zu bestätigen.</p></article>
            <article className="step-card"><span className="step-number">03</span><div className="step-graphic graphic-date" aria-hidden="true"><span>22</span><small>JAN</small></div><h3>Tickets</h3><p>Am {eventConfig.selectionDate} bekommen ausgewählte Gruppen eine Bestätigung für die Gästeliste.</p></article>
          </div>
        </section>

        <section className="group-hangouts-feature" id="group-hangouts" aria-labelledby="group-hangouts-title">
          <div className="group-hangouts-inner">
            <header className="group-hangouts-heading">
              <div><p className="eyebrow">TINDER GROUP HANGOUTS</p><h2 id="group-hangouts-title">Erst als Gruppe matchen.<br /><em>Dann zusammen los.</em></h2></div>
              <div className="group-hangouts-copy">
                <p>Mit Tinder Group Hangouts erstellt ihr eine Gruppe mit Freund:innen, plant eine Aktivität und entdeckt andere Gruppen. Wenn ihr euch gegenseitig liked, startet ein gemeinsamer Gruppenchat. So könnt ihr euren Hangout direkt zusammen planen. Die Funktion ist in ausgewählten Märkten verfügbar; die Bewerbung für dieses Event läuft separat über diese Website.</p>
              </div>
            </header>
            <div className="group-hangouts-gallery" aria-label="Tinder Group Hangouts Screenshots">
              <figure><img src={publicAsset('images/group-hangouts/01-match-confirmed-900.webp')} srcSet={`${publicAsset('images/group-hangouts/01-match-confirmed-600.webp')} 600w, ${publicAsset('images/group-hangouts/01-match-confirmed-900.webp')} 900w`} sizes="(max-width: 800px) 68vw, 22vw" width="900" height="1950" alt="Tinder-Bildschirm mit der Meldung Du bist dabei und einer gemeinsamen Gruppenaktivität" loading="lazy" decoding="async" /><figcaption>Ihr seid dabei</figcaption></figure>
              <figure><img src={publicAsset('images/group-hangouts/02-group-match-900.webp')} srcSet={`${publicAsset('images/group-hangouts/02-group-match-600.webp')} 600w, ${publicAsset('images/group-hangouts/02-group-match-900.webp')} 900w`} sizes="(max-width: 800px) 68vw, 22vw" width="900" height="1950" alt="Tinder Group Hangouts zeigt ein Match zwischen zwei Freundesgruppen" loading="lazy" decoding="async" /><figcaption>Gruppen matchen</figcaption></figure>
              <figure><img src={publicAsset('images/group-hangouts/03-discover-group-hangouts-900.webp')} srcSet={`${publicAsset('images/group-hangouts/03-discover-group-hangouts-600.webp')} 600w, ${publicAsset('images/group-hangouts/03-discover-group-hangouts-900.webp')} 900w`} sizes="(max-width: 800px) 68vw, 22vw" width="900" height="1950" alt="Tinder Group Hangouts stellt Gruppenprofile und die Gruppenfunktion vor" loading="lazy" decoding="async" /><figcaption>Andere Gruppen entdecken</figcaption></figure>
              <figure><img src={publicAsset('images/group-hangouts/04-plan-hangout-900.webp')} srcSet={`${publicAsset('images/group-hangouts/04-plan-hangout-600.webp')} 600w, ${publicAsset('images/group-hangouts/04-plan-hangout-900.webp')} 900w`} sizes="(max-width: 800px) 68vw, 22vw" width="900" height="1950" alt="Tinder-Bildschirm zum Planen eines Hangouts mit Aktivität und Zeitpunkt" loading="lazy" decoding="async" /><figcaption>Hangout planen</figcaption></figure>
            </div>
          </div>
        </section>

        <section className="faq-section section-wrap" id="fragen" aria-labelledby="faq-title">
          <div className="faq-heading"><p className="eyebrow">GUT ZU WISSEN</p><h2 id="faq-title">Noch Fragen?</h2><p>Die Antworten werden vor dem Start mit den finalen Veranstaltungsdetails ergänzt.</p></div>
          <div className="faq-list">
            <details><summary>Kostet die Teilnahme etwas?<span aria-hidden="true">+</span></summary><p>Laut aktuellem Briefing ist die Teilnahme kostenlos. Die finale Information wird vor der Veröffentlichung bestätigt.</p></details>
            <details><summary>Wer kann sich bewerben?<span aria-hidden="true">+</span></summary><p>Eine Person bewirbt sich für eine Gruppe mit mindestens drei Personen. Alle müssen mindestens 18 Jahre alt sein und ein Tinder-Profil haben. Alle weiteren Gruppenmitglieder bestätigen ihre Teilnahme innerhalb von 48 Stunden, spätestens bis zum 19. Januar 2027, 23:59 Uhr.</p></details>
            <details><summary>Wann erfahren wir, ob wir ausgewählt wurden?<span aria-hidden="true">+</span></summary><p>Die Bewerbung ist bis zum {eventConfig.applicationDeadline} möglich. Die letzte Frist für Freund:innen-Bestätigungen ist der {eventConfig.friendConfirmationDeadline}. Am {eventConfig.selectionDate} erhalten alle Gruppen eine Zu- oder Absage; nicht ausgewählte Gruppen kommen auf die Warteliste. Die Gruppenleitung muss einen zugesagten Platz bis zum {eventConfig.groupConfirmationDeadline} bestätigen. Wartelistengruppen werden am {eventConfig.waitlistContactDate} kontaktiert und müssen bis zum {eventConfig.waitlistConfirmationDeadline} bestätigen. Am {eventConfig.finalInformationDate} senden wir die letzten Veranstaltungsinformationen.</p></details>
            <details><summary>Wie kommen wir zur Veranstaltung?<span aria-hidden="true">+</span></summary><p>Wenn ihr ausgewählt werdet und euren Platz bestätigt, stehen eure vollständigen Namen auf der Gästeliste. Ein QR-Code oder Ticket ist nicht nötig. Bringt bitte euren Ausweis mit; die Namen auf der Gästeliste müssen mit dem Ausweis übereinstimmen.</p></details>
            <details><summary>Was tun, wenn wir doch nicht kommen können?<span aria-hidden="true">+</span></summary><p>Bitte sagt über den Absagelink in eurer E-Mail ab, damit eine Gruppe von der Warteliste euren Platz übernehmen kann.</p></details>
            <details><summary>Bekommen wir sicher einen Platz?<span aria-hidden="true">+</span></summary><p>Nein. Die Bewerbung garantiert keinen Einlass. Die Gruppen werden nach Bewerbungsschluss ausgewählt.</p></details>
            <details><summary>Müssen wir auf die Bühne?<span aria-hidden="true">+</span></summary><p>Nein. Mitmachen auf der Bühne ist freiwillig.</p></details>
            <details><summary>Wird an dem Abend gefilmt?<span aria-hidden="true">+</span></summary><p>Das ist geplant. Die finalen Hinweise zu Aufnahmen und Bildrechten werden vor der Veröffentlichung ergänzt.</p></details>
            <details><summary>Wo findet die Veranstaltung statt und gibt es Getränke?<span aria-hidden="true">+</span></summary><p>Veranstaltungsort, Adresse, Anreise und Getränkeangebot sind noch nicht endgültig bestätigt.</p></details>
            <details><summary>Was passiert mit unseren Daten?<span aria-hidden="true">+</span></summary><p>Die Datenschutzhinweise und Aufbewahrungsfristen müssen noch rechtlich freigegeben werden. Diese Vorschau übermittelt keine Daten.</p></details>
          </div>
        </section>
        {!confirmationMode && <section className="bottom-register-section" aria-label="Team-Anmeldung">
          <CtaButton location="bottom-band" className="bottom-register-button" />
        </section>}
      </main>
      <footer className="site-footer">
        <a className="tinder-wordmark-bottom" href="https://tinder.com/" target="_blank" rel="noreferrer" aria-label="Tinder Website öffnen">
          <img src={publicAsset('images/tinder-logo-inverse.png')} alt="Tinder" />
          <span className="sr-only"> (öffnet in neuem Tab)</span>
        </a>
        <div className="footer-bottom">
          <span>© 2027 · EVENTKONZEPT · HAMBURG</span>
          <div>
            <a href="https://www.mariaziffy.de/" target="_blank" rel="noreferrer">Maria Ziffy<span className="sr-only"> (öffnet in neuem Tab)</span></a>
            <a href="https://www.birdlandhamburg.de/location/" target="_blank" rel="noreferrer">Birdland Hamburg<span className="sr-only"> (öffnet in neuem Tab)</span></a>
            <a href={`${import.meta.env.BASE_URL}impressum/`}>Impressum</a>
          </div>
        </div>
        <p className="producer-disclaimer">Diese Ticketing-Website wird von Instant Waves Media GmbH betrieben. Mit dem Aufruf dieser Website erklärst du dich mit den Nutzungsbedingungen von Instant Waves Media GmbH einverstanden. Informationen zum Datenschutz findest du in den Datenschutzerklärungen von <a href="https://instantwaves.de/privacy-policy/" target="_blank" rel="noreferrer">Instant Waves Media GmbH<span className="sr-only"> (öffnet in neuem Tab)</span></a> und <a href="https://policies.tinder.com/privacy/intl/en/" target="_blank" rel="noreferrer">Tinder<span className="sr-only"> (öffnet in neuem Tab)</span></a>.</p>
      </footer>
      {!confirmationMode && <CtaButton location="floating" />}
    </>
  )
}

function ApplicationFormPage() {
  useEffect(() => {
    const mount = document.getElementById('jotform-mount')
    if (!mount) return
    const script = document.createElement('script')
    script.src = 'https://form.jotform.com/jsform/263473927897074?language=de'
    script.type = 'text/javascript'
    mount.appendChild(script)
    return () => { mount.replaceChildren() }
  }, [])

  return <main className="application-page">
    <header className="application-page-header">
      <a className="application-header-back" href={import.meta.env.BASE_URL}><span>DATING IST EIN JOKE</span><small>← ZURÜCK ZUM EVENT</small></a>
      <a className="application-header-logo" href={import.meta.env.BASE_URL} aria-label="Tinder – zurück zur Startseite"><img src={publicAsset('images/tinder-logo-inverse.png')} alt="Tinder" /></a>
      <span className="application-header-step" aria-label="Schritt 1">1</span>
    </header>
    <div className="application-page-content">
      <section className="application-form-heading"><p className="eyebrow">TINDER GROUP HANGOUTS · COMEDY NIGHT</p><h1>Bewirb deine Crew</h1></section>
      <section className="jotform-panel" aria-label="Anmeldeformular für Teams">
        <div id="jotform-mount"><noscript><a href="https://form.jotform.com/263473927897074">Anmeldeformular öffnen</a></noscript></div>
      </section><p className="application-page-footnote">Leitet den Bestätigungslink sofort an eure Freund:innen weiter. Alle müssen innerhalb von 48 Stunden bestätigen. Wenn ihr nicht kommen könnt, nutzt bitte den Absagelink in eurer Zusage-E-Mail.</p><ContactNote /></div>
    <p className="producer-disclaimer application-disclaimer">Diese Ticketing-Website wird von Instant Waves Media GmbH betrieben. Mit dem Aufruf dieser Website erklärst du dich mit den Nutzungsbedingungen von Instant Waves Media GmbH einverstanden. Informationen zum Datenschutz findest du in den Datenschutzerklärungen von <a href="https://instantwaves.de/privacy-policy/" target="_blank" rel="noreferrer">Instant Waves Media GmbH</a> und <a href="https://policies.tinder.com/privacy/intl/en/" target="_blank" rel="noreferrer">Tinder</a>.</p>
  </main>
}

function PrivacyPage() {
  return <main className="application-page privacy-page">
    <header className="application-page-header"><a className="wordmark" href={import.meta.env.BASE_URL} aria-label="Tinder - Dating is a joke"><span>TINDER<span className="wordmark-sub">DATING IS A JOKE</span></span></a></header>
    <article className="application-page-content privacy-content">
      <a className="application-back-link" href={`${import.meta.env.BASE_URL}application-form/`}>← Zurück zur Anmeldung</a>
      <p className="eyebrow">GROUP HANGOUTS COMEDY NIGHT · HAMBURG</p>
      <h1>Datenschutz<span>hinweise.</span></h1>
      <p className="privacy-intro">Diese Hinweise betreffen die Eventseite, die Anmeldung, die Teilnahme und die Produktionsaufnahmen. Weitere Informationen zur Datenverarbeitung durch Tinder findest du in der <a href="https://tinder.com/privacy/intl/de/?lang=de" target="_blank" rel="noreferrer">Datenschutzrichtlinie von Tinder</a>.</p>
      <aside className="privacy-draft-note"><strong>Hinweis zum Stand dieser Informationen</strong><p>Die vorliegenden Datenschutzhinweise enthalten noch offene Angaben und müssen vor Veröffentlichung vervollständigt und freigegeben werden. Die markierten Punkte sind noch nicht bestätigt.</p></aside>
      <section><h2>Wer ist für deine Daten verantwortlich?</h2><p><strong>Angaben noch zu bestätigen:</strong> Verantwortlichen Veranstalter und Datenschutzrolle von Tinder / Instant Waves bestätigen. Im Entwurf wird Instant Waves Media GmbH als Verantwortliche genannt: Kreuzbergstraße 30, Aufgang 3, 10965 Berlin. Kontakt für Datenschutzanfragen und Widerrufe: <a href="mailto:filip@instantwaves.com">filip@instantwaves.com</a>. Eine gegebenenfalls benannte Datenschutzbeauftragte Stelle ist noch zu ergänzen.</p></section>
      <section><h2>Welche Daten verwenden wir und wofür?</h2><p>Für die Bewerbung und Organisation verarbeiten wir deinen Namen, deine E-Mail-Adresse, den Teamnamen beziehungsweise Gruppencode sowie bei der Hauptbewerbung dein Geburtsdatum und die Bestätigung des Mindestalters. Wir ordnen damit Bestätigungen der richtigen Gruppe zu, prüfen die Bestätigungsfrist von 48 Stunden, versenden Teilnahmeinformationen und Tickets und organisieren den Einlass. Dafür verwenden wir auch Anmeldezeitpunkte sowie den Bestätigungs-, Ticket- und gegebenenfalls Check-in-Status. Als Rechtsgrundlage nennt der Entwurf Art. 6 Abs. 1 lit. b DSGVO. Ohne die benötigten Pflichtangaben können wir deine Bewerbung oder Bestätigung nicht bearbeiten.</p><p>Die Hauptperson leitet den Bestätigungslink und Gruppencode selbst weiter. Eingeladene Personen geben ihre Kontaktdaten selbst an. Für den sicheren Betrieb der Eventseite kann der Hostinganbieter technische Zugriffsdaten wie IP-Adresse und Zugriffszeit verarbeiten. Als Rechtsgrundlage nennt der Entwurf Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse ist der sichere Betrieb der Seite.</p></section>
      <section><h2>Wer erhält deine Daten?</h2><p>Zugriff erhalten zuständige Personen aus der Eventorganisation und, soweit für ihre Aufgabe erforderlich, Dienstleister für Hosting, Jotform, E-Mail, Ticketversand und Einlass. Foto-, Video- und Tonmaterial erhalten die mit der Produktion und Bearbeitung beauftragten Stellen im unten beschriebenen Umfang.</p><p><strong>Noch zu ergänzen und zu prüfen:</strong> tatsächliche Empfänger, etwaige Weitergabe von Anmeldedaten an Tinder, Hosting- und Automatisierungsdienste, Jotform-EU-Konfiguration sowie etwaige Drittlandübermittlungen und Garantien nach Art. 13 Abs. 1 lit. f DSGVO.</p></section>
      <section><h2>Wie lange speichern wir deine Daten?</h2><p>Bewerbungs-, Bestätigungs- und Ticketdaten löschen wir nach Abschluss der Veranstaltung und Bearbeitung offener Anfragen spätestens nach <strong>[Speicherfrist ergänzen]</strong>. Technische Zugriffsdaten löschen wir nach <strong>[Speicherfrist ergänzen]</strong>. Für Rohmaterial, veröffentlichte Beiträge und Einwilligungsnachweise gelten noch festzulegende Fristen oder Kriterien. Gesetzliche Aufbewahrungspflichten und die Geltendmachung oder Abwehr von Ansprüchen können eine längere Speicherung einzelner Daten erfordern.</p></section>
      <section><h2>Welche Rechte hast du?</h2><p>Du kannst nach Maßgabe der DSGVO Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit verlangen. Gegen eine Verarbeitung auf Grundlage berechtigter Interessen kannst du aus Gründen deiner besonderen Situation Widerspruch einlegen. Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, etwa an deinem Wohn- oder Arbeitsort. Für Anfragen und Widerrufe nutze die oben genannte Kontaktadresse.</p></section>
      <section><h2>Einwilligung in Foto-, Film- und Tonaufnahmen</h2><p>Bei der Comedy Night begleitet ein Produktionsteam die Veranstaltung. Wenn du einwilligst, kann das Team dich als Teil des Publikums oder bei Aktivitäten filmen und fotografieren sowie deine Stimme aufnehmen, soweit sie bei einer Filmaufnahme hörbar ist. Du kannst in fertigen Videos und auf Fotos erkennbar sein. Das Material kann für die Dokumentation der Veranstaltung und für Beiträge zur Eventkampagne bearbeitet und verwendet werden.</p><p><strong>Noch festzulegen:</strong> konkrete Websites und Social-Media-Kanäle von Instant Waves und/oder Tinder sowie die Nutzungsdauer. Bezahlte Werbung muss, falls vorgesehen, ausdrücklich benannt und gesondert geprüft werden. Öffentlich veröffentlichte Inhalte können weltweit abrufbar sein.</p><p>Die Einwilligung ist freiwillig und kann jederzeit per E-Mail an <a href="mailto:filip@instantwaves.com">filip@instantwaves.com</a> mit Wirkung für die Zukunft widerrufen werden. Die bis zum Widerruf erfolgte Verarbeitung bleibt rechtmäßig. Die Teilnahme ist auch ohne Einwilligung möglich. Wenn du keine Aufnahmen möchtest, kannst du dich vor Ort beim Eventteam melden. Aufnahmefreie Bereiche und der Ablauf vor Ort müssen noch bestätigt werden.</p><blockquote>Ich willige freiwillig ein, dass beim Event Foto-, Film- und dazugehörige Tonaufnahmen von mir erstellt, bearbeitet und für die in den Datenschutzhinweisen beschriebenen Zwecke und Kanäle verwendet und veröffentlicht werden dürfen. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.</blockquote><p>Als Rechtsgrundlage für diese Einwilligung nennt der Entwurf Art. 6 Abs. 1 lit. a in Verbindung mit Art. 7 DSGVO.</p></section>
      <p className="privacy-back"><a href={`${import.meta.env.BASE_URL}application-form/`}>Zurück zur Anmeldung →</a></p>
      <p className="producer-disclaimer application-disclaimer">Diese Ticketing-Website wird von Instant Waves Media GmbH betrieben. Mit dem Aufruf dieser Website erklärst du dich mit den Nutzungsbedingungen von Instant Waves Media GmbH einverstanden. Informationen zum Datenschutz findest du in den Datenschutzerklärungen von <a href="https://instantwaves.de/privacy-policy/" target="_blank" rel="noreferrer">Instant Waves Media GmbH</a> und <a href="https://policies.tinder.com/privacy/intl/en/" target="_blank" rel="noreferrer">Tinder</a>.</p>
    </article>
  </main>
}

function ImpressumPage() {
  return <main className="application-page">
    <header className="application-page-header"><a className="wordmark" href={import.meta.env.BASE_URL} aria-label="Zur Startseite"><span>GROUP HANGOUTS<span className="wordmark-sub">COMEDY NIGHT · HAMBURG</span></span></a></header>
    <article className="application-page-content privacy-content">
      <a className="application-back-link" href={import.meta.env.BASE_URL}>← Zurück zum Event</a>
      <h1>Impressum</h1>
      <p>Die Impressumsangaben werden vor dem Start ergänzt.</p>
    </article>
  </main>
}

function ConfirmationPage() {
  useEffect(() => {
    const mount = document.getElementById('jotform-confirm-mount')
    if (!mount) return
    const script = document.createElement('script')
    script.src = 'https://form.jotform.com/jsform/263474116997066?language=de'
    script.type = 'text/javascript'
    mount.appendChild(script)
    return () => { mount.replaceChildren() }
  }, [])

  return <><main className="application-page">
    <header className="application-page-header">
      <a className="application-header-back" href={import.meta.env.BASE_URL}><span>DATING IST EIN JOKE</span><small>← ZURÜCK ZUM EVENT</small></a>
      <a className="application-header-logo" href={import.meta.env.BASE_URL} aria-label="Tinder – zurück zur Startseite"><img src={publicAsset('images/tinder-logo-inverse.png')} alt="Tinder" /></a>
      <span className="application-header-step" aria-label="Schritt 1">1</span>
    </header>
    <div className="application-page-content">
      <section className="application-form-heading"><p className="eyebrow">GROUP HANGOUTS COMEDY NIGHT · HAMBURG</p><h1>Bestätige deine<br /><em>Teilnahme.</em></h1><p>Bestätige deine Teilnahme mit deinem Team. Bitte fülle das Formular selbst aus.</p></section>
      <section className="jotform-panel" aria-label="Teilnahmebestätigung"><div id="jotform-confirm-mount"><noscript><a href="https://form.jotform.com/263474116997066">Formular zur Teilnahmebestätigung öffnen</a></noscript></div></section>
      <ContactNote />
    </div>
  </main>
    <LandingPage confirmationMode />
  </>
}

function ContactNote() {
  return <p className="form-contact-note">Bei Fragen kontaktiere uns gerne unter: <a href="mailto:example@test.de">example@test.de</a></p>
}

export default App
