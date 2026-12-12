import { cn } from "@/lib/utils"

type KdsCard = {
  table: string
  order: string
  time: string
  items: { qty: number; name: string; note?: string }[]
  highlight?: boolean
}

const columns: { title: string; tone: string; cards: KdsCard[] }[] = [
  {
    title: "Nuevo",
    tone: "bg-primary",
    cards: [
      {
        table: "Mesa 7",
        order: "#186",
        time: "13:44",
        items: [
          { qty: 2, name: "Chilaquiles" },
          { qty: 1, name: "Café" },
        ],
      },
      {
        table: "Llevar · Ana",
        order: "#187",
        time: "13:45",
        items: [{ qty: 1, name: "Hamburguesa" }],
      },
    ],
  },
  {
    title: "Preparando",
    tone: "bg-amber-500",
    cards: [
      {
        table: "Mesa 4",
        order: "#184",
        time: "13:42",
        highlight: true,
        items: [
          { qty: 2, name: "Milanesa", note: "sin cebolla" },
          { qty: 3, name: "Limonada" },
        ],
      },
    ],
  },
  {
    title: "Listo",
    tone: "bg-success",
    cards: [
      {
        table: "Mesa 2",
        order: "#183",
        time: "13:39",
        items: [{ qty: 1, name: "Ensalada" }],
      },
    ],
  },
]

export function KdsScreen({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex w-full max-w-[360px] flex-col items-center",
        className
      )}
    >
      {/* marco de la pantalla de cocina */}
      <div className="w-full rounded-xl bg-[#1f1f1f] p-2 shadow-2xl shadow-black/40">
        <div className="rounded-md bg-card px-3 pt-3 pb-3 font-mono text-card-foreground">
          <div className="flex items-center justify-between">
            <span className="text-[0.7rem] font-bold tracking-wide">
              COCINA · PEDIDOS
            </span>
            <span className="flex items-center gap-1.5 text-[0.6rem] text-card-foreground/60">
              <span className="size-1.5 animate-pulse rounded-full bg-success" />
              EN VIVO
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {columns.map((col) => (
              <div key={col.title} className="flex min-w-0 flex-col gap-1.5">
                <div className="flex items-center gap-1 text-[0.58rem] font-bold tracking-wide text-card-foreground/70 uppercase">
                  <span
                    className={cn("size-1.5 shrink-0 rounded-full", col.tone)}
                  />
                  {col.title}
                </div>
                {col.cards.map((card) => (
                  <div
                    key={card.order}
                    className={cn(
                      "rounded-md border bg-background px-1.5 py-1.5",
                      card.highlight
                        ? "border-primary shadow-md ring-1 shadow-primary/20 ring-primary"
                        : "border-paper-line"
                    )}
                  >
                    <div className="truncate text-[0.6rem] font-bold">
                      {card.table}
                    </div>
                    <div className="flex justify-between text-[0.52rem] text-card-foreground/55">
                      <span>{card.order}</span>
                      <span>{card.time}</span>
                    </div>
                    <div className="mt-1 flex flex-col gap-0.5 border-t border-dashed border-paper-line pt-1">
                      {card.items.map((item) => (
                        <div
                          key={item.name}
                          className="text-[0.56rem] leading-tight"
                        >
                          <span className="truncate">
                            {item.qty}× {item.name}
                          </span>
                          {item.note && (
                            <div className="text-[0.5rem] text-card-foreground/55">
                              {item.note}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    {card.highlight && (
                      <div className="mt-1.5 rounded-sm bg-primary py-0.5 text-center text-[0.52rem] font-bold text-primary-foreground">
                        Marcar listo →
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[0.62rem] font-bold text-success">
            <span className="size-1.5 rounded-full bg-success shadow-[0_0_0_3px_rgba(111,148,105,0.2)]" />
            En pantalla al instante · cero papel
          </div>
        </div>
      </div>
      {/* base del monitor */}
      <div className="h-3 w-10 bg-[#1f1f1f]/80" />
      <div className="h-1.5 w-24 rounded-full bg-[#1f1f1f]/70" />
    </div>
  )
}
