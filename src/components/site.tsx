import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";

// Alle Bilder und Videos liegen selbst gehostet unter public/media (Quellen + Lizenzen: MEDIA-QUELLEN.md).
const MEDIA = `${import.meta.env.BASE_URL}media`;

/** Foto aus public/media/img – es gibt je Bild eine 800er- und eine 1600er-Breite. */
export const img = (id: string, w = 1200) => `${MEDIA}/img/${id}-${w <= 900 ? 800 : 1600}.webp`;

const vid = (key: string) => `${MEDIA}/video/${key}.mp4`;

export const VIDEOS = {
  dusche: vid("dusche"),
  waermepumpe: vid("waermepumpe"),
  badewanne: vid("badewanne"),
  bad: vid("bad"),
  thermostat: vid("thermostat"),
};
export type VideoKey = keyof typeof VIDEOS;

export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
};

/** Navigation helper that also scrolls to the top (and handles tel: links). */
export function useNav() {
  const [, setLocation] = useLocation();
  return (href: string) => {
    if (href.startsWith("tel:")) {
      window.location.href = href;
      return;
    }
    setLocation(href);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "auto" }), 30);
  };
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`block font-serif text-lg uppercase tracking-[0.3em] ${light ? "text-[#f07840]" : "text-[#e8621a]"}`}>
      {children}
    </span>
  );
}

/** Background video(s) that respect reduced motion and can be paused.
 *  With several sources it cross-fades to the next clip every few seconds. */
export function BgVideo({ srcs, poster, className = "" }: { srcs: string[]; poster: string; className?: string }) {
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState(!reduce);
  const [active, setActive] = useState(0);
  const key = srcs.join();

  useEffect(() => setActive(0), [key]);

  useEffect(() => {
    if (srcs.length < 2 || !playing) return;
    const id = setInterval(() => setActive((a) => (a + 1) % srcs.length), 5000);
    return () => clearInterval(id);
  }, [srcs.length, playing]);

  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (playing && i === active) {
        v.currentTime = 0;
        v.play().catch(() => setPlaying(false));
      } else v.pause();
    });
  }, [playing, active, key]);

  return (
    <>
      {srcs.map((src, i) => (
        <video
          key={src}
          ref={(el) => { refs.current[i] = el; }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          } ${className}`}
          src={src}
          poster={i === 0 ? poster : undefined}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
          aria-hidden="true"
        />
      ))}
      <button
        onClick={() => setPlaying((p) => !p)}
        className="absolute bottom-6 right-6 z-20 w-11 h-11 flex items-center justify-center bg-black/40 hover:bg-black/60 border border-white/25 text-white backdrop-blur-sm transition-colors cursor-pointer"
        aria-label={playing ? "Video anhalten" : "Video abspielen"}
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </>
  );
}

/** Large page header used on every subpage: photo or video, big uppercase title. */
export function PageHero({
  eyebrow,
  title,
  text,
  photo,
  video,
  small = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  photo?: string;
  video?: VideoKey[];
  small?: boolean;
}) {
  return (
    <header
      className={`relative overflow-hidden bg-[#0e1f33] px-5 lg:px-8 ${
        small ? "pt-32 pb-14 lg:pt-36 lg:pb-16" : "pt-36 pb-20 lg:pt-48 lg:pb-28"
      }`}
    >
      {video ? (
        <BgVideo srcs={video.map((k) => VIDEOS[k])} poster={photo ? img(photo, 1600) : ""} />
      ) : photo ? (
        <img src={img(photo, 1600)} alt="" className="absolute inset-0 w-full h-full object-cover" />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0e1f33] via-[#0e1f33]/80 to-[#0e1f33]/30" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className={`text-white mt-3 ${small ? "text-5xl lg:text-7xl" : "text-6xl lg:text-8xl"} ${text ? "mb-5" : ""}`}>
          {title}
        </h1>
        {text && <p className="text-white/75 text-lg max-w-xl leading-relaxed">{text}</p>}
      </motion.div>
    </header>
  );
}

export function PrimaryButton({ children, onClick, className = "" }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#e8621a] hover:bg-[#f07840] text-white font-serif text-xl font-semibold uppercase tracking-wider transition-colors cursor-pointer ${className}`}
    >
      {children}
      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
    </button>
  );
}

/** Closing call-to-action band with a dimmed photo. */
export function CtaBand({ title, text, button = "Anfrage stellen", href = "/anfrage", photo = "photo-1667491295131-c6ccecd35f65" }: {
  title: ReactNode;
  text?: string;
  button?: string;
  href?: string;
  photo?: string;
}) {
  const nav = useNav();
  return (
    <section className="relative overflow-hidden bg-[#0e1f33] text-white">
      <img src={img(photo, 1600)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <motion.div {...reveal} className="relative max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div>
          <h2 className="text-5xl lg:text-7xl">{title}</h2>
          {text && <p className="text-white/70 text-lg mt-4 max-w-md">{text}</p>}
        </div>
        <PrimaryButton onClick={() => nav(href)} className="self-start lg:self-auto">{button}</PrimaryButton>
      </motion.div>
    </section>
  );
}

/** Shared form field styles. */
export const fieldLabel = "font-serif text-base font-semibold uppercase tracking-wider text-[#0e1f33]";
export const fieldInput =
  "border-2 border-[#e2e6ea] bg-white px-4 py-3 text-base text-[#0e1f33] outline-none focus:border-[#e8621a] transition-colors placeholder:text-[#a0aec0]";
