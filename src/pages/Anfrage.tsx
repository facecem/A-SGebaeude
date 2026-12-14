import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useSeo } from "@/hooks/useSeo";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import { submitForm } from "@/lib/submitForm";
import { PageHero, fieldInput, fieldLabel, img } from "@/components/site";

export default function Anfrage() {
  useSeo({
    title: "Anfrage stellen – Kostenlose Erstberatung",
    description: "Stellen Sie unverbindlich Ihre Anfrage für Heizung, Sanitär oder Wärmepumpe. Kostenlose Erstberatung, schnelle Rückmeldung.",
    path: "/anfrage",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({
    vorname: "", nachname: "", email: "", telefon: "",
    leistung: "", betreff: "", nachricht: "", datenschutz: false, website: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    const result = await submitForm({ ...form, form_type: "anfrage" });
    setSending(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      setError(true);
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Kostenlos & unverbindlich"
        title="Anfrage stellen"
        text="Wir melden uns innerhalb von 24 Stunden persönlich bei Ihnen zurück."
        photo="photo-1667491295131-c6ccecd35f65"
        small
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[380px_1fr]">
        {/* SIDEBAR */}
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative overflow-hidden bg-[#0e1f33] px-8 py-14 lg:my-16"
        >
          <img src={img("photo-1749532125405-70950966b0e5", 800)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
          <div className="relative">
          <span className="block font-serif text-lg uppercase tracking-[0.3em] text-[#f07840] mb-2">
            Kontaktdaten
          </span>
          <h2 className="text-4xl text-white mb-2">Wir sind für Sie da</h2>
          <p className="text-white/50 font-light text-sm mb-10">
            Rufen Sie uns an oder senden Sie uns eine Nachricht.
          </p>

          <div className="space-y-7">
            {[
              { Icon: Phone, label: "+49 176 3044 75 14", sub: "Mo–Fr 07:30–17:00 Uhr" },
              { Icon: Mail, label: null, sub: "Antwort innerhalb 24h" },
              { Icon: MapPin, label: "Herzogenrath · Köln", sub: "Servicegebiet: Aachen, Düren, Heinsberg, Köln, Mönchengladbach" },
              { Icon: Clock, label: "24/7 Notdienst", sub: "Heizungsausfall oder Rohrbruch?" },
            ].map(({ Icon, label, sub }, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-[#e8621a]/20 border border-[#e8621a]/30">
                  <Icon className="h-4 w-4 text-[#e8621a]" />
                </div>
                <div>
                  {label ? (
                    <strong className="block text-white text-base font-semibold">{label}</strong>
                  ) : (
                    <ObfuscatedEmail user="anfrage" domain="as-versorgung.de" className="block text-white text-base font-semibold" />
                  )}
                  <span className="text-white/60 text-sm">{sub}</span>
                </div>
              </div>
            ))}
          </div>
          </div>
        </motion.aside>

        {/* FORM */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white px-5 sm:px-8 lg:px-14 py-14 lg:py-16"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-20"
            >
              <CheckCircle className="h-16 w-16 text-[#e8621a] mb-6" />
              <h3 className="text-[#0e1f33] text-5xl mb-4">Vielen Dank!</h3>
              <p className="text-[#4a5568] font-light max-w-md">
                Ihre Anfrage wurde erfolgreich gesendet. Wir melden uns innerhalb von 24 Stunden
                persönlich bei Ihnen zurück.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} data-testid="form-anfrage">
              <h3 className="text-[#0e1f33] text-5xl mb-8">Ihre Anfrage</h3>

              {/* Honeypot: hidden from real users, bots tend to fill every field */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="absolute w-0 h-0 opacity-0 -z-10"
                aria-hidden="true"
              />

              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 mb-5">
                  <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Beim Senden ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder rufen
                    Sie uns direkt an.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div className="flex flex-col gap-1.5">
                  <label className={fieldLabel}>
                    Vorname *
                  </label>
                  <input
                    required
                    value={form.vorname}
                    onChange={(e) => setForm({ ...form, vorname: e.target.value })}
                    data-testid="input-vorname"
                    className={fieldInput}
                    placeholder="Max"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={fieldLabel}>
                    Nachname *
                  </label>
                  <input
                    required
                    value={form.nachname}
                    onChange={(e) => setForm({ ...form, nachname: e.target.value })}
                    data-testid="input-nachname"
                    className={fieldInput}
                    placeholder="Mustermann"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={fieldLabel}>
                    E-Mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    data-testid="input-email"
                    className={fieldInput}
                    placeholder="max@beispiel.de"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={fieldLabel}>
                    Telefon
                  </label>
                  <input
                    value={form.telefon}
                    onChange={(e) => setForm({ ...form, telefon: e.target.value })}
                    data-testid="input-telefon"
                    className={fieldInput}
                    placeholder="+49 ..."
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mb-5">
                <label className={fieldLabel}>
                  Gewünschte Leistung
                </label>
                <select
                  value={form.leistung}
                  onChange={(e) => setForm({ ...form, leistung: e.target.value })}
                  data-testid="select-leistung"
                  className={fieldInput}
                >
                  <option value="">Bitte wählen …</option>
                  <option value="heizungsanlage">Heizungsanlage</option>
                  <option value="waermepumpe">Wärmepumpe</option>
                  <option value="badsanierung">Badsanierung</option>
                  <option value="sanitaer">Sanitär</option>
                  <option value="wartung">Wartung</option>
                  <option value="energieeffizienz">Energieeffizienz</option>
                  <option value="lueftung-klima">Lüftung / Klima</option>
                  <option value="notdienst">Notdienst</option>
                  <option value="sonstiges">Sonstiges</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5 mb-5">
                <label className={fieldLabel}>
                  Betreff
                </label>
                <input
                  value={form.betreff}
                  onChange={(e) => setForm({ ...form, betreff: e.target.value })}
                  data-testid="input-betreff"
                  className={fieldInput}
                  placeholder="Kurze Zusammenfassung Ihres Anliegens"
                />
              </div>

              <div className="flex flex-col gap-1.5 mb-7">
                <label className={fieldLabel}>
                  Nachricht *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.nachricht}
                  onChange={(e) => setForm({ ...form, nachricht: e.target.value })}
                  data-testid="textarea-nachricht"
                  className={`${fieldInput} resize-y`}
                  placeholder="Beschreiben Sie Ihr Anliegen ..."
                />
              </div>

              <div className="flex items-start gap-3 mb-7">
                <input
                  type="checkbox"
                  required
                  checked={form.datenschutz}
                  onChange={(e) => setForm({ ...form, datenschutz: e.target.checked })}
                  data-testid="checkbox-datenschutz"
                  className="mt-1 w-5 h-5 accent-[#e8621a]"
                />
                <span className="text-sm text-[#4a5568]">
                  Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                  <a href="/datenschutz" className="text-[#e8621a] hover:underline">
                    Datenschutzerklärung
                  </a>{" "}
                  zu. *
                </span>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <span className="text-sm text-[#4a5568]">* Pflichtfelder</span>
                <button
                  type="submit"
                  disabled={sending}
                  data-testid="button-submit-anfrage"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-[#e8621a] hover:bg-[#f07840] disabled:opacity-60 disabled:cursor-not-allowed text-white font-serif text-xl font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {sending ? "Wird gesendet …" : "Anfrage senden"}
                  {!sending && <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
