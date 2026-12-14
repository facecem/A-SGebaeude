import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import logoIcon from "@/assets/logo-icon.png";

const links = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Wärmepumpen", href: "/waermepumpen" },
  { label: "Über uns", href: "/ueber" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page the bar sits transparent over the hero video until the
  // visitor scrolls; everywhere else it is solid from the start.
  const overHero = location === "/" && !scrolled && !menuOpen;

  const navigate = (href: string) => {
    setLocation(href);
    setMenuOpen(false);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "auto" }), 50);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          overHero
            ? "bg-gradient-to-b from-black/60 to-transparent"
            : "bg-[#0e1f33]/95 backdrop-blur-md shadow-lg shadow-black/20"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between h-20">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer"
            data-testid="link-logo"
            aria-label="AS Gebäudetechnik – Startseite"
          >
            <img src={logoIcon} alt="" className="h-11 w-11" />
            <span className="flex flex-col leading-none text-left">
              <span className="font-serif text-2xl font-bold uppercase tracking-wide text-white">
                <span className="text-[#f07840]">AS</span> Gebäudetechnik
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.25em] text-white/60 font-medium mt-1">
                Heizung · Sanitär · Wärmepumpen
              </span>
            </span>
          </button>

          <ul className="hidden xl:flex list-none items-center">
            {links.map((link) => {
              const active = link.href === "/" ? location === "/" : location.startsWith(link.href);
              return (
                <li key={link.href}>
                  <button
                    onClick={() => navigate(link.href)}
                    data-testid={`link-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    className={`relative px-4 h-20 font-serif text-[17px] font-semibold tracking-wider uppercase transition-colors cursor-pointer group ${
                      active ? "text-white" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-5 left-4 right-4 h-0.5 bg-[#e8621a] transition-transform duration-200 origin-left ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="hidden xl:flex items-center gap-3">
            <a
              href="tel:+4917630447514"
              className="flex items-center gap-2 whitespace-nowrap text-white font-semibold text-sm hover:text-[#f07840] transition-colors"
              data-testid="link-nav-phone"
            >
              <Phone className="h-4 w-4 text-[#e8621a]" />
              0176 3044 75 14
            </a>
            <button
              onClick={() => navigate("/anfrage")}
              className="ml-2 px-5 py-2.5 bg-[#e8621a] hover:bg-[#f07840] text-white font-serif text-[17px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              data-testid="link-nav-anfrage"
            >
              Anfrage
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden p-3 -mr-2 text-white cursor-pointer"
            data-testid="button-menu-toggle"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed left-0 right-0 top-20 z-40 bg-[#0e1f33] shadow-xl border-b-4 border-[#e8621a] flex flex-col xl:hidden"
          >
            {[...links, { label: "Anfrage", href: "/anfrage" }].map((link) => (
              <button
                key={link.href}
                onClick={() => navigate(link.href)}
                data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                className="px-6 py-4 text-left font-serif text-xl font-semibold uppercase tracking-wider text-white/85 hover:text-[#f07840] border-t border-white/10 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:+4917630447514"
              className="px-6 py-4 bg-[#e8621a] flex items-center gap-2 text-white font-bold text-sm"
            >
              <Phone className="h-4 w-4" />
              0176 3044 75 14 · Notdienst 24/7
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
