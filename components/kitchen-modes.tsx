import { Check, MonitorSmartphone, Printer, Shuffle } from "lucide-react"

import { Reveal } from "@/components/reveal"
import { SectionLabel } from "@/components/section-label"
import { cn } from "@/lib/utils"

const modes = [
  {
    icon: Printer,
    tag: "Modo impresora",
    title: "Con impresoras de tickets",
    body: "La comanda sale impresa en cada estación y el cliente recibe su ticket de cobro en papel.",
    featured: false,
    points: [
      "Comanda impresa por estación: caliente, fría y bebidas",
      "Ticket de cobro en papel con desglose por terminal",
      "Respaldo automático si una impresora falla",
    ],
  },
  {
    icon: MonitorSmartphone,
    tag: "Modo KDS",
    title: "100% digital, cero papel",
    body: "La cocina ve los pedidos en una pantalla y el cliente recibe su ticket escaneando un QR.",
    featured: true,
    points: [
      "Pantalla de cocina: Nuevo → Preparando → Listo → Entregado",
      "Funciona en una tele, PC, tablet o celular",
      "Ticket digital por QR, sin gastar en rollos de papel",
      "Sin impresoras que comprar ni mantener",
    ],
  },
  {
    icon: Shuffle,
    tag: "Modo combinado",
    title: "Lo mejor de los dos",
    body: "Imprime la comanda y además síguela en pantalla. En cada cuenta, el cliente elige papel o digital.",
    featured: false,
    points: [
      "Impresora y pantalla funcionando al mismo tiempo",
      "Ticket en papel o por QR, a elección del cliente",
      "Ideal para migrar al digital poco a poco",
    ],
  },
]

export function KitchenModes() {
  return (
    <section id="modos" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal className="max-w-xl">
        <SectionLabel>Pase a cocina</SectionLabel>
        <h2 className="font-heading text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight font-bold text-foreground">
          Elige cómo opera tu cocina: con papel o sin él
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Comandium se adapta a tu restaurante, no al revés. Trabaja con
          impresoras de tickets, con una pantalla de cocina (KDS) o con las dos
          a la vez.
        </p>
      </Reveal>

      <Reveal className="mt-12 grid gap-5 lg:grid-cols-3">
        {modes.map((mode, i) => (
          <div
            key={mode.title}
            className={cn(
              "group relative flex translate-y-4 flex-col rounded-2xl border bg-card p-6 text-card-foreground opacity-0 transition-[opacity,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=visible]/reveal:translate-y-0 group-data-[state=visible]/reveal:opacity-100 hover:-translate-y-2",
              mode.featured
                ? "border-primary ring-1 ring-primary hover:shadow-2xl hover:shadow-primary/25"
                : "border-border hover:shadow-xl hover:shadow-black/10"
            )}
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            {mode.featured && (
              <div className="absolute -top-3 left-6 rounded-sm bg-primary px-3 py-1 font-mono text-[0.65rem] font-bold tracking-wide text-primary-foreground uppercase shadow-sm">
                Nuevo
              </div>
            )}
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#6B4D9A] text-primary-foreground shadow-md shadow-primary/25 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-[5deg]">
              <mode.icon className="size-5" strokeWidth={1.75} />
            </div>
            <div className="mt-4 font-mono text-xs font-bold tracking-wide text-primary uppercase">
              {mode.tag}
            </div>
            <h3 className="mt-1 font-heading text-lg font-semibold">
              {mode.title}
            </h3>
            <p className="mt-2 border-b border-dashed border-paper-line pb-4 text-sm text-card-foreground/70">
              {mode.body}
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {mode.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-card-foreground/75"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-success"
                    strokeWidth={2.5}
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>

      <p className="mt-10 text-center text-sm text-muted-foreground">
        Cambias de modo desde el panel de administración, sin reinstalar nada.
        El ticket digital por QR está incluido en los planes Pro y Premium.
      </p>
    </section>
  )
}
