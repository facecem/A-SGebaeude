import { motion } from "framer-motion";
import { useSeo } from "@/hooks/useSeo";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import { PageHero } from "@/components/site";

export default function Impressum() {
  useSeo({
    title: "Impressum",
    description: "Impressum der AS Gebäudetechnik GmbH gemäß § 5 DDG.",
    path: "/impressum",
  });

  return (
    <div className="bg-white">
      <PageHero eyebrow="Rechtliches" title="Impressum" text="Angaben gemäß § 5 DDG" small />
      <div className="max-w-3xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">Unternehmensangaben</h2>
          <p className="text-[#4a5568] text-base mb-2">AS Gebäudetechnik GmbH</p>
          <p className="text-[#4a5568] text-base mb-2">Geschäftsführer: Abdoul R. Shawisch</p>
          <p className="text-[#4a5568] text-base mb-1">Standort Herzogenrath:</p>
          <p className="text-[#4a5568] text-base mb-2">Eurode-Park 1-4, 52134 Herzogenrath</p>
          <p className="text-[#4a5568] text-base mb-1">Standort Köln:</p>
          <p className="text-[#4a5568] text-base mb-2">Im Mediapark 8, 50670 Köln</p>

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">Kontakt</h2>
          <p className="text-[#4a5568] text-base mb-2">Telefon: +49 176 3044 75 14</p>
          <p className="text-[#4a5568] text-base mb-2 flex gap-1">
            E-Mail: <ObfuscatedEmail user="anfrage" domain="as-versorgung.de" />
          </p>

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">Handelsregister</h2>
          <p className="text-[#4a5568] text-base mb-2">Registergericht: Amtsgericht Aachen</p>
          <p className="text-[#4a5568] text-base mb-2">Registernummer: HRB 28063</p>

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">Umsatzsteuer-ID</h2>
          <p className="text-[#4a5568] text-base mb-2">
            Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE451863490
          </p>

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">Verantwortlich für den Inhalt</h2>
          <p className="text-[#4a5568] text-base mb-2">Abdoul R. Shawisch</p>
          <p className="text-[#4a5568] text-base mb-2">Eurode-Park 1-4, 52134 Herzogenrath</p>

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">Haftungsausschluss</h2>
          <p className="text-[#4a5568] text-base leading-relaxed mb-3">
            Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die
            Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr
            übernehmen.
          </p>

          <h2 className="text-[#0e1f33] text-3xl mt-12 mb-4">Urheberrecht</h2>
          <p className="text-[#4a5568] text-base leading-relaxed">
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf dieser Website
            unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung
            und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
            schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
