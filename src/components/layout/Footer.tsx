import { useLocation } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import logoIcon from "@/assets/logo-icon.png";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";

const services = [
  { label: "Heizungsanlagen", href: "/leistungen" },
  { label: "Wärmepumpen", href: "/waermepumpen" },
  { label: "Bad & Sanitär", href: "/leistungen" },
  { label: "Wartung", href: "/leistungen" },
  { label: "Notdienst 24/7", href: "tel:+4917630447514" },
];

const company = [
  { label: "Über uns", href: "/ueber" },
  { label: "Anfrage stellen", href: "/anfrage" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

export default function Footer() {
  const [, setLocation] = useLocation();
  const navigate = (href: string) => {
    if (href.startsWith("tel:")) {
      window.location.href = href;
      return;
    }
    setLocation(href);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "auto" }), 50);
  };

  return (
    <footer className="bg-[#0b1828] text-white border-t-4 border-[#e8621a]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <img
              src={logoIcon}
              alt="AS Gebäudetechnik Logo"
              className="h-9 w-9"
            />
            <div className="font-serif text-2xl font-bold uppercase">
              <span className="text-[#e8621a]">AS</span>{" "}
              <span className="text-white">Gebäudetechnik GmbH</span>
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4">
            Heizung · Sanitär · Gebäudetechnik
          </div>
          <p className="text-white/65 text-sm leading-relaxed">
            Ihr zuverlässiger Fachbetrieb für Heizung, Sanitär und Gebäudetechnik in Herzogenrath, Aachen, Köln und der Region.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-xl font-semibold uppercase tracking-wider mb-5 text-white">
            Leistungen
          </h4>
          <ul className="space-y-2">
            {services.map(({ label: s, href }) => (
              <li key={s}>
                <button
                  onClick={() => navigate(href)}
                  data-testid={`link-footer-service-${s.toLowerCase().replace(/\s/g, "-")}`}
                  className="text-white/65 text-sm hover:text-[#f07840] transition-colors text-left"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl font-semibold uppercase tracking-wider mb-5 text-white">
            Unternehmen
          </h4>
          <ul className="space-y-2">
            {company.map((c) => (
              <li key={c.href}>
                <button
                  onClick={() => navigate(c.href)}
                  data-testid={`link-footer-${c.label.toLowerCase().replace(/\s/g, "-")}`}
                  className="text-white/65 text-sm hover:text-[#f07840] transition-colors text-left"
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl font-semibold uppercase tracking-wider mb-5 text-white">
            Kontakt
          </h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-white/65 text-sm">
              <Phone className="h-4 w-4 text-[#e8621a] mt-0.5 flex-shrink-0" />
              <a href="tel:+4917630447514" className="hover:text-[#f07840] transition-colors">+49 176 3044 75 14</a>
            </li>
            <li className="flex items-start gap-2 text-white/65 text-sm">
              <Mail className="h-4 w-4 text-[#e8621a] mt-0.5 flex-shrink-0" />
              <ObfuscatedEmail user="anfrage" domain="as-versorgung.de" className="hover:text-[#f07840] transition-colors" />
            </li>
            <li className="flex items-start gap-2 text-white/65 text-sm">
              <MapPin className="h-4 w-4 text-[#e8621a] mt-0.5 flex-shrink-0" />
              <span>Eurode-Park 1-4, 52134 Herzogenrath</span>
            </li>
            <li className="flex items-start gap-2 text-white/65 text-sm">
              <MapPin className="h-4 w-4 text-[#e8621a] mt-0.5 flex-shrink-0" />
              <span>Im Mediapark 8, 50670 Köln</span>
            </li>
            <li className="text-white/65 text-sm pl-6">Mo–Fr: 7.30–17 Uhr · Notdienst 24/7</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 max-w-7xl mx-auto px-5 lg:px-8 py-5">
        <p className="text-white/45 text-xs text-center sm:text-left">
          © {new Date().getFullYear()} AS Gebäudetechnik GmbH. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
