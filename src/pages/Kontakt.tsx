import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Map as MapIcon } from "lucide-react";
import { useSeo } from "@/hooks/useSeo";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import { submitForm } from "@/lib/submitForm";
import { Eyebrow, PageHero, fieldInput, fieldLabel, reveal } from "@/components/site";

const hours = [
  { day: "Montag–Freitag", time: "07:30 – 17:00 Uhr" },
  { day: "Wochenende / Feiertag", time: "Notdienst 24/7" },
];

const sites = [
  {
    name: "Herzogenrath",
    address: "Eurode-Park 1-4, 52134 Herzogenrath",
    map: "https://www.openstreetmap.org/export/embed.html?bbox=6.0867%2C50.8694%2C6.1067%2C50.8794&layer=mapnik&marker=50.8744%2C6.0967",
    testid: "map-herzogenrath",
  },
  {
    name: "Köln",
    address: "Im Mediapark 8, 50670 Köln",
    map: "https://www.openstreetmap.org/export/embed.html?bbox=6.9418%2C50.9576%2C6.9618%2C50.9676&layer=mapnik&marker=50.9626%2C6.9518",
    testid: "map-koeln",
  },
];

/** The map only loads (and only then contacts openstreetmap.org) after a click. */
function ClickMap({ title, src, testid }: { title: string; src: string; testid: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative h-56 bg-[#e8ecf1] overflow-hidden" data-testid={testid}>
      {on ? (
        <iframe title={title} src={src} className="w-full h-full border-0" loading="lazy" />
      ) : (
        <button
          onClick={() => setOn(true)}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6 cursor-pointer hover:bg-[#dde3ea] transition-colors"
        >
          <MapIcon className="h-7 w-7 text-[#e8621a]" />
          <span className="font-serif text-xl font-semibold uppercase tracking-wider text-[#0e1f33]">Karte laden</span>
          <span className="text-xs text-[#4a5568] max-w-xs">
            Dabei werden Daten an OpenStreetMap übertragen.
          </span>
        </button>
      )}
    </div>
  );
}

export default function Kontakt() {
  useSeo({
    title: "Kontakt – Herzogenrath & Köln",
    description: "Kontaktieren Sie AS Gebäudetechnik GmbH: Telefon, E-Mail oder Kontaktformular. Standorte in Herzogenrath und Köln, 24/7-Notdienst.",
    path: "/kontakt",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", nachricht: "", website: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    const result = await submitForm({ ...form, form_type: "kontakt" });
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
        eyebrow="Wir freuen uns auf Sie"
        title="Kontakt"
        text="Sprechen Sie uns direkt an – wir sind für Sie da."
        photo="photo-1781344334947-60c704bafd51"
      />

      {/* QUICK CONTACT TILES */}
      <section className="px-5 lg:px-8 -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-4">
          <a
            href="tel:+4917630447514"
            data-testid="link-kontakt-direkter-anruf"
            className="group bg-[#e8621a] hover:bg-[#f07840] text-white p-7 flex items-center gap-5 transition-colors"
          >
            <Phone className="h-8 w-8 shrink-0" />
            <span>
              <strong className="block font-serif text-3xl uppercase">0176 3044 75 14</strong>
              <span className="text-sm text-white/85">Anrufen · Notdienst 24/7</span>
            </span>
          </a>
          <div className="bg-[#0e1f33] text-white p-7 flex items-center gap-5" data-testid="link-kontakt-e-mail-senden">
            <Mail className="h-8 w-8 shrink-0 text-[#e8621a]" />
            <span>
              <ObfuscatedEmail user="anfrage" domain="as-versorgung.de" className="block font-serif text-2xl uppercase" />
              <span className="text-sm text-white/70">Antwort innerhalb 24 h</span>
            </span>
          </div>
          <div className="bg-[#0e1f33] text-white p-7 flex items-center gap-5">
            <Clock className="h-8 w-8 shrink-0 text-[#e8621a]" />
            <span className="w-full">
              {hours.map((h) => (
                <span key={h.day} className="flex justify-between gap-4 text-sm py-0.5">
                  <span className="text-white/70">{h.day}</span>
                  <strong className="font-semibold">{h.time}</strong>
                </span>
              ))}
            </span>
          </div>
        </div>
      </section>

      {/* FORM + SITES */}
      <section className="py-20 lg:py-28 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* FORM */}
          <motion.div {...reveal}>
            <Eyebrow>Nachricht</Eyebrow>
            <h2 className="text-[#0e1f33] text-5xl lg:text-6xl mt-2 mb-8">Schreiben Sie uns</h2>

            {submitted ? (
              <div className="bg-[#f4f5f7] p-10 text-center">
                <CheckCircle className="h-14 w-14 text-[#e8621a] mx-auto mb-5" />
                <h3 className="text-[#0e1f33] text-4xl mb-3">Nachricht gesendet!</h3>
                <p className="text-[#4a5568]">Vielen Dank. Wir melden uns so schnell wie möglich bei Ihnen.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} data-testid="form-kontakt" className="space-y-5">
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
                  <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
                    <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <span>
                      Beim Senden ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder rufen
                      Sie uns direkt an.
                    </span>
                  </div>
                )}

                <label className="flex flex-col gap-1.5">
                  <span className={fieldLabel}>Name *</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    data-testid="input-kontakt-name"
                    className={fieldInput}
                    placeholder="Max Mustermann"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className={fieldLabel}>E-Mail *</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    data-testid="input-kontakt-email"
                    className={fieldInput}
                    placeholder="max@beispiel.de"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className={fieldLabel}>Nachricht *</span>
                  <textarea
                    required
                    rows={6}
                    value={form.nachricht}
                    onChange={(e) => setForm({ ...form, nachricht: e.target.value })}
                    data-testid="textarea-kontakt-nachricht"
                    className={`${fieldInput} resize-y`}
                    placeholder="Wie können wir Ihnen helfen?"
                  />
                </label>
                <button
                  type="submit"
                  disabled={sending}
                  data-testid="button-submit-kontakt"
                  className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#e8621a] hover:bg-[#f07840] disabled:opacity-60 disabled:cursor-not-allowed text-white font-serif text-xl font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {sending ? "Wird gesendet …" : "Senden"}
                  {!sending && <Send className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />}
                </button>
              </form>
            )}
          </motion.div>

          {/* SITES */}
          <motion.div {...reveal} className="space-y-8">
            <div>
              <Eyebrow>Standorte</Eyebrow>
              <h2 className="text-[#0e1f33] text-5xl lg:text-6xl mt-2">So finden Sie uns</h2>
            </div>
            {sites.map((s) => (
              <div key={s.name}>
                <div className="flex items-start gap-3 mb-3">
                  <MapPin className="h-6 w-6 text-[#e8621a] shrink-0 mt-1" />
                  <div>
                    <strong className="block font-serif text-3xl uppercase text-[#0e1f33]">{s.name}</strong>
                    <span className="text-[#4a5568]">{s.address}</span>
                  </div>
                </div>
                <ClickMap title={`Karte: Standort ${s.name}`} src={s.map} testid={s.testid} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
