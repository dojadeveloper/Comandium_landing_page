"use client"

import { useEffect, useState } from "react"

import { KdsScreen } from "@/components/kds-screen"
import { Ticket } from "@/components/ticket"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/utils"

const INTERVAL_MS = 5000

type Mode = "kds" | "ticket"

const modes: { id: Mode; label: string }[] = [
  { id: "kds", label: "Pantalla de cocina" },
  { id: "ticket", label: "Ticket impreso" },
]

export function HeroMockup() {
  const prefersReducedMotion = usePrefersReducedMotion()
  // Paso par = pantalla de cocina (KDS), impar = ticket. Siempre arranca en KDS.
  const [step, setStep] = useState(0)
  const mode: Mode = step % 2 === 0 ? "kds" : "ticket"
  // Solo cambia al entrar al ticket, para repetir la animación de impresión.
  const ticketKey = Math.ceil(step / 2)

  useEffect(() => {
    if (prefersReducedMotion) return
    // Depende de `step`: elegir un modo a mano reinicia el conteo de 5 s.
    const timer = setTimeout(() => setStep((s) => s + 1), INTERVAL_MS)
    return () => clearTimeout(timer)
  }, [prefersReducedMotion, step])

  function select(next: Mode) {
    if (next !== mode) setStep((s) => s + 1)
  }

  const layer =
    "col-start-1 row-start-1 flex items-start justify-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="grid w-full max-w-[360px]">
        <div
          aria-hidden={mode !== "kds"}
          className={cn(
            layer,
            mode === "kds"
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-95 opacity-0"
          )}
        >
          <KdsScreen className="-rotate-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0" />
        </div>
        <div
          aria-hidden={mode !== "ticket"}
          className={cn(
            layer,
            mode === "ticket"
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-95 opacity-0"
          )}
        >
          <Ticket
            key={ticketKey}
            className="w-full rotate-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0"
          />
        </div>
      </div>

      <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => select(m.id)}
            aria-pressed={mode === m.id}
            className={cn(
              "rounded-full px-3 py-1 text-[0.7rem] font-medium transition-colors duration-300",
              mode === m.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  )
}
