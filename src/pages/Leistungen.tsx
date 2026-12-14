import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Flame, Droplets, Thermometer, Leaf, Wind, AlertTriangle, ArrowRight, Snowflake } from "lucide-react";

import { CtaBand, PageHero, img } from "@/components/site";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useSeo } from "@/hooks/useSeo";

const services = [
  {
    Icon: Flame,
    id: "heizung",
    photo: "photo-1764677367365-d56787922d83",
    title: "Heizungsanlagen",
    category: "Heizung",
    desc1: "Wir installieren, warten und reparieren alle gängigen Heizungssysteme. Ob veraltete Gasheizung, moderne Wärmepumpe oder Solarthermie – wir finden die passende Lösung für Ihr Gebäude.",
    desc2: "Wir setzen ausschließlich auf bekannte Hersteller wie Vaillant, Viessmann, Buderus, Bosch und Stiebel Eltron.",
    tags: ["Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Pellets"],
  },
  {
    Icon: Snowflake,
    id: "waermepumpe",
    photo: "photo-1700124113583-81aa99ea2aa2",
    title: "Wärmepumpen",
    category: "Wärmepumpe",
    desc1: "Wärmepumpen sind eine zukunftssichere und energieeffiziente Alternative zu fossilen Heizsystemen. Wir beraten, planen und installieren Ihre Wärmepumpe – von der ersten Einschätzung bis zur Inbetriebnahme.",
    desc2: "Wir verbauen ausschließlich Markengeräte von Vaillant, Viessmann, Buderus, Bosch und Stiebel Eltron.",
    tags: ["Luft-Wärmepumpe", "Erdwärmepumpe", "Vaillant", "Viessmann", "Buderus", "Stiebel Eltron"],
  },
  {
    Icon: Droplets,
    id: "sanitaer",
    photo: "photo-1631889993959-41b4e9c6e3c5",
    title: "Sanitär & Rohrleitungen",
    category: "Sanitär",
    desc1: "Komplette Badezimmerinstallationen, Rohrerneuerung, Leckortung und Druckprüfung. Wir arbeiten sauber, schnell und hinterlassen keine Baustellen.",
    desc2: "",
    tags: ["Badsanierung", "Rohrbruch", "Leckortung", "Leitungsbau"],
  },
  {
    Icon: Thermometer,
    id: "wartung",
    photo: "photo-1518276779712-dfdcb9daa7a1",
    title: "Heizungswartung & Wartungsverträge",
    category: "Wartung",
    desc1: "Regelmäßige Wartung verlängert die Lebensdauer Ihrer Anlage, sichert den effizienten Betrieb und senkt langfristig Ihre Energiekosten. Mit einem Wartungsvertrag sind Sie bestens abgesichert.",
    desc2: "",
    tags: ["Jahreswartung", "TÜV-konform", "Wartungsvertrag", "Heizungscheck"],
  },
  {
    Icon: Leaf,
    id: "energie",
    photo: "photo-1667491295131-c6ccecd35f65",
    title: "Energieeffizienz",
    category: "Energie",
    desc1: "Durch gezielte Optimierung Ihrer Anlage lassen sich erhebliche Einsparungen erzielen. Hydraulischer Abgleich, Pumpentausch und moderne Thermostate reduzieren Ihren Verbrauch spürbar.",
    desc2: "",
    tags: ["Hydraulischer Abgleich", "Pumpentausch", "Thermostat", "GEG"],
  },
  {
    Icon: Wind,
    id: "lueftung",
    photo: "photo-1615309662243-70f6df917b59",
    title: "Lüftung & Klima",
    category: "Lüftung",
    desc1: "Kontrollierte Wohnraumlüftung mit Wärmerückgewinnung sorgt für frische Luft bei minimalem Energieverlust. Wir planen, installieren und warten Ihre Lüftungsanlage.",
    desc2: "",
    tags: ["Lüftungsanlage", "Wärmerückgewinnung", "Klimaanlage", "Trinkwasser"],
  },
  {
    Icon: AlertTriangle,
    id: "notdienst",
    photo: "photo-1558618666-fcd25c85cd64",
    title: "Notdienst 24/7",
    category: "Notdienst",
    desc1: "Heizungsausfall mitten im Winter oder Rohrbruch am Wochenende? Unser Notdienst ist rund um die Uhr für Sie erreichbar. Wir reagieren schnell und lösen das Problem.",
    desc2: "",
    tags: ["24/7-Notdienst", "Heizungsausfall", "Rohrbruch", "Soforteinsatz"],
  },
];

function ServiceSection({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const [, setLocation] = useLocation();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      id={service.id}
      className="py-10 lg:py-14 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className={`relative h-[280px] lg:h-[420px] overflow-hidden ${index % 2 ? "lg:order-2" : ""}`}>
          <img
            src={img(service.photo)}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute top-0 left-0 flex items-center gap-2 bg-[#e8621a] text-white px-4 py-2 font-serif text-lg font-semibold uppercase tracking-wider">
            <service.Icon className="h-4 w-4" /> {service.category}
          </span>
        </div>
        <div>
          <h2 className="text-4xl md:text-5xl text-[#0e1f33] mb-5">{service.title}</h2>
          <p className="text-[#4a5568] font-light leading-relaxed mb-3">{service.desc1}</p>
          {service.desc2 && (
            <p className="text-[#4a5568] font-light leading-relaxed mb-4">{service.desc2}</p>
          )}
          <div className="flex flex-wrap gap-2 mt-5">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#e8f0f9] text-[#1a3a5c] px-3 py-1 text-xs font-semibold tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
          {service.id === "waermepumpe" && (
            <button
              onClick={() => { setLocation("/waermepumpen"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              data-testid="link-leistungen-waermepumpen-detail"
              className="group inline-flex items-center gap-2 mt-6 text-[#e8621a] font-semibold text-sm uppercase tracking-wide hover:text-[#f07840] transition-colors"
            >
              Mehr zum Thema Wärmepumpe <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Leistungen() {
  useSeo({
    title: "Leistungen – Heizung, Sanitär, Wartung & Notdienst",
    description: "Heizungsanlagen, Sanitär, Wärmepumpen, Wartung und 24/7-Notdienst – alles aus einer Hand. Eigene Monteure in Herzogenrath, Aachen, Köln und Umgebung.",
    path: "/leistungen",
  });

  return (
    <div>
      <PageHero
        eyebrow="Was wir anbieten"
        title="Unsere Leistungen"
        text="Von der einfachen Wartung bis zur kompletten Neuanlage – verlässlich, sauber, zum Festpreis."
        photo="photo-1558618666-fcd25c85cd64"
      />

      {/* SERVICES */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {services.map((service, i) => (
          <ServiceSection key={service.id} service={service} index={i} />
        ))}
      </div>

      <CtaBand
        title={<>Interesse?<br /><span className="text-[#e8621a]">Wir beraten Sie gern.</span></>}
        text="Kostenlos, persönlich und unverbindlich."
      />
    </div>
  );
}
