import Image from "next/image"

import { Reveal } from "@/components/reveal"
import { Badge } from "@/components/ui/badge"

const cases = [
  {
    badge: "Caso real · Con impresoras",
    quote:
      "Dejamos de perder pedidos entre cocina y salón, y por primera vez sabemos exactamente qué se vende cada semana.",
    logo: { src: "/clients/delis.webp", width: 400, height: 315 },
    name: "Equipo Deli's",
    detail: "Restaurante, Puebla — primer cliente de Comandium",
    facts: ["Comandas impresas por estación", "Reportes semanales"],
  },
  {
    badge: "Caso real · 100% digital",
    quote:
      "Dejamos de gastar en tickets y ahora nos organizamos digitalmente, Comandium llegó a mejorar nuestra operación.",
    logo: { src: "/clients/as-de-trebol.webp", width: 400, height: 379 },
    name: "Equipo As de Trébol",
    detail: "Restaurante, Puebla — primer cliente con KDS y cero papel",
    facts: [
      "Pantalla de cocina (KDS)",
      "Ticket digital por QR",
      "11 mesas, sin impresoras",
    ],
  },
]

export function Testimonial() {
  return (
    <section id="clientes" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
        {cases.map((c, i) => (
          <Reveal
            key={c.name}
            className="flex flex-col items-start gap-8 border-l-2 border-primary pl-8"
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <Badge variant="outline" className="text-muted-foreground">
              {c.badge}
            </Badge>

            <p className="max-w-3xl font-heading text-2xl leading-snug font-medium text-foreground">
              &ldquo;{c.quote}&rdquo;
            </p>

            <div className="flex flex-wrap gap-2">
              {c.facts.map((fact) => (
                <span
                  key={fact}
                  className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[0.7rem] font-semibold text-primary"
                >
                  {fact}
                </span>
              ))}
            </div>

            <div className="group mt-auto flex items-center gap-3">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-1.5 shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
                <Image
                  src={c.logo.src}
                  width={c.logo.width}
                  height={c.logo.height}
                  alt={`Logo de ${c.name.replace("Equipo ", "")}`}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">
                  {c.name}
                </div>
                <div className="text-sm text-muted-foreground">{c.detail}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
