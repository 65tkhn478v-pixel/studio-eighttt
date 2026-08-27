import { ThreeDPhotoCarousel } from "@/components/ui/3d-carousel"
import { CATEGORIES, PORTFOLIO } from "../data/portfolio"
import { INSTAGRAM_DM_URL } from "../data/site"
import { useReveal } from "../hooks/useReveal"

export function Portfolio() {
  const scopeRef = useReveal()

  return (
    <section id="portfolio" className="border-b border-chrome-dim/40 py-20 sm:py-28">
      <div ref={scopeRef} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-xs text-blood">Portfolio</p>
            <h2 className="mt-3 max-w-xl text-4xl sm:text-5xl">
              La preuve, c'est l'image.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-bone-dim">
            30 créations réelles, tirées du compte Instagram du studio.
            Zéro visuel générique — que du fait main. Faites glisser ou
            utilisez les flèches pour parcourir chaque univers.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-20 sm:gap-28">
          {CATEGORIES.map((cat) => {
            const cards = PORTFOLIO.filter((p) => p.category === cat.id)
            if (cards.length === 0) return null
            return (
              <div key={cat.id} className="reveal">
                <p className="text-eyebrow text-xs text-chrome">Univers</p>
                <h3 className="mt-2 text-3xl sm:text-4xl">{cat.label}</h3>
                <ThreeDPhotoCarousel
                  cards={cards}
                  label={cat.label}
                  className="mt-8"
                />
              </div>
            )
          })}
        </div>

        <div className="reveal mt-16 flex flex-col items-center gap-4 border-t border-chrome-dim/40 pt-12 text-center">
          <p className="text-bone-dim">
            Le reste des créations vit sur Instagram — mis à jour au fil des poses.
          </p>
          <a
            href={INSTAGRAM_DM_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="text-eyebrow inline-flex items-center gap-2 border border-bone bg-bone px-6 py-3.5 text-xs text-ink transition-colors duration-300 hover:bg-transparent hover:text-bone"
          >
            Écrire au studio
          </a>
        </div>
      </div>
    </section>
  )
}
