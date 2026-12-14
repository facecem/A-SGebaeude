import { useSeo } from "@/hooks/useSeo";
import { Eyebrow, PrimaryButton, img, useNav } from "@/components/site";

export default function NotFound() {
  useSeo({ title: "Seite nicht gefunden", description: "Diese Seite existiert nicht.", path: "/404" });
  const nav = useNav();
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#0e1f33] px-5 lg:px-8 pt-32 pb-20">
      <img src={img("photo-1538474705339-e87de81450e8", 1600)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="relative max-w-7xl mx-auto w-full">
        <Eyebrow light>Fehler 404</Eyebrow>
        <h1 className="text-white text-5xl lg:text-7xl mt-3 mb-6">
          Hier ist leider<br /><span className="text-[#e8621a]">nichts verlegt.</span>
        </h1>
        <p className="text-white/75 text-lg mb-10 max-w-md">Die Seite gibt es nicht (mehr). Zurück zur Startseite?</p>
        <PrimaryButton onClick={() => nav("/")}>Zur Startseite</PrimaryButton>
      </div>
    </section>
  );
}
