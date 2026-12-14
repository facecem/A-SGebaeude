import { motion } from "framer-motion";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { useSeo } from "@/hooks/useSeo";
import { CtaBand, Eyebrow, PageHero, PrimaryButton, img, reveal, useNav } from "@/components/site";

const values = [
  { n: "01", title: "Zuverlässigkeit", desc: "Wir halten, was wir versprechen. Pünktlich, sauber und termingerecht." },
  { n: "02", title: "Qualität", desc: "Nur geprüfte Materialien, nach aktuellen Normen und Herstellervorgaben." },
  { n: "03", title: "Transparenz", desc: "Kein Kleingedrucktes: klare Angebote, faire Preise, keine versteckten Kosten." },
  { n: "04", title: "Kundennähe", desc: "Direkte Ansprechpartner statt anonymer Hotline – persönlich und verbindlich." },
];

const towns = [
  "Herzogenrath", "Aachen", "Würselen", "Alsdorf", "Baesweiler", "Eschweiler",
  "Stolberg", "Düren", "Heinsberg", "Köln", "Mönchengladbach",
];

/* Fotos z. B. nach public/team/ legen und als photo: "/team/abdoul.jpg" eintragen. Ohne Foto erscheinen Initialen. */
const team: { name: string; role: string; photo?: string }[] = [
  { role: "Geschäftsführer", name: "Abdoul R. Shawisch" },
];

const initials = (name: string) =>
  name.split(" ").filter((w) => !w.endsWith(".")).map((w) => w[0]).slice(0, 2).join("");

function Portrait({ name, photo, className = "" }: { name: string; photo?: string; className?: string }) {
  return photo ? (
    <img src={photo} alt={name} loading="lazy" className={`object-cover ${className}`} />
  ) : (
    <div className={`relative overflow-hidden bg-[#0e1f33] flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(135deg,#fff_0_2px,transparent_2px_14px)]" />
      <span className="relative font-serif text-8xl lg:text-9xl font-bold text-[#e8621a]">{initials(name)}</span>
    </div>
  );
}

export default function Ueber() {
  useSeo({
    title: "Über uns – Ihr Gebäudetechnik-Fachbetrieb",
    description: "AS Gebäudetechnik GmbH: gegründet 2024, Standorte in Herzogenrath und Köln. Eigene Monteure, persönliche Betreuung, moderne Lösungen für Heizung und Sanitär.",
    path: "/ueber",
  });
  const nav = useNav();

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Unser Unternehmen"
        title="Über uns"
        text="Qualität, Verlässlichkeit und Leidenschaft für Gebäudetechnik – das ist AS."
        photo="photo-1749532125405-70950966b0e5"
      />

      {/* INTRO */}
      <section className="py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div {...reveal} className="relative">
            <div className="relative h-[340px] lg:h-[560px] overflow-hidden">
              <img
                src={img("photo-1558618666-fcd25c85cd64", 1200)}
                alt="Monteur bei der Arbeit an einer Heizungsanlage"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-6 lg:-right-6 bg-[#e8621a] text-white px-8 py-6">
              <strong className="block font-serif text-6xl font-bold leading-none">2024</strong>
              <span className="text-xs uppercase tracking-[0.2em] text-white/85">gegründet</span>
            </div>
          </motion.div>

          <motion.div {...reveal} className="pt-6 lg:pt-0">
            <Eyebrow>Unsere Geschichte</Eyebrow>
            <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2 mb-6">Jung. Regional. Verlässlich.</h2>
            <p className="text-[#4a5568] text-lg leading-relaxed mb-4">
              Die AS Gebäudetechnik GmbH wurde 2024 gegründet und ist beim Amtsgericht Aachen
              im Handelsregister eingetragen. Mit Standorten in Herzogenrath und Köln sind wir
              in der ganzen Region für Sie unterwegs.
            </p>
            <p className="text-[#4a5568] text-lg leading-relaxed mb-8">
              Wir setzen auf eigene Monteure statt Subunternehmer, kurze Wege und persönliche
              Betreuung – damit Sie immer einen direkten Ansprechpartner haben.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 mb-10">
              {["Alles aus einer Hand", "Eigene Monteure", "Moderne, effiziente Technik", "24/7 Notdienst"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[#0e1f33]">
                  <span className="w-6 h-6 flex items-center justify-center bg-[#e8621a] text-white shrink-0">
                    <Check className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <PrimaryButton onClick={() => nav("/anfrage")}>Kontakt aufnehmen</PrimaryButton>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#f4f5f7] py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="mb-14">
            <Eyebrow>Was uns antreibt</Eyebrow>
            <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2">Unsere Werte</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0e1f33]/10">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.1 }}
                className="bg-[#f4f5f7] p-8 lg:p-10"
                data-testid={`card-value-${v.title.toLowerCase()}`}
              >
                <span className="block font-serif text-7xl font-bold text-[#e8621a] leading-none mb-6">{v.n}</span>
                <h3 className="text-[#0e1f33] text-3xl mb-3">{v.title}</h3>
                <p className="text-[#4a5568] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REGION */}
      <section className="relative overflow-hidden bg-[#0e1f33] text-white py-24 lg:py-32 px-5 lg:px-8">
        <img
          src={img("photo-1700124113583-81aa99ea2aa2", 1600)}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
          <motion.div {...reveal}>
            <Eyebrow light>Einsatzgebiet</Eyebrow>
            <h2 className="text-5xl lg:text-7xl mt-2 mb-6">Bei Ihnen in der Nähe</h2>
            <div className="space-y-4 text-white/80">
              <p className="flex gap-3"><MapPin className="h-5 w-5 text-[#e8621a] shrink-0 mt-0.5" /> Eurode-Park 1-4, 52134 Herzogenrath</p>
              <p className="flex gap-3"><MapPin className="h-5 w-5 text-[#e8621a] shrink-0 mt-0.5" /> Im Mediapark 8, 50670 Köln</p>
            </div>
          </motion.div>
          <motion.ul {...reveal} className="flex flex-wrap gap-3">
            {towns.map((t) => (
              <li
                key={t}
                className="px-5 py-3 border border-white/20 bg-white/5 font-serif text-2xl font-semibold uppercase tracking-wide"
              >
                {t}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24 lg:py-32 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...reveal} className="mb-12">
            <Eyebrow>Ihr Ansprechpartner</Eyebrow>
            <h2 className="text-[#0e1f33] text-5xl lg:text-7xl mt-2">{team.length > 1 ? "Das Team" : "Persönlich für Sie da"}</h2>
          </motion.div>

          <motion.div {...reveal} className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] bg-[#f4f5f7]" data-testid="card-team-lead">
            <Portrait name={team[0].name} photo={team[0].photo} className="w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px]" />
            <div className="p-8 lg:p-14 flex flex-col justify-center">
              <span className="font-serif text-lg uppercase tracking-[0.3em] text-[#e8621a]">{team[0].role}</span>
              <strong className="block font-serif text-4xl lg:text-6xl uppercase text-[#0e1f33] mt-2 mb-5">{team[0].name}</strong>
              <p className="text-[#4a5568] text-lg leading-relaxed mb-8 max-w-xl">
                Bei uns sprechen Sie direkt mit dem Chef – von der ersten Beratung bis zur Übergabe.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+4917630447514"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#e8621a] hover:bg-[#f07840] text-white font-serif text-lg font-semibold uppercase tracking-wider transition-colors"
                >
                  <Phone className="h-5 w-5" /> 0176 3044 75 14
                </a>
                <button
                  onClick={() => nav("/kontakt")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-[#0e1f33] text-[#0e1f33] hover:bg-[#0e1f33] hover:text-white font-serif text-lg font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Mail className="h-5 w-5" /> Nachricht schreiben
                </button>
              </div>
            </div>
          </motion.div>

          {team.length > 1 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
              {team.slice(1).map((p) => (
                <motion.figure key={p.name} {...reveal}>
                  <Portrait name={p.name} photo={p.photo} className="w-full aspect-[4/5]" />
                  <figcaption className="pt-5">
                    <strong className="block font-serif text-3xl uppercase text-[#0e1f33]">{p.name}</strong>
                    <span className="text-[#4a5568]">{p.role}</span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title={<>Lernen wir uns<br /><span className="text-[#e8621a]">kennen.</span></>}
        text="Kostenlose Erstberatung – persönlich, direkt und unverbindlich."
      />
    </div>
  );
}
