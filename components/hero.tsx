import Image from "next/image"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { HeroMockup } from "@/components/hero-mockup"
import { CountUp } from "@/components/count-up"
import { WHATSAPP_DEMO_URL } from "@/lib/whatsapp"
import { DEMO_URL } from "@/lib/demo"

const stats = [
  { to: 184, suffix: "", label: "Órdenes hoy" },
  { to: 9, suffix: " min", label: "Tiempo cocina" },
  { to: 3, suffix: "", label: "Terminales" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pt-16 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
        <Reveal>
          <div className="mb-6 flex items-center gap-2 font-mono text-xs tracking-widest text-primary uppercase">
            <span className="h-px w-8 bg-primary" />
            Hecho para restaurantes mexicanos
          </div>

          <h1 className="max-w-xl font-heading text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] font-bold text-foreground">
            Tu restaurante, <span className="text-primary">sin comandas de papel</span> ni sorpresas en caja.
          </h1>

          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Comandium conecta menú, cocina, cobro y reportes en un solo sistema. Comandas impresas o en pantalla de cocina, tickets en papel o digitales por QR, y datos reales para decidir qué platillos mueven tu negocio.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button size="lg" className="h-11 px-6 text-[0.95rem]" asChild>
              <a href={WHATSAPP_DEMO_URL} target="_blank" rel="noopener noreferrer">
                Solicita una demo
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-1" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-11 px-6 text-[0.95rem]" asChild>
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                Ver demo en vivo
              </a>
            </Button>
          </div>

          <p className="mt-9 text-sm text-muted-foreground">
            <strong className="font-semibold text-foreground">Deli&apos;s</strong> y{" "}
            <strong className="font-semibold text-foreground">As de Trébol</strong>, Puebla — restaurantes operando con Comandium.
          </p>
        </Reveal>

        <Reveal
          className="relative flex justify-center lg:justify-end"
          style={{ transitionDelay: "150ms" }}
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,theme(colors.primary/18%),transparent_65%)]" />
          <div className="flex flex-col items-center gap-6 lg:mr-[-2rem]">
            <HeroMockup />
            <div className="flex gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <CountUp
                    to={stat.to}
                    suffix={stat.suffix}
                    className="font-heading text-xl font-bold text-foreground"
                  />
                  <div className="text-[0.68rem] tracking-wide text-muted-foreground uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-6 text-sm text-muted-foreground">
          <span>Operando hoy en Puebla, México:</span>
          <span className="flex items-center gap-3">
            <Image
              src="/clients/delis.webp"
              width={400}
              height={315}
              alt="Logo de Deli's"
              className="h-10 w-auto"
            />
            <span>
              <strong className="text-foreground">Deli&apos;s</strong> · con impresoras
            </span>
          </span>
          <span className="flex items-center gap-3">
            <Image
              src="/clients/as-de-trebol.webp"
              width={400}
              height={379}
              alt="Logo de As de Trébol"
              className="h-11 w-auto"
            />
            <span>
              <strong className="text-foreground">As de Trébol</strong> · 100% digital, sin papel
            </span>
          </span>
        </div>
      </div>
    </section>
  )
}
