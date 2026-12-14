import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, MapPin, Check } from "lucide-react";
import { BgVideo, img, reveal, VIDEOS } from "@/components/site";
import { useSeo } from "@/hooks/useSeo";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import vaillantLogo from "@/assets/brands/vaillant.svg";
import viessmannLogo from "@/assets/brands/viessmann.svg";
import buderusLogo from "@/assets/brands/buderus.svg";
import boschLogo from "@/assets/brands/bosch.svg";
import stiebelEltronLogo from "@/assets/brands/stiebel-eltron.svg";

const VIDEO_BAD = VIDEOS.badewanne;

const HERO_VIDEOS = [VIDEOS.dusche, VIDEOS.thermostat, VIDEOS.bad];

/* Echte Referenzfotos von AS (z. B. in public/projekte/ ablegen). Leer = Bereich ausgeblendet.
   Beispiel: { src: "/projekte/bad-herzogenrath.jpg", what: "Badsanierung", where: "Herzogenrath" } */
const PROJEKTE: { src: string; what: string; where: string }[] = [];

const services = [
  { title: "Heizungsanlagen", text: "Gas, Öl, Hybrid – Neuanlage, Austausch und Reparatur.", photo: "photo-1764677367365-d56787922d83", href: "/leistungen", wide: true },
  { title: "Wärmepumpen", text: "Planung, Einbau und Förderberatung.", photo: "photo-1700124113583-81aa99ea2aa2", href: "/waermepumpen" },
  { title: "Bad & Sanitär", text: "Vom Rohrbruch bis zum neuen Bad.", photo: "photo-1631889993959-41b4e9c6e3c5", href: "/leistungen" },
  { title: "Wartung", text: "Jährlicher Check, weniger Ausfälle.", photo: "photo-1518276779712-dfdcb9daa7a1", href: "/leistungen" },
  { title: "Fußbodenheizung", text: "Behagliche Wärme, niedrige Vorlauftemperatur.", photo: "photo-1667491295131-c6ccecd35f65", href: "/leistungen" },
  { title: "Lüftung & Klima", text: "Frische Luft mit Wärmerückgewinnung.", photo: "photo-1615309662243-70f6df917b59", href: "/leistungen" },
  { title: "Notdienst 24/7", text: "Heizung aus? Rohr geplatzt? Wir kommen.", photo: "photo-1558618666-fcd25c85cd64", href: "tel:+4917630447514", wide: true, urgent: true },
];

const steps = [
  { n: "01", title: "Anfrage", text: "Online oder per Telefon – Sie schildern kurz Ihr Vorhaben." },
  { n: "02", title: "Termin vor Ort", text: "Wir schauen uns alles an und beraten Sie ehrlich." },
  { n: "03", title: "Festpreis", text: "Sie erhalten ein transparentes Angebot ohne Überraschungen." },
  { n: "04", title: "Umsetzung", text: "Eigene Monteure, saubere Baustelle, pünktliche Übergabe." },
];

const brands = [
  { src: vaillantLogo, name: "Vaillant" },
  { src: viessmannLogo, name: "Viessmann" },
  { src: buderusLogo, name: "Buderus" },
  { src: boschLogo, name: "Bosch" },
  { src: stiebelEltronLogo, name: "Stiebel Eltron" },
];

export default function Home() {
  useSeo({
    title: "Heizung, Sanitär & Wärmepumpen in Herzogenrath & Köln",
    description: "Ihr Fachbetrieb für Heizung, Sanitär und Wärmepumpen in Herzogenrath, Aachen, Köln und Umgebung. Eigene Monteure, 24/7-Notdienst, kostenlose Erstberatung.",
    path: "/",
  });
  const [, setLocation] = useLocation();
  const navigate = (href: string) => {
    if (href.startsWith("tel:")) {
      window.location.href = href;
      return;
    }
    setLocation(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-white">
      {/* ── HERO: Vollbild-Video ───────────────────────────── */}
      <section className="relative h-[100svh] min-h-[620px] flex items-end overflow-hidden bg-[#0e1f33]">
        <BgVideo srcs={HERO_VIDEOS} poster={img("photo-1631889993959-41b4e9c6e3c5", 1600)} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f33] via-[#0e1f33]/55 to-[#0e1f33]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1f33]/80 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 pb-20 lg:pb-28 w-full">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif text-base sm:text-lg lg:text-xl uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#f07840] mb-4"
          >
            Herzogenrath · Aachen · Köln
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white text-[15vw] sm:text-7xl lg:text-[8.5rem] leading-[0.88] mb-8"
          >
            Wärme.<br />
            Wasser.<br />
            <span className="text-[#e8621a]">Aus einer Hand.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-3 sm:items-center"
          >
            <button
              onClick={() => navigate("/anfrage")}
              data-testid="button-hero-anfrage"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#e8621a] hover:bg-[#f07840] text-white font-serif text-xl font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Kostenlos anfragen
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="tel:+4917630447514"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white/60 hover:bg-white hover:text-[#0e1f33] text-white font-serif text-xl font-semibold uppercase tracking-wider transition-colors"
            >
              <Phone className="h-5 w-5" /> Notdienst 24/7
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── FAKTEN-LEISTE ──────────────────────────────────── */}
      <section className="bg-[#e8621a] text-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/20">
          {[
            ["24/7", "Notdienst"],
            ["2", "Standorte"],
            ["Eigene", "Monteure"],
            ["Festpreis", "Angebot"],
          ].map(([big, small]) => (
            <div key={small} className="py-7 px-4 lg:px-8 text-center lg:text-left">
              <strong className="block font-serif text-4xl lg:text-5xl font-bold uppercase leading-none">{big}</strong>
              <span className="text-xs uppercase tracking-[0.2em] text-white/80">{small}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── LEISTUNGEN: Bildkacheln statt Icons ────────────── */}
      <section className="py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#e8621a]">Leistungen</span>
              <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2">Alles rund ums Haus</h2>
            </div>
            <button
              onClick={() => navigate("/leistungen")}
              className="group inline-flex items-center gap-2 text-[#0e1f33] font-serif text-xl font-semibold uppercase tracking-wider hover:text-[#e8621a] transition-colors cursor-pointer self-start lg:self-auto"
            >
              Alle Leistungen <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <motion.button
                key={s.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
                onClick={() => navigate(s.href)}
                data-testid={`card-service-${s.title.toLowerCase().replace(/[^a-zäöü0-9]+/g, "-")}`}
                className={`group relative h-[340px] lg:h-[380px] overflow-hidden text-left cursor-pointer ${
                  s.wide ? "lg:col-span-2" : ""
                }`}
              >
                <img
                  src={img(s.photo, s.wide ? 1400 : 800)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    s.urgent
                      ? "bg-gradient-to-t from-[#b8470d] via-[#e8621a]/60 to-transparent"
                      : "bg-gradient-to-t from-[#0e1f33] via-[#0e1f33]/40 to-transparent"
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="text-white text-4xl lg:text-5xl mb-2">{s.title}</h3>
                  <p className="text-white/85 text-base max-w-sm">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-white font-serif text-lg font-semibold uppercase tracking-wider">
                    {s.urgent ? "Jetzt anrufen" : "Mehr erfahren"}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
                <span className="absolute top-0 left-0 h-1 w-0 bg-[#e8621a] group-hover:w-full transition-all duration-500" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── WÄRMEPUMPE: Split ──────────────────────────────── */}
      <section className="bg-[#0e1f33] text-white overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative min-h-[360px] lg:min-h-[640px]"
          >
            <img
              src={img("photo-1776860150305-108ed577d7d4", 1400)}
              alt="Moderne Luft-Wasser-Wärmepumpe vor einem Einfamilienhaus"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
          <motion.div {...reveal} className="px-5 lg:px-20 py-20 lg:py-28 flex flex-col justify-center">
            <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#f07840]">Zukunft heizen</span>
            <h2 className="text-5xl lg:text-7xl mt-2 mb-6">Wärmepumpe statt Gaskessel</h2>
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-lg">
              Wir prüfen, ob Ihr Haus bereit ist, planen die passende Anlage und kümmern uns um
              Einbau, Inbetriebnahme und die Beratung zur Förderung.
            </p>
            <ul className="space-y-3 mb-10">
              {["Kostenlose Erstberatung", "Beratung zu Fördermöglichkeiten", "Markengeräte von Vaillant, Viessmann & Co."].map((t) => (
                <li key={t} className="flex items-center gap-3 text-white/90">
                  <span className="w-6 h-6 flex items-center justify-center bg-[#e8621a] shrink-0">
                    <Check className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <button
              onClick={() => navigate("/waermepumpen")}
              className="group self-start inline-flex items-center gap-3 px-8 py-4 bg-[#e8621a] hover:bg-[#f07840] font-serif text-xl font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Mehr zur Wärmepumpe <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── IHR NEUES BAD: Video-Band ──────────────────────── */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-black">
        <BgVideo srcs={[VIDEO_BAD]} poster={img("photo-1631889993959-41b4e9c6e3c5", 1600)} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <motion.div {...reveal} className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 py-24 w-full">
          <div className="max-w-xl">
            <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#f07840]">Badsanierung</span>
            <h2 className="text-white text-6xl lg:text-8xl mt-2 mb-6">Ihr neues Bad</h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Bodengleiche Dusche, barrierefrei oder komplett neu – wir planen mit Ihnen und
              setzen alles um: Sanitär, Heizung, Fliesen-Koordination. Ein Ansprechpartner,
              ein Termin für die Übergabe.
            </p>
            <button
              onClick={() => navigate("/anfrage")}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-white hover:bg-[#e8621a] hover:text-white text-[#0e1f33] font-serif text-xl font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Bad planen lassen <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── ABLAUF ─────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 px-5 lg:px-8 bg-[#f4f5f7]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="mb-14">
            <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#e8621a]">So läuft's</span>
            <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2">In 4 Schritten fertig</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0e1f33]/10">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.1 }}
                className="bg-[#f4f5f7] p-8 lg:p-10"
              >
                <span className="block font-serif text-7xl font-bold text-[#e8621a] leading-none mb-6">{s.n}</span>
                <h3 className="text-[#0e1f33] text-3xl mb-3">{s.title}</h3>
                <p className="text-[#4a5568] leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REFERENZEN (erscheint erst, wenn echte Fotos in PROJEKTE stehen) ── */}
      {PROJEKTE.length > 0 && (
      <section className="py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
            <div>
              <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#e8621a]">Projekte</span>
              <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2">Aus unserer Arbeit</h2>
            </div>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PROJEKTE.slice(0, 4).map(({ src, what, where }, i) => (
              <motion.figure
                key={src}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className={`group relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              >
                <img
                  src={src}
                  alt={`${what} in ${where}`}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    i === 0 ? "h-[300px] lg:h-full" : "h-[220px] lg:h-[260px]"
                  }`}
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <strong className="block font-serif text-2xl uppercase">{what}</strong>
                  <span className="text-sm text-white/75">{where}</span>
                </figcaption>
              </motion.figure>
            ))}
            <motion.div
              {...reveal}
              className="col-span-2 lg:col-span-1 flex flex-col justify-center p-7 bg-[#0e1f33] text-white"
            >
              <h3 className="text-3xl mb-3">Ihr Projekt als Nächstes?</h3>
              <p className="text-white/70 mb-6">Schicken Sie uns ein paar Fotos – wir melden uns mit einer ersten Einschätzung.</p>
              <button
                onClick={() => navigate("/anfrage")}
                className="group self-start inline-flex items-center gap-2 text-[#f07840] font-serif text-xl font-semibold uppercase tracking-wider cursor-pointer"
              >
                Anfrage starten <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {/* ── MARKEN ─────────────────────────────────────────── */}
      <section className="border-y border-[#e2e6ea] py-12 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center lg:justify-between gap-x-12 gap-y-8">
          <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#718096] w-full lg:w-auto text-center">
            Wir arbeiten mit
          </span>
          {brands.map((b) => (
            <img
              key={b.name}
              src={b.src}
              alt={b.name}
              className="h-7 lg:h-8 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition"
            />
          ))}
        </div>
      </section>

      {/* ── KONTAKT-CTA ────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0e1f33] text-white">
        <img
          src={img("photo-1667491295131-c6ccecd35f65", 1600)}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...reveal}>
            <h2 className="text-6xl lg:text-8xl">Sprechen wir<br /><span className="text-[#e8621a]">drüber.</span></h2>
            <p className="text-white/70 text-lg mt-6 max-w-md">
              Kostenlose Erstberatung, Antwort innerhalb von 24 Stunden.
            </p>
          </motion.div>
          <motion.div {...reveal} className="flex flex-col gap-4">
            <a
              href="tel:+4917630447514"
              className="flex items-center gap-5 p-6 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              <Phone className="h-7 w-7 text-[#e8621a] shrink-0" />
              <span>
                <strong className="block font-serif text-3xl uppercase">0176 3044 75 14</strong>
                <span className="text-sm text-white/60">Mo–Fr 07:30–17:00 · Notdienst rund um die Uhr</span>
              </span>
            </a>
            <div className="flex items-center gap-5 p-6 bg-white/5 border border-white/10">
              <Mail className="h-7 w-7 text-[#e8621a] shrink-0" />
              <span>
                <ObfuscatedEmail user="anfrage" domain="as-versorgung.de" className="block font-serif text-2xl uppercase" />
                <span className="text-sm text-white/60">Antwort innerhalb 24 h</span>
              </span>
            </div>
            <div className="flex items-center gap-5 p-6 bg-white/5 border border-white/10">
              <MapPin className="h-7 w-7 text-[#e8621a] shrink-0" />
              <span>
                <strong className="block font-serif text-2xl uppercase">Herzogenrath · Köln</strong>
                <span className="text-sm text-white/60">Aachen, Düren, Heinsberg, Köln und Umgebung</span>
              </span>
            </div>
            <button
              onClick={() => navigate("/anfrage")}
              className="group mt-2 inline-flex items-center justify-center gap-3 px-8 py-5 bg-[#e8621a] hover:bg-[#f07840] font-serif text-2xl font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Anfrage stellen <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
