import { SERVICES } from "../data/site"
import { useReveal } from "../hooks/useReveal"

export function Services() {
  const scopeRef = useReveal()

  return (
    <section
      id="prestations"
      ref={scopeRef}
      className="border-b border-chrome-dim/40 bg-ink-2 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-eyebrow text-xs text-chrome">Prestations</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Trois techniques, un seul niveau d'exigence.</h2>
          <p className="mt-5 text-bone-dim">
            Tarifs et durées communiqués en message privé selon le projet —
            rien d'inventé ici, tout se cale avec vous.
          </p>
        </div>

        <div className="reveal mt-14 grid grid-cols-1 gap-px overflow-hidden chrome-border md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.id}
              className="group relative flex flex-col justify-between gap-8 bg-ink p-8 transition-colors duration-300 hover:bg-ink-3 sm:p-10"
            >
              <span className="text-eyebrow text-6xl text-ink-3 transition-colors duration-300 group-hover:text-chrome sm:text-7xl">
                0{i + 1}
              </span>
              <div>
                <p className="text-eyebrow text-xs text-chrome">{s.short}</p>
                <h3 className="mt-2 text-2xl">{s.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-bone-dim">
                  {s.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
