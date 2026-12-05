import { site } from '../lib/site'
import { algemeneVoorwaarden, pdfAlgemeneVoorwaarden, pdfPrivacyverklaring, privacyverklaringBcf } from './bcf-documenten'

/* Privacyverklaring: de verklaring van BCF Advies B.V. (versie 30 november 2026, letterlijk uit content/bcf-documenten.ts) met daaronder
   een aanvulling over wat deze website zelf verwerkt (formulieren, herkomst, cookies en de partijen achter de site). Die aanvulling
   staat niet in de pdf en is door de eigenaar te bevestigen (zie PROJECT.md). Het cookiebeleid is voor deze site geschreven. */

/** Datum van het cookiebeleid */
export const bijgewerkt = '10 november 2026'

export const privacyverklaring = `
<p><a href="${pdfPrivacyverklaring}" download>Download de privacyverklaring als pdf</a></p>
${privacyverklaringBcf}

<h2>Aanvulling: gebruik van deze website</h2>
<p>Deze aanvulling beschrijft wat ${site.domain} zelf verwerkt als u de website bezoekt of een formulier invult. Voor al het overige geldt de privacyverklaring hierboven.</p>
<ul>
<li><strong>Contactformulieren</strong> (hoofdformulier, contactpagina en gratis intakegesprek): naam, e-mailadres, telefoonnummer, uw bericht en, bij het intakeformulier, uw voorkeursmoment om gebeld te worden. Elke aanvraag komt ook in ons klantsysteem BBase terecht.</li>
<li><strong>Herkomst van uw bezoek</strong>: de bron en campagne waarmee u op de site kwam (bijvoorbeeld een Google-advertentie of zoekresultaat), de pagina waarop u het formulier invulde en het type apparaat. Dit bewaren we bij uw aanvraag om te zien welke kanalen werken.</li>
<li><strong>Beveiliging tegen misbruik</strong>: uw IP-adres slaan we niet op, alleen een daarvan afgeleide, gehashte code die elke dag verandert. Daarmee voorkomen we dat iemand het formulier massaal invult.</li>
<li><strong>Websitegebruik</strong>: paginastatistieken zonder cookies en zonder IP-adressen op te slaan, en alleen met uw toestemming statistiek- en marketingcookies (zie het <a href="/cookiebeleid-eu/">cookiebeleid</a>). U kunt uw toestemming altijd aanpassen of intrekken via "Cookievoorkeuren" onderaan elke pagina.</li>
</ul>
<p>Voor de website werken we daarnaast met deze partijen:</p>
<ul>
<li><strong>Cloudflare</strong>: hosting van de website, opslag van formulierinzendingen en de paginastatistieken.</li>
<li><strong>Resend</strong>: verzenden van de e-mailmelding aan ons kantoor wanneer u een formulier invult.</li>
${site.hubspotId ? '<li><strong>HubSpot</strong> (Europese servers): contactbeheer van aanvragen. Alleen met uw toestemming meet HubSpot ook uw bezoeken aan de site.</li>\n' : ''}<li><strong>Advertise Experts</strong>: ons marketingbureau, dat de website en onze advertenties beheert en daarvoor aanvragen inziet om te beoordelen welke kanalen werken.</li>
<li><strong>Google</strong> (Tag Manager, Analytics, Ads): alleen met uw toestemming voor statistiek of marketing. Met toestemming voor marketing sturen we bij een aanvraag ook uw e-mailadres, telefoonnummer en naam onherkenbaar gemaakt (gehasht) naar Google Ads, zodat we kunnen meten welke advertenties tot aanvragen leiden.</li>
</ul>
<p>Lees ook onze <a href="/algemene-voorwaarden/">algemene voorwaarden</a>.</p>
`

export const algemeneVoorwaardenPagina = `
<p><a href="${pdfAlgemeneVoorwaarden}" download>Download de algemene voorwaarden als pdf</a></p>
${algemeneVoorwaarden}
`

export const cookiebeleid = `
<p>Deze website gebruikt cookies en vergelijkbare technieken (zoals opslag in je browser). Hieronder lees je welke, waarvoor, en hoe je je keuze wijzigt. Via "Cookievoorkeuren" onderaan elke pagina kun je je toestemming op elk moment aanpassen of intrekken.</p>

<h2>Functioneel (altijd actief)</h2>
<p>Noodzakelijk voor het werken van de site. Hiervoor is geen toestemming nodig.</p>
<ul>
<li><strong>obv-cookie-consent</strong> (browseropslag): onthoudt je cookiekeuze.</li>
</ul>

<h2>Herkomst van een aanvraag (altijd actief)</h2>
<p>Om te zien welke kanalen werken, onthouden we in je browser via welke bron en op welke pagina je op de site kwam: <strong>obv-first-touch, obv-last-touch</strong> (browseropslag) en <strong>obv-utm, obv-landing</strong> (sessie). Er staat alleen een algemene bron in, zoals "google / cpc" of "direct", met de campagnenaam en de eerste pagina. Er zit geen nummer of kenmerk in waarmee je herkend kunt worden, het wordt niet met anderen gedeeld en het gaat alleen naar ons mee als je zelf een formulier verstuurt. Dit valt onder de uitzondering voor meting zonder of met geringe gevolgen voor je privacy; daarom vragen we er geen toestemming voor. Je kunt deze opslag altijd wissen via de instellingen van je browser.</p>

<h2>Voorkeuren</h2>
<p>Voor het onthouden van instellingen die je niet zelf hebt gevraagd. Alleen met jouw toestemming.</p>

<h2>Statistieken</h2>
<p>Voor het meten van het gebruik van de website, alleen met jouw toestemming. We gebruiken <strong>Google Analytics 4</strong> (via Google Tag Manager)${site.hubspotId ? ' en het <strong>HubSpot</strong>-trackingscript (Europese servers)' : ''}. Daarnaast tellen we paginabezoeken zonder cookies en zonder IP-adressen op te slaan; dat valt hier niet onder.</p>

<h2>Marketing</h2>
<p>Voor het meten van advertenties en het tonen van relevante advertenties, alleen met jouw toestemming. We gebruiken <strong>Google Ads</strong> (conversiemeting) via Google Tag Manager${site.hubspotId ? ' en <strong>HubSpot</strong>' : ''}. Met deze toestemming sturen we bij een aanvraag ook je e-mailadres, telefoonnummer en naam gehasht naar Google Ads, om aanvragen aan advertenties te kunnen koppelen (enhanced conversions).</p>

<h2>Cookies van derden verwijderen</h2>
<p>Je kunt cookies altijd verwijderen via de instellingen van je browser. Zonder toestemming voor statistiek of marketing worden geen cookies van Google${site.hubspotId ? ' of HubSpot' : ''} geplaatst.</p>

<h2>Vragen?</h2>
<p>Mail ons via <a href="mailto:${site.email}">${site.email}</a>. Lees ook onze <a href="/privacyverklaring-eu/">privacyverklaring</a>.</p>

<p><em>Laatst bijgewerkt: ${bijgewerkt}.</em></p>
`
