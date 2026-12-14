import { motion } from "framer-motion";
import { useSeo } from "@/hooks/useSeo";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import { PageHero } from "@/components/site";

export default function Datenschutz() {
  useSeo({
    title: "Datenschutzerklärung",
    description: "Datenschutzerklärung der AS Gebäudetechnik GmbH gemäß DSGVO.",
    path: "/datenschutz",
  });

  return (
    <div className="bg-white">
      <PageHero eyebrow="Rechtliches" title="Datenschutzerklärung" text="Zuletzt aktualisiert: 14.12.2026" small />
      <div className="max-w-3xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">1. Verantwortlicher</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            AS Gebäudetechnik GmbH<br />
            Geschäftsführer: Abdoul R. Shawisch<br />
            Eurode-Park 1-4, 52134 Herzogenrath<br />
            Telefon: +49 176 3044 75 14<br />
            E-Mail: <ObfuscatedEmail user="anfrage" domain="as-versorgung.de" />
          </p>
          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">2. Das Wichtigste in Kürze</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Wir setzen keine Cookies und keine Analyse-, Tracking- oder Werbedienste ein und erstellen keine Nutzerprofile. Schriftarten werden von unserem eigenen Server geladen. Personenbezogene Daten verarbeiten wir nur, soweit es für den Betrieb der Website oder die Bearbeitung Ihrer Anfrage nötig ist.
          </p>
          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">3. Hosting und Server-Logfiles</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Diese Website wird bei der netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe, gehostet. Mit netcup besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.
          </p>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Beim Aufruf der Website übermittelt Ihr Browser automatisch Daten, die in Server-Logfiles gespeichert werden: IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite, Referrer-URL, Browsertyp und Betriebssystem. Diese Daten sind technisch erforderlich, um die Website auszuliefern und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Die Logfiles werden nach kurzer Zeit automatisch gelöscht und nicht mit anderen Daten zusammengeführt.
          </p>
          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">4. Verschlüsselung</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Die Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Sie erkennen sie am „https://“ und am Schloss-Symbol in der Adresszeile Ihres Browsers.
          </p>
          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">5. Kontakt- und Anfrageformular, E-Mail, Telefon</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Wenn Sie uns über ein Formular, per E-Mail oder telefonisch kontaktieren, verarbeiten wir Ihre Angaben (z. B. Name, E-Mail-Adresse, Telefonnummer, Ihre Nachricht), um Ihre Anfrage zu bearbeiten. Formularangaben werden per E-Mail an uns übermittelt und nicht auf dem Webserver gespeichert.
          </p>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen zusammenhängt, im Übrigen unser berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO). Wir löschen Ihre Daten, sobald die Anfrage abschließend bearbeitet ist, sofern keine gesetzlichen Aufbewahrungspflichten (z. B. nach Handels- oder Steuerrecht) entgegenstehen.
          </p>
          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">6. Kartendienst OpenStreetMap</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Auf der Kontaktseite können Sie Karten unserer Standorte einblenden. Die Karten werden
            erst geladen, wenn Sie auf „Karte laden“ klicken. Dabei wird Ihre IP-Adresse an die
            OpenStreetMap Foundation (St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS,
            Vereinigtes Königreich) übertragen. Für das Vereinigte Königreich besteht ein
            Angemessenheitsbeschluss der EU-Kommission. Rechtsgrundlage ist Ihre Einwilligung durch
            den Klick (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die Sie jederzeit mit Wirkung
            für die Zukunft widerrufen können, indem Sie die Seite neu laden und die Karte nicht
            erneut aktivieren. Weitere Informationen:{" "}
            <a href="https://wiki.osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer" className="text-[#e8621a] hover:underline">
              wiki.osmfoundation.org/wiki/Privacy_Policy
            </a>.
          </p>
          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">7. Ihre Rechte</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Sie haben gegenüber uns jederzeit folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:
          </p>
          <ul className="list-disc list-inside text-[#4a5568] text-base space-y-1 mb-4 pl-2">
            <li>Auskunft (Art. 15 DSGVO)</li>
            <li>Berichtigung (Art. 16 DSGVO)</li>
            <li>Löschung (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
          </ul>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            <strong className="text-[#0e1f33]">Widerspruchsrecht:</strong> Soweit wir Daten auf Grundlage berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).
          </p>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Für alle Anliegen genügt eine formlose Nachricht an die oben genannten Kontaktdaten.
          </p>
          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">8. Beschwerderecht</h2>
          <p className="text-[#4a5568] text-base leading-relaxed">
            Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Für uns
            zuständig ist die Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen, Kavalleriestraße 2-4, 40213 Düsseldorf,{" "}
            <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className="text-[#e8621a] hover:underline">
              www.ldi.nrw.de
            </a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
