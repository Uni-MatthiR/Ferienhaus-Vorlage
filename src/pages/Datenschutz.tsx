import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { BUSINESS, SITE_URL } from "@/lib/seo";

const DatenschutzPage = () => {
  return (
    <>
      <SEO
        title="Datenschutzerklärung · Ferienhaus Anja"
        description={`Informationen zur Verarbeitung personenbezogener Daten nach DSGVO auf ${SITE_URL.replace(/^https?:\/\//, "")}.`}
        path="/datenschutz"
        noindex
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Datenschutzerklärung
            </h1>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow max-w-3xl mx-auto font-body text-foreground/90 text-sm leading-relaxed space-y-8">
            
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">1. Name und Kontaktdaten des Verantwortlichen</h2>
              <p>Verantwortlich für die Verarbeitung der personenbezogenen Daten:</p>
              {/* TODO: Verantwortliche Stelle durch echte Daten ersetzen. */}
              <p className="mt-2">
                {BUSINESS.legalName}<br />
                {BUSINESS.street}<br />
                {BUSINESS.postalCode} {BUSINESS.city}<br />
                <a href={`tel:${BUSINESS.phone}`} className="text-primary hover:underline">{BUSINESS.phoneDisplay}</a><br />
                <a href={`mailto:${BUSINESS.email}`} className="text-primary hover:underline">{BUSINESS.email}</a>
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">2. Allgemeines zur Datenverarbeitung</h2>
              <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Ihre personenbezogenen Daten werden vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung behandelt.</p>
              <p className="mt-3 font-semibold">Rechtsgrundlage der Verarbeitung:</p>
              <p>Die Verarbeitung Ihrer personenbezogenen Daten erfolgt auf Grundlage der DSGVO, insbesondere:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Art. 6 Abs. 1 lit. b DSGVO (zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen),</li>
                <li>Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">3. Erhebung und Speicherung personenbezogener Daten</h2>
              
              <h3 className="font-semibold mt-4 mb-2">a) Beim Besuch der Website</h3>
              <p>Beim Aufrufen unserer Website werden durch den Browser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Folgende Daten werden dabei ohne Ihr Zutun erfasst und bis zur automatischen Löschung gespeichert:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>IP-Adresse des anfragenden Rechners,</li>
                <li>Datum und Uhrzeit des Zugriffs,</li>
                <li>Name und URL der abgerufenen Datei,</li>
                <li>Website, von der aus der Zugriff erfolgt (Referrer-URL),</li>
                <li>verwendeter Browser und ggf. das Betriebssystem Ihres Rechners.</li>
              </ul>
              <p className="mt-3">Die genannten Daten werden zu folgenden Zwecken verarbeitet:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Sicherstellung eines reibungslosen Verbindungsaufbaus der Website,</li>
                <li>Auswertung der Systemsicherheit und -stabilität sowie</li>
                <li>zu weiteren administrativen Zwecken.</li>
              </ul>
              <p className="mt-2">Die Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. f DSGVO.</p>

              <h3 className="font-semibold mt-4 mb-2">b) Bei Kontaktaufnahme über das Kontaktformular oder E-Mail</h3>
              <p>Wenn Sie uns per Kontaktformular oder E-Mail Anfragen zukommen lassen, werden Ihre Angaben inklusive der von Ihnen angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.</p>
              <p className="mt-2">Die Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. b DSGVO.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">4. Weitergabe von Daten</h2>
              <p>Eine Übermittlung Ihrer persönlichen Daten an Dritte findet nur statt, wenn:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Sie Ihre ausdrückliche Einwilligung hierzu erteilt haben (Art. 6 Abs. 1 lit. a DSGVO),</li>
                <li>die Weitergabe zur Erfüllung eines Vertrags erforderlich ist (Art. 6 Abs. 1 lit. b DSGVO), oder</li>
                <li>eine gesetzliche Verpflichtung besteht (Art. 6 Abs. 1 lit. c DSGVO).</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">5. Cookies</h2>
              <p>Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr Browser speichert.</p>
              <p className="mt-3 font-semibold">Arten von Cookies:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong>Technisch notwendige Cookies:</strong> Diese sind für den Betrieb der Website erforderlich und können nicht deaktiviert werden.</li>
                <li><strong>Optionale Cookies:</strong> Diese dienen der Analyse des Nutzerverhaltens oder zur Verbesserung der Website.</li>
              </ul>
              <p className="mt-3">Beim ersten Besuch unserer Website haben Sie die Möglichkeit, über ein Cookie-Banner festzulegen, welche Cookies Sie akzeptieren möchten.</p>
              <p className="mt-2">Die Rechtsgrundlage für technisch notwendige Cookies ist Art. 6 Abs. 1 lit. f DSGVO, für optionale Cookies ist Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO erforderlich.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">6. Rechte der Betroffenen</h2>
              <p>Sie haben das Recht:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen,</li>
                <li>gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen,</li>
                <li>gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen,</li>
                <li>gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen,</li>
                <li>gemäß Art. 20 DSGVO Ihre personenbezogenen Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen,</li>
                <li>gemäß Art. 7 Abs. 3 DSGVO Ihre einmal erteilte Einwilligung jederzeit gegenüber uns zu widerrufen und</li>
                <li>gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">7. Aktualität und Änderung dieser Datenschutzerklärung</h2>
              <p>Diese Datenschutzerklärung ist aktuell gültig und hat den Stand März 2026. Durch die Weiterentwicklung unserer Website oder aufgrund geänderter gesetzlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern.</p>
            </div>

          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default DatenschutzPage;
