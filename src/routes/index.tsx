import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  hasSubscribedLocally,
  markSubscribedLocally,
  newsletterInputSchema,
} from "@/lib/newsletter";
import { ContactSection } from "@/components/ContactSection";
import { FadeInUp } from "@/components/FadeInUp";
import { Navbar } from "@/components/Navbar";
import { site } from "@/lib/site";
import heroImg from "@/assets/hero-atelier.jpg";
import processImg from "@/assets/process-atelier.jpg";
import vestidoNegro from "@/assets/product-vestido-negro.jpg";
import vestidoBlanco from "@/assets/product-vestido-blanco.png";
import blusaBlanca from "@/assets/product-blusa-blanca.jpg";
import blusaNegra from "@/assets/product-blusa-negra.jpg";
import panuelo from "@/assets/product-accesorio-panuelo.jpg";
import cinturon from "@/assets/product-accesorio-cinturon.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

type Category = "Todo" | "Vestidos" | "Blusas" | "Accesorios";

type Product = {
  id: string;
  name: string;
  material: string;
  price: string;
  edition: string;
  category: Exclude<Category, "Todo">;
  image: string;
  soldOut?: boolean;
};

const products: Product[] = [
  { id: "01", name: "Vestido Estructura Nº 12", material: "Lino Negro Prensado", price: "$4,200 MXN", edition: "01 / 15", category: "Vestidos", image: vestidoNegro },
  { id: "02", name: "Blusa Marfil", material: "Seda Cruda de Oaxaca", price: "$2,850 MXN", edition: "02 / 20", category: "Blusas", image: blusaBlanca },
  { id: "03", name: "Vestido Niebla", material: "Algodón Hilado a Mano", price: "$3,950 MXN", edition: "04 / 12", category: "Vestidos", image: vestidoBlanco },
  { id: "04", name: "Blusa Sombra", material: "Popelina de Algodón", price: "$2,400 MXN", edition: "07 / 18", category: "Blusas", image: blusaNegra, soldOut: true },
  { id: "05", name: "Pañuelo Tejido a Mano", material: "Lana de Chiapas", price: "$1,650 MXN", edition: "03 / 25", category: "Accesorios", image: panuelo },
  { id: "06", name: "Cinturón Atado", material: "Piel Vegetal", price: "$1,890 MXN", edition: "05 / 30", category: "Accesorios", image: cinturon },
];

const categories: Category[] = ["Todo", "Vestidos", "Blusas", "Accesorios"];

const productLayouts = [
  "md:col-span-7",
  "md:col-span-5 md:pt-24",
  "md:col-span-5 md:col-start-2",
  "md:col-span-6 md:col-start-7 md:pt-16",
  "md:col-span-6",
  "md:col-span-5 md:col-start-8 md:pt-20",
];
const productAspects = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]"];

function productLayoutIndex(id: string) {
  const i = products.findIndex((p) => p.id === id);
  return i >= 0 ? i : 0;
}

const processSteps = [
  { n: "01", title: "Boceto", text: "Exploración de la forma sobre papel de arroz, priorizando el movimiento natural sobre el adorno." },
  { n: "02", title: "Textil", text: "Selección manual de fibras nobles tratadas con tintes orgánicos en cantidades mínimas." },
  { n: "03", title: "Corte", text: "Cada patrón es trazado a mano, una sola vez. Sin moldes industriales, sin atajos." },
  { n: "04", title: "Costura", text: "Ensamblaje lento donde el error no existe, solo la variación artesanal y la presencia." },
  { n: "05", title: "Acabado", text: "Cada pieza es numerada, firmada y envuelta en lino crudo. Lista para una sola persona." },
];

// Fixed launch target — next collection drop
const LAUNCH = new Date("2026-07-01T10:00:00-06:00").getTime();

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = now === null ? 0 : Math.max(0, LAUNCH - now);
  if (now === null) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ready: false };
  }
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds, ready: true };
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function Index() {
  const [category, setCategory] = useState<Category>("Todo");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const filtered = useMemo(
    () => (category === "Todo" ? products : products.filter((p) => p.category === category)),
    [category]
  );
  const { days, hours, minutes, seconds } = useCountdown();

  useEffect(() => {
    if (hasSubscribedLocally()) setSubmitted(true);
  }, []);

  const onSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setSubscribeError(null);
    const parsed = newsletterInputSchema.safeParse({ email });
    if (!parsed.success) {
      setSubscribeError(parsed.error.issues[0]?.message ?? "Correo no válido.");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/subscribe-newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email }),
      });
      if (!res.ok) {
        throw new Error("Subscribe failed");
      }
      markSubscribedLocally();
      setSubmitted(true);
      setEmail("");
    } catch {
      setSubscribeError("No pudimos registrar tu correo. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <Navbar />

      {/* Hero */}
      <section id="top" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-foreground">
        <img
          src={heroImg}
          alt="Tela de lino moviéndose con la luz del amanecer en el atelier de NOMA Studio"
          width={1920}
          height={1088}
          className="absolute inset-0 w-full h-full object-cover opacity-70 grayscale animate-drift"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-transparent to-foreground/40" />
        <div className="relative z-10 text-center px-6 animate-fade-up">
          <p className="text-[10px] md:text-xs font-mono tracking-[0.4em] uppercase text-background/70 mb-8">
            Edición Limitada — Serie 04
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl tracking-tight text-background text-balance mb-10 leading-[0.95]">
            La paciencia<br />de la <span className="italic">fibra</span>
          </h1>
          <a
            href="#coleccion"
            className="inline-block px-10 py-4 bg-background text-foreground text-[10px] uppercase tracking-[0.3em] font-semibold hover:bg-foreground hover:text-background hover:ring-1 hover:ring-background transition-colors duration-500"
          >
            Ver Colección
          </a>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-16 bg-background/40" />
      </section>

      {/* Manifesto strip */}
      <FadeInUp className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <span className="md:col-span-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Manifiesto — 2026
          </span>
          <p className="md:col-span-9 font-display text-2xl md:text-4xl leading-snug text-balance">
            Diseñamos pocas piezas, despacio. Cada prenda es cortada y cosida a mano por una sola artesana, numerada y firmada. Lo que llega a tu armario llega para quedarse.
          </p>
        </div>
      </FadeInUp>

      {/* Collection */}
      <FadeInUp id="coleccion" className="max-w-7xl mx-auto px-6 md:px-12 py-28 md:py-40">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-10 mb-16 md:mb-24">
          <div className="max-w-md">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-6">
              Serie Actual — 04
            </span>
            <h2 className="font-display text-4xl md:text-5xl mb-5 leading-tight">
              Colección Actual
            </h2>
            <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
              Piezas numeradas, cortadas y ensambladas individualmente en nuestro taller de la Ciudad de México.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.25em] font-mono">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={
                  "pb-1 transition-colors duration-500 " +
                  (category === c
                    ? "border-b border-foreground text-foreground"
                    : "text-muted-foreground hover:text-foreground border-b border-transparent")
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-20 md:gap-y-32">
          {filtered.map((p) => {
            const layoutIdx = productLayoutIndex(p.id);
            return (
              <article
                key={p.id}
                className={`group ${productLayouts[layoutIdx % productLayouts.length]}`}
              >
                <div className={`relative overflow-hidden bg-muted ${productAspects[layoutIdx % productAspects.length]}`}>
                  <img
                    src={p.image}
                    alt={`${p.name} — ${p.material}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-background px-3 py-1 text-[9px] font-mono tracking-tight">
                    {p.soldOut ? <span className="text-foreground/70">AGOTADO</span> : p.edition}
                  </div>
                </div>
                <div className="mt-6 flex justify-between items-start gap-6">
                  <div>
                    <h3 className="font-display text-lg md:text-xl leading-tight">{p.name}</h3>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-2">
                      {p.material}
                    </p>
                  </div>
                  <span className="font-mono text-xs md:text-sm whitespace-nowrap">{p.price}</span>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-muted-foreground italic font-display mt-20">
            Aún no hay piezas en esta categoría.
          </p>
        )}
      </FadeInUp>

      {/* Process Timeline */}
      <FadeInUp id="proceso" className="bg-foreground text-background py-28 md:py-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-[10px] tracking-[0.3em] opacity-50 block mb-6 uppercase">
                El Método
              </span>
              <h2 className="font-display text-4xl md:text-5xl mb-12 leading-[1.05] italic text-balance">
                Cada puntada es un compromiso con el tiempo.
              </h2>
              <ol className="space-y-10 relative">
                {processSteps.map((step, i) => (
                  <li key={step.n} className="relative pl-10 border-l border-background/15">
                    <span
                      className={
                        "absolute top-1 rounded-full bg-background " +
                        (i === 0
                          ? "-left-[7px] size-3.5 ring-4 ring-foreground"
                          : "-left-[4px] size-2 opacity-40")
                      }
                    />
                    <span className="font-mono text-[10px] tracking-[0.2em] opacity-50 block mb-1">
                      {step.n}
                    </span>
                    <h4 className="font-display text-2xl mb-2 italic">{step.title}</h4>
                    <p className="text-sm opacity-60 font-light leading-relaxed max-w-md">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <div className="relative overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
                <img
                  src={processImg}
                  alt="Manos artesanas cosiendo lino blanco en el atelier"
                  loading="lazy"
                  width={1280}
                  height={832}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.25em] uppercase text-background/70">
                  El Atelier — Roma Norte
                </span>
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* Countdown */}
      <FadeInUp id="proximo" className="py-32 md:py-44 text-center px-6">
        <span className="font-mono text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
          Próxima Entrega — Serie 05
        </span>
        <h2 className="sr-only">Cuenta regresiva</h2>
        <p className="font-display text-2xl md:text-3xl italic mt-6 mb-16 max-w-xl mx-auto text-balance">
          Una colección de invierno, doce piezas, una sola tirada.
        </p>
        <div className="flex justify-center items-baseline gap-6 md:gap-16 max-w-4xl mx-auto">
          {[
            { v: days, l: "Días" },
            { v: hours, l: "Horas" },
            { v: minutes, l: "Min" },
            { v: seconds, l: "Seg" },
          ].map((u, i) => (
            <div key={u.l} className="flex items-baseline gap-6 md:gap-16">
              {i > 0 && <span className="font-display text-3xl md:text-5xl text-muted-foreground/30">/</span>}
              <div className="flex flex-col items-center">
                <span className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tighter tabular-nums leading-none">
                  {pad(u.v)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] mt-4 text-muted-foreground">
                  {u.l}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeInUp>

      {/* Newsletter */}
      <FadeInUp className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-28 md:py-36 text-center">
          <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
            El Círculo
          </span>
          <h2 className="font-display text-4xl md:text-6xl italic mt-6 mb-6 text-balance leading-[1.05]">
            Sé la primera en saberlo.
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto mb-14 leading-relaxed">
            Acceso anticipado a cada nueva tirada, cartas desde el taller y piezas reservadas antes de que existan.
          </p>
          <form onSubmit={onSubscribe} className="max-w-md mx-auto" noValidate>
            <div className="flex border-b border-foreground/30 pb-3 focus-within:border-foreground transition-colors">
              <input
                type="email"
                required
                value={email}
                disabled={isSubmitting || submitted}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribeError) setSubscribeError(null);
                }}
                placeholder="tu@correo.mx"
                aria-label="Correo electrónico"
                aria-invalid={subscribeError ? true : undefined}
                aria-describedby={subscribeError ? "newsletter-error" : submitted ? "newsletter-success" : undefined}
                className="bg-transparent w-full text-sm outline-none placeholder:text-muted-foreground/50 italic font-display disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className="text-[10px] uppercase tracking-[0.3em] font-semibold pl-4 hover:opacity-50 transition-opacity disabled:opacity-30"
              >
                {isSubmitting ? "…" : "Unirme"}
              </button>
            </div>
            {subscribeError && (
              <p id="newsletter-error" className="mt-6 text-xs text-muted-foreground italic font-display">
                {subscribeError}
              </p>
            )}
            {submitted && !subscribeError && (
              <p id="newsletter-success" className="mt-6 text-xs text-muted-foreground italic font-display animate-fade-up">
                Gracias. Te escribiremos pronto desde el taller.
              </p>
            )}
          </form>
        </div>
      </FadeInUp>

      <ContactSection />

      {/* Footer */}
      <FadeInUp as="footer" className="border-t border-border px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-5">
            <div className="font-display text-3xl tracking-tight italic mb-4">Noma Studio</div>
            <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
              Diseño lento. Producción limitada. Hecho a mano en México para quien aprecia el silencio.
            </p>
          </div>
          <div className="md:col-span-2 md:col-start-7 space-y-4">
            <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold">Explorar</h5>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li><a href="#coleccion" className="hover:text-foreground transition-colors">Colección</a></li>
              <li><a href="#proceso" className="hover:text-foreground transition-colors">Proceso</a></li>
              <li><a href="#proximo" className="hover:text-foreground transition-colors">Próximo</a></li>
            </ul>
          </div>
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold">Estudio</h5>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={site.journal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  Journal
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-foreground transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3 flex md:justify-end items-end">
            <span className="text-[9px] font-mono text-muted-foreground tracking-widest">
              © 2026 NOMA STUDIO · CDMX
            </span>
          </div>
        </div>
      </FadeInUp>
    </main>
  );
}
