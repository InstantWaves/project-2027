import { useEffect, useLayoutEffect } from 'react'
import { eventConfig } from './config/event'
import './App.css'

const en: Record<string, string> = {
  'EIN ABEND FÜR EURE CREW':'A NIGHT FOR YOUR CREW','Eure Crew trifft andere. Comedy bringt euch ins Gespräch.':'Your crew meets other crews. Comedy gets the conversation going.','Vorläufige Veranstaltungsdaten':'Tentative event details','bestätigt':'confirmed','geplant':'planned','Kostenlos · Gruppen ab 3 Personen · Ab 18 · Auswahl statt Einlassgarantie':'Free · Groups of 3 or more · 18+ · Selection required, entry not guaranteed.',
  'Grafische Vorschau, keine Eventaufnahme':'Illustrative preview, not event footage','EURE CREW':'YOUR CREW','IST DER':'IS THE','MAIN ACT':'MAIN ACT','FREUND:INNEN':'FRIENDS','GUTE STORYS':'GOOD STORIES','LAUT LACHEN. ZUSAMMEN KOMMEN.':'LAUGH LOUD. GET TOGETHER.','01 / DER ABEND':'01 / THE NIGHT','Euer Gruppenchat':'Your group chat','kommt raus.':'goes live.','Der Group Hangouts Gedanke kommt live nach Hamburg: gemeinsam mit Freund:innen losziehen, zusammen lachen und andere Gruppen treffen. Comedy ist der Icebreaker für einen Abend, der sich mehr nach Ausgehen mit der Crew als nach einem klassischen Date anfühlt.':'The Group Hangouts spirit is coming to Hamburg: go out with friends, laugh together and meet other groups. Comedy breaks the ice for a night that feels more like going out with your crew than a classic date.','Auf die Bühne? Nur wenn ihr wollt. Mitmachen ist freiwillig.':'On stage? Only if you want to. Taking part is optional.',
  '02 / IN DREI SCHRITTEN':'02 / THREE SIMPLE STEPS','So läuft’s.':'How it works.','Gruppen ab drei Personen können sich bewerben.':'Groups of three or more can apply.','Eine Person trägt eure Gruppe ein. Gruppen ab drei Personen, alle mindestens 18.':'One person submits the application for your group of three or more. Everyone must be 18 or over.','Alle bestätigen':'Everyone confirms','Alle weiteren Personen bestätigen ihre Teilnahme über den direkten Link mit ihrem Namen und ihrer Email. Das muss innerhalb von 48 Stunden passieren.':'Everyone else confirms using the direct link with their own name and email within 48 hours.',
  'Host und Veranstaltungsort':'Host and venue','HOST':'HOST','FOLGT':'COMING SOON','FOTO NACH FREIGABE':'PHOTO TO FOLLOW','03 / HOST':'03 / HOST','Wer bringt':'Who will make','euch zum Lachen?':'you laugh?','Host und Kurz Bio werden ergänzt, sobald sie bestätigt und freigegeben sind.':'The host and bio will be added once confirmed and approved.','HAMBURG':'HAMBURG','ABENDS':'AFTER DARK','LOCATION FOTO FOLGT':'VENUE PHOTO TO FOLLOW','04 / LOCATION':'04 / VENUE','Hamburg.':'Hamburg.','Details folgen.':'Details to come.','Venue und Adresse werden nach der finalen Bestätigung ergänzt.':'The venue and address will be added once confirmed.',
  'Produktansichten:':'Product screens:','05 / GROUP HANGOUTS AUF TINDER':'05 / TINDER GROUP HANGOUTS','Erst als Crew matchen.':'Match as a crew.','Dann zusammen los.':'Then head out together.','In der Tinder Funktion erstellt ihr eine Gruppe mit mindestens drei Personen, legt eine Aktivität und Zeit fest und entdeckt Gruppen in der Kartenansicht. Wenn ihr euch gegenseitig liked, startet ein gemeinsamer Gruppenchat. Für den Plan und den Schritt vom Chat ins echte Leben.':'With Tinder Group Hangouts, create a group of at least three, choose an activity and time, and discover groups on the map. If you like each other, a group chat opens so you can make a plan and take things offline.','Gruppe starten':'Start a group','Du lädst mindestens zwei Freund:innen ein.':'Invite at least two friends.','Plan festlegen':'Choose a plan','Ihr wählt eine Aktivität und einen Zeitpunkt.':'Pick an activity and a time.','Andere Gruppen entdecken':'Discover other groups','Ihr liked Gruppen, die euch interessieren.':'Like groups that interest you.','Gemeinsam matchen':'Match together','Bei gegenseitigem Like öffnet sich ein Gruppenchat.':'A mutual like opens a group chat.','Jede Person entscheidet selbst, ob sie beitritt. Die Funktion ist in ausgewählten Märkten verfügbar; die Verfügbarkeit kann je nach Region variieren. Die Bewerbung für diese Comedy Night läuft separat über diese Website.':'Everyone chooses whether to join. Group Hangouts is available in selected markets; availability varies by region. Applications for this comedy night are handled separately on this website.','Mehr zu Group Hangouts':'Learn more about Group Hangouts',
  '06 / EURE BEWERBUNG':'06 / YOUR APPLICATION','Drei Leute.':'Your group.','Eine gute Story.':'One great story.','Eine Person füllt das Formular für die Gruppe aus. Alle weiteren Personen bestätigen anschließend selbst per Email.':'One person fills in the group application. Everyone else then confirms by email.','Gruppen ab 3 Personen':'Groups of 3 or more','Alle mindestens 18':'Everyone aged 18 or over','Kostenlos, Auswahl erforderlich':'Free, selection required','Diese Vorschau ist noch nicht mit dem Bewerbungsservice verbunden. Bitte keine echten persönlichen Daten eingeben.':'This preview is not connected to an application service. Please do not enter real personal information.','VORSCHAU ABGESCHLOSSEN':'PREVIEW COMPLETE','So würde es weitergehen.':'Here’s what would happen next.','Im Live System würden alle weiteren Personen jeweils eine eigene Bestätigungs Email erhalten.':'In the live system, everyone else would receive their own confirmation email.','Deine Eingaben wurden nicht gespeichert oder versendet.':'Your entries were not saved or sent.','Vorschau neu starten':'Start preview again','GRUPPENBEWERBUNG':'GROUP APPLICATION','CA. 3 MIN.':'ABOUT 3 MIN.','Eure Gruppe':'Your group','Drei Personen':'Group members','Prüfen & bestätigen':'Review & confirm','Fortschritt im Formular':'Form progress','SCHRITT':'STEP','VON':'OF','Bitte prüfe noch:':'Please check the following:','Wie heißt eure Gruppe?':'What’s your group called?','Pflichtfeld':'Required','Seid ihr auf Tinder?':'Are you on Tinder?','Ja':'Yes','Nein':'No','Habt ihr Group Hangouts schon ausprobiert?':'Have you tried Group Hangouts yet?','Eure beste Gruppenchat Story übers Daten':'Your best group chat dating story','Pflichtfeld · max. 500 Zeichen':'Required · max. 500 characters','Was muss der Host unbedingt wissen?':'What should the host know?','Wie habt ihr davon erfahren?':'How did you hear about this?','Optional':'Optional','Zum Beispiel: Tinder App':'For example: Tinder app','Trag alle drei Personen ein. Die erste Person ist die Ansprechperson und bestätigt ihre eigenen Angaben und Erklärungen im nächsten Schritt.':'Add all three people. The first person is the contact and will confirm their own details and declarations in the next step.','Ansprechperson':'Contact person','Person':'Person','Vorname':'First name','Nachname':'Last name','E Mail Adresse':'Email address','name@beispiel.de':'name@example.com','Alter':'Age','Pflichtfeld · ab 18':'Required · 18+','Instagram / TikTok':'Instagram / TikTok','Handynummer der Ansprechperson':'Contact person’s mobile number','Jede E Mail Adresse kann nur für eine Bewerbung verwendet werden. Alle weiteren Personen bestätigen später selbst.':'Each email address can only be used for one application. Everyone else will confirm themselves later.','Prüfe deine Angaben. Du bestätigst nur für dich selbst; deine Freund:innen erhalten eigene Bestätigungslinks.':'Review your details. You confirm only for yourself; your friends will receive their own confirmation links.','GRUPPE':'GROUP','Noch kein Gruppenname':'No group name yet','Bearbeiten':'Edit','PERSONEN':'PEOPLE','3 Personen':'3 people','Alle mindestens 18 · Emails werden individuell bestätigt':'Everyone 18+ · Each person confirms by email','Deine Erklärungen':'Your declarations','Diese Texte sind noch Entwürfe und müssen vor Veröffentlichung rechtlich freigegeben werden.':'These are draft texts and must receive legal approval before publication.','Entwurfswortlaut · nur für dich':'Draft wording · for you only','Im Live System zählt eure Bewerbung erst, wenn alle Personen ihre eigenen Angaben bestätigt haben.':'In the live system, your application is complete only after everyone confirms their own details.','← Zurück':'← Back','Weiter':'Continue','Vorschau abschließen':'Complete preview','VORSCHAU · KEINE ECHTE BEWERBUNG · KEINE DATENÜBERMITTLUNG':'PREVIEW · NOT A REAL APPLICATION · NO DATA TRANSMITTED',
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
  'Bruno Banarby, Lead Comedian der Live Speed Dating Comedy Show':'Bruno Banarby, lead comedian for the live speed dating comedy show','Temporäres Headerfoto · ':'Temporary header photo · ',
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

const isConfirmPage = window.location.pathname.replace(/\/$/, '') === '/confirm'
const isApplicationPage = window.location.pathname.replace(/\/$/, '') === '/application-form'
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`

function App() {
  const language = 'en' as const

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.title = isConfirmPage ? 'Confirm your place · Group Hangouts Comedy Night' : isApplicationPage ? 'Register your team · Group Hangouts Comedy Night' : 'Group Hangouts Comedy Night · Hamburg'
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (isConfirmPage || isApplicationPage) {
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots) }
      robots.content = 'noindex, nofollow'
    } else robots?.remove()
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', isConfirmPage
      ? 'Confirm your participation in the Group Hangouts Comedy Night.'
      : isApplicationPage ? 'Register your team for the Group Hangouts Comedy Night in Hamburg.'
      : 'A live speed dating comedy show in Hamburg with lead comedian Bruno Banarby. Apply as a group.')
    try { window.localStorage.setItem('grouphangoutslanguage', language) } catch { /* storage can be disabled */ }
    localizePage(language)
  }, [language, isConfirmPage])

  if (isConfirmPage) return <ConfirmationPage />
  if (isApplicationPage) return <ApplicationFormPage />

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Group Hangouts Comedy Night Startseite">
          <span>GROUP HANGOUTS<span className="wordmark-sub">COMEDY NIGHT · HAMBURG</span></span>
        </a>
        <a className="tinder-header-logo" href="https://tinder.com/about#tinder-features" aria-label="Tinder About Tinder"><img src={publicAsset('images/tinder-logo-red.png')} alt="TINDER" /></a>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          <a href="#abend">Der Abend</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#fragen">FAQ</a>
        </nav>
        <a className="button button-small header-cta" href="/application-form">{language === 'en' ? 'Register your team' : 'Team anmelden'} <span aria-hidden="true">↗</span></a>
      </header>

      <main id="top">
        <div className="free-event-banner">FREE EVENT</div>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> LIVE SPEED DATING COMEDY SHOW</p>
            <h1 id="hero-title">Laugh. Meet.<br /><span>Go live.</span></h1>
            <p className="hero-claim">Live speed dating comedy with lead comedian <a href="https://bruno-banarby.de/" target="_blank" rel="noreferrer">Bruno Banarby</a>, bring your group and meet someone new.</p>
            <div className="event-meta" aria-label="Vorläufige Veranstaltungsdaten">
              <span><strong>{eventConfig.date}</strong><small>{eventConfig.eventFactsConfirmed ? 'bestätigt' : 'geplant'}</small></span>
              <i aria-hidden="true" />
              <span><strong>{eventConfig.time}</strong><small>{eventConfig.eventFactsConfirmed ? 'bestätigt' : 'geplant'}</small></span>
              <i aria-hidden="true" />
              <span><strong>{eventConfig.city}</strong><small>{eventConfig.venueLabel}</small></span>
            </div>
            <a className="button button-primary hero-cta" href="/application-form">{language === 'en' ? 'Register your team' : 'Team anmelden'} <span aria-hidden="true">↗</span></a>
            <p className="hero-note">Kostenlos · Gruppen ab 3 Personen · Ab 18 · Auswahl statt Einlassgarantie</p>
          </div>
          <figure className="hero-friends-photo">
            <img src={publicAsset('images/friends-laughing-together-over-phones.webp')} alt={language === 'en' ? 'Friends laughing together while looking at their phones' : 'Freund:innen lachen zusammen und schauen auf ihre Handys'} loading="lazy" />
          </figure>
          <figure className="hero-comedian-photo">
            <img src="https://bruno-banarby.de/assets/whatsapp-image-2026-11-13-at-18-03-41.jpeg" alt="Bruno Banarby, lead comedian for the live speed dating comedy show" fetchPriority="high" />
            <figcaption>Temporäres Headerfoto · <a href="https://bruno-banarby.de/" target="_blank" rel="noreferrer">Bruno Banarby</a></figcaption>
          </figure>
          <div className="hero-bottomline"><span>HAMBURG · JANUAR 2027</span><span>LAUT LACHEN. ZUSAMMEN KOMMEN.</span></div>
        </section>


        <section className="application-section application-cta-section" id="bewerbung" aria-labelledby="application-title">
          <div className="section-wrap application-cta-card"><p className="eyebrow">06 / {language === 'en' ? 'YOUR APPLICATION' : 'EURE BEWERBUNG'}</p><h2 id="application-title">{language === 'en' ? 'Bring your crew.' : 'Bringt eure Crew.'}<br /><em>{language === 'en' ? 'We’ll bring the laughs.' : 'Wir bringen die Lacher.'}</em></h2><p>{language === 'en' ? 'One person registers the team. Your friends confirm their places separately.' : 'Eine Person meldet das Team an. Eure Freund:innen bestätigen ihre Plätze separat.'}</p><a className="button button-primary" href="/application-form">{language === 'en' ? 'Register your team' : 'Team anmelden'} <span aria-hidden="true">↗</span></a></div>
        </section>

        <section className="night-out section-wrap" id="abend" aria-labelledby="night-out-title">
          <div className="night-out-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> HAMBURG · COMEDY · GOOD COMPANY</p>
            <h2 id="night-out-title">ZUSAMMEN<br /><em>RAUS.</em></h2>
            <p>Gute Leute, gute Geschichten und ein Anlass, endlich gemeinsam auszugehen.</p>
            <div className="event-symbols" aria-label="Symbolik für Comedy, Freund:innen und echtes Zusammenkommen.">
              <span><b aria-hidden="true">✳</b> Comedy</span><span><b aria-hidden="true">♡</b> Crew</span><span><b aria-hidden="true">⌖</b> Hamburg</span>
            </div>
          </div>
          <figure className="night-out-photo">
            <img src={publicAsset('images/date-proof-35.jpg')} alt="Eine Besucherin genießt einen Abend in einem warm beleuchteten Restaurant." width="640" height="932" loading="lazy" />
            <figcaption>Foto Inspiration von <a href="https://coldapproach.io/" target="_blank" rel="noreferrer">ColdApproach</a></figcaption>
            <span className="photo-stamp" aria-hidden="true">GROUP<br />HANGOUTS<br />✳ HAMBURG</span>
          </figure>
        </section>

        <section className="steps-section section-wrap" id="ablauf" aria-labelledby="steps-title">
          <div className="section-heading">
            <div><p className="eyebrow">02 / IN DREI SCHRITTEN</p><h2 id="steps-title">So läuft’s.</h2></div>
            <p>Eine Person bewirbt die Gruppe. Alle weiteren Personen bestätigen über einen direkten Link innerhalb von 48 Stunden.</p>
          </div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><div className="step-graphic graphic-people" aria-hidden="true"><b>●</b><b>●</b><b>●</b></div><h3>Gruppe bewerben</h3><p>Eine Person trägt eure Gruppe ein. Gruppen ab drei Personen, alle mindestens 18.</p></article>
            <article className="step-card"><span className="step-number">02</span><div className="step-graphic graphic-check" aria-hidden="true"><span>✓</span><span>✓</span><span>✓</span></div><h3>Alle bestätigen</h3><p>Alle weiteren Personen bestätigen ihre Teilnahme über den direkten Link mit ihrem Namen und ihrer Email. Das muss innerhalb von 48 Stunden passieren.</p></article>
            <article className="step-card"><span className="step-number">03</span><div className="step-graphic graphic-date" aria-hidden="true"><span>22</span><small>JAN</small></div><h3>{language === 'en' ? 'Come with your crew' : 'Kommt mit eurer Crew'}</h3><p>If selected, come and have some laughs and meet new people.</p></article>
          </div>
        </section>

        <section className="feature-section section-wrap" aria-labelledby="feature-title">
          <figure className="feature-visual">
            <img
              src={publicAsset('images/tinder-group-hangouts-press-asset.png')}
              alt="Vier Tinder Group Hangouts App Ansichten: Freund:innen einladen, eine Aktivität planen, andere Gruppen entdecken und gemeinsam matchen."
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


        <section className="faq-section section-wrap" id="fragen" aria-labelledby="faq-title">
          <div className="faq-heading"><p className="eyebrow">07 / GUT ZU WISSEN</p><h2 id="faq-title">Noch Fragen?</h2><p>Die Antworten werden vor dem Start mit den finalen Event details ergänzt.</p></div>
          <div className="faq-list">
            <details><summary>Kostet die Teilnahme etwas?<span aria-hidden="true">+</span></summary><p>Laut aktuellem Briefing ist die Teilnahme kostenlos. Die finale Information wird vor der Veröffentlichung bestätigt.</p></details>
            <details><summary>Wer kann sich bewerben?<span aria-hidden="true">+</span></summary><p>Eine Person bewirbt sich für die Gruppe. Alle weiteren Personen bestätigen separat über den direkten Link mit Name und Email innerhalb von 48 Stunden. Alle Teilnehmenden müssen mindestens 18 Jahre alt sein und am Abend einen Ausweis mitbringen.</p></details>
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
          <div className="footer-brand"><a href="#top" aria-label="Zurück nach oben"><img className="footer-flame" src={publicAsset('images/tinder-flame.png')} alt="" /><span>Ein unabhängiges Eventkonzept · Markenfreigabe ausstehend.</span></a><p>Ein Abend für Freund:innen, Comedy und echte Begegnungen in Hamburg.</p><small>Eventkonzept · nicht von Tinder LLC betrieben.</small></div>
          <div className="footer-link-column"><h3>Event</h3><a href="#abend">Der Abend</a><a href="#ablauf">Ablauf</a><a href="#fragen">FAQ</a><a href="#bewerbung">Bewerbung</a></div>
          <div className="footer-link-column"><h3>Tinder</h3><a href="https://tinder.com/about#tinder-features" target="_blank" rel="noreferrer">Über Tinder</a><a href="https://events.tinder.com/en/events/" target="_blank" rel="noreferrer">Events entdecken</a><a href="https://www.help.tinder.com/hc/de/articles/46714669437453-Group-Hangouts" target="_blank" rel="noreferrer">Group Hangouts</a><a href="https://www.help.tinder.com/" target="_blank" rel="noreferrer">Hilfe & Sicherheit</a></div>
          <div className="footer-link-column"><h3>Social</h3><a href="https://www.instagram.com/tinder/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.tiktok.com/@tinder" target="_blank" rel="noreferrer">TikTok</a><a href="https://www.tinder.com/privacy" target="_blank" rel="noreferrer">Datenschutz</a><a href="https://www.tinder.com/terms" target="_blank" rel="noreferrer">Nutzungsbedingungen</a></div>
          <div className="footer-link-column"><h3>App herunterladen</h3><a href="https://apps.apple.com/app/tinder-dating-app-chat-date/id547702041" target="_blank" rel="noreferrer">App Store</a><a href="https://play.google.com/store/apps/details?id=com.tinder" target="_blank" rel="noreferrer">Google Play</a><a className="back-top" href="#top">Zurück nach oben ↑</a></div>
        </div>
        <a className="tinder-wordmark-bottom" href="https://tinder.com/about#tinder-features" target="_blank" rel="noreferrer" aria-label="Tinder website"><img src={publicAsset('images/tinder-logo-red.png')} alt="TINDER" /></a>
        <div className="footer-bottom"><span>© 2027 · EVENTDETAILS VORLÄUFIG</span><span>TINDER™ ist eine Marke von Tinder LLC.</span></div>
      </footer>
    </>
  )
}


function ApplicationFormPage() {
  useEffect(() => {
    const mount = document.getElementById('jotform-mount')
    if (!mount) return
    const script = document.createElement('script')
    script.src = 'https://form.jotform.com/jsform/263473927897074'
    script.type = 'text/javascript'
    mount.appendChild(script)
    return () => { mount.replaceChildren() }
  }, [])

  return <main className="application-page">
    <header className="application-page-header"><a className="wordmark" href="/" aria-label="Group Hangouts Comedy Night home"><span>GROUP HANGOUTS<span className="wordmark-sub">COMEDY NIGHT · HAMBURG</span></span></a></header>
    <div className="application-page-content"><a className="application-back-link" href="/">← Back to event</a><section className="application-form-heading"><p className="eyebrow">GROUP HANGOUTS COMEDY NIGHT · HAMBURG</p><h1>Register your<br /><em>team.</em></h1><p>Tell us about your crew and apply for your place at the show. Your friends can confirm separately.</p><div className="application-page-details"><span>{eventConfig.date}</span><span>{eventConfig.time}</span><span>{eventConfig.city}</span></div></section><section className="jotform-panel" aria-label="Team registration form"><div id="jotform-mount"><noscript><a href="https://form.jotform.com/263473927897074">Open the team registration form</a></noscript></div></section><p className="application-page-footnote">After applying, share your confirmation link with your friends as soon as possible.</p></div>
  </main>
}

function ConfirmationPage() {
  useEffect(() => {
    const mount = document.getElementById('jotform-confirm-mount')
    if (!mount) return
    const script = document.createElement('script')
    script.src = 'https://form.jotform.com/jsform/263474116997066'
    script.type = 'text/javascript'
    mount.appendChild(script)
    return () => { mount.replaceChildren() }
  }, [])

  return <main className="application-page">
    <header className="application-page-header"><a className="wordmark" href="/" aria-label="Group Hangouts Comedy Night home"><span>GROUP HANGOUTS<span className="wordmark-sub">COMEDY NIGHT · HAMBURG</span></span></a></header>
    <div className="application-page-content">
      <a className="application-back-link" href="/">← Back to event</a>
      <section className="application-form-heading"><p className="eyebrow">GROUP HANGOUTS COMEDY NIGHT · HAMBURG</p><h1>Confirm your<br /><em>place.</em></h1><p>Confirm your participation with your team. Please complete one form for yourself.</p></section>
      <section className="jotform-panel" aria-label="Participation confirmation form"><div id="jotform-confirm-mount"><noscript><a href="https://form.jotform.com/263474116997066">Open the participation confirmation form</a></noscript></div></section>
    </div>
  </main>
}

export default App
