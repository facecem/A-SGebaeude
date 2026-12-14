import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useSeo } from "@/hooks/useSeo";
import { CtaBand, Eyebrow, PageHero, PrimaryButton, img, reveal, useNav } from "@/components/site";
import vaillantLogo from "@/assets/brands/vaillant.svg";
import viessmannLogo from "@/assets/brands/viessmann.svg";
import buderusLogo from "@/assets/brands/buderus.svg";
import boschLogo from "@/assets/brands/bosch.svg";
import stiebelEltronLogo from "@/assets/brands/stiebel-eltron.svg";

const benefits = [
  {
    title: "Energieeffizient",
    desc: "Wärmepumpen nutzen Umweltwärme aus Luft oder Erdreich und reduzieren so den Verbrauch fossiler Energieträger deutlich.",
    photo: "photo-1700124113583-81aa99ea2aa2",
  },
  {
    title: "Förderung",
    desc: "Für den Einbau gibt es staatliche Förderprogramme. Wir beraten Sie zu den aktuell passenden Möglichkeiten und unterstützen beim Antrag.",
    photo: "photo-1667491295131-c6ccecd35f65",
  },
  {
    title: "Eigene Monteure",
    desc: "Planung, Installation und Inbetriebnahme durch unsere eigenen Monteure – ohne Subunternehmer, alles aus einer Hand.",
    photo: "photo-1749532125405-70950966b0e5",
  },
];

const types = [
  {
    title: "Luft-Wasser-Wärmepumpe",
    desc: "Die unkomplizierteste Lösung für Neubau und Sanierung – nutzt die Außenluft als Wärmequelle, geringer Erschließungsaufwand.",
    photo: "photo-1776860150250-757406c52438",
  },
  {
    title: "Erdwärmepumpe (Sole-Wasser)",
    desc: "Nutzt die konstante Temperatur im Erdreich über Erdsonden oder Flächenkollektoren – besonders effizient im Jahresverlauf.",
    photo: "photo-1538474705339-e87de81450e8",
  },
];

const steps = [
  { n: "01", title: "Beratung vor Ort", text: "Wir prüfen Gebäude, Heizkörper und Platz für das Außengerät." },
  { n: "02", title: "Planung & Förderung", text: "Passende Anlage, transparentes Angebot, Beratung zur Förderung." },
  { n: "03", title: "Einbau", text: "Montage durch eigene Monteure – sauber und termingerecht." },
  { n: "04", title: "Inbetriebnahme", text: "Einstellung, Einweisung und auf Wunsch Wartungsvertrag." },
];

const brands = [
  { name: "Vaillant", logo: vaillantLogo },
  { name: "Viessmann", logo: viessmannLogo },
  { name: "Buderus", logo: buderusLogo },
  { name: "Bosch", logo: boschLogo },
  { name: "Stiebel Eltron", logo: stiebelEltronLogo },
];

export default function Waermepumpen() {
  useSeo({
    title: "Wärmepumpen – Beratung, Planung & Installation",
    description: "Wärmepumpen von Vaillant, Viessmann, Buderus, Bosch und Stiebel Eltron – Beratung, Planung und Installation durch eigene Monteure in Herzogenrath, Aachen und Köln.",
    path: "/waermepumpen",
  });
  const nav = useNav();

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Zukunftssichere Heiztechnik"
        title="Wärmepumpen"
        text="Beratung, Planung und Installation aus einer Hand – mit Markengeräten führender Hersteller."
        photo="photo-1776860150305-108ed577d7d4"
        video={["waermepumpe"]}
      />

      {/* INTRO */}
      <section className="py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div {...reveal} className="relative h-[320px] lg:h-[520px] overflow-hidden">
            <img
              src={img("photo-1776860150305-108ed577d7d4", 1200)}
              alt="Luft-Wasser-Wärmepumpe vor einem Einfamilienhaus"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
          <motion.div {...reveal}>
            <Eyebrow>Die Heizung der Zukunft</Eyebrow>
            <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2 mb-6">Neubau oder Bestand</h2>
            <p className="text-[#4a5568] text-lg leading-relaxed mb-8">
              Wärmepumpen sind eine effiziente und zukunftssichere Alternative zu Gas- und
              Ölheizungen. Wir beraten Sie persönlich, prüfen die Gegebenheiten vor Ort und
              übernehmen Planung, Installation und Inbetriebnahme – mit unseren eigenen Monteuren.
            </p>
            <ul className="space-y-3 mb-10">
              {["Kostenlose Erstberatung", "Beratung zu Fördermöglichkeiten", "Wartung und Service nach dem Einbau"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[#0e1f33]">
                  <span className="w-6 h-6 flex items-center justify-center bg-[#e8621a] text-white shrink-0">
                    <Check className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <PrimaryButton onClick={() => nav("/anfrage")}>Beratung anfragen</PrimaryButton>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS: photo cards */}
      <section className="bg-[#f4f5f7] py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="mb-12">
            <Eyebrow>Ihre Vorteile</Eyebrow>
            <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2">Warum Wärmepumpe?</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <motion.article
                key={b.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.1 }}
                className="bg-white"
              >
                <div className="h-56 overflow-hidden">
                  <img src={img(b.photo, 800)} alt="" loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-7 border-t-4 border-[#e8621a]">
                  <h3 className="text-[#0e1f33] text-3xl mb-3">{b.title}</h3>
                  <p className="text-[#4a5568] leading-relaxed">{b.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* TYPES: large photo tiles */}
      <section className="py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="mb-12">
            <Eyebrow>Welcher Typ passt?</Eyebrow>
            <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2">Wärmepumpen-Arten</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5">
            {types.map((t, i) => (
              <motion.article
                key={t.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.1 }}
                className="group relative h-[420px] overflow-hidden"
              >
                <img
                  src={img(t.photo, 1000)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f33] via-[#0e1f33]/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h3 className="text-white text-4xl mb-3">{t.title}</h3>
                  <p className="text-white/85 max-w-md">{t.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="bg-[#0e1f33] text-white py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="mb-14">
            <Eyebrow light>So läuft's</Eyebrow>
            <h2 className="text-5xl lg:text-7xl mt-2">Ihr Weg zur Wärmepumpe</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.1 }}
                className="bg-[#0e1f33] p-8 lg:p-10"
              >
                <span className="block font-serif text-7xl font-bold text-[#e8621a] leading-none mb-6">{s.n}</span>
                <h3 className="text-3xl mb-3">{s.title}</h3>
                <p className="text-white/70 leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-16 px-5 lg:px-8 border-b border-[#e2e6ea]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="text-center mb-10">
            <Eyebrow>Markenqualität</Eyebrow>
            <h2 className="text-[#0e1f33] text-4xl lg:text-5xl mt-2">Wir setzen auf bekannte Hersteller</h2>
          </motion.div>
          <div className="flex flex-wrap justify-center items-center gap-x-14 gap-y-8">
            {brands.map(({ name, logo }) => (
              <img
                key={name}
                src={logo}
                alt={name}
                data-testid={`badge-brand-${name.toLowerCase().replace(/\s/g, "-")}`}
                className="h-8 lg:h-10 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition"
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Interesse an einer<br /><span className="text-[#e8621a]">Wärmepumpe?</span></>}
        text="Wir beraten Sie kostenlos und unverbindlich zu den Möglichkeiten für Ihr Gebäude."
        photo="photo-1776860150250-757406c52438"
      />
    </div>
  );
}
