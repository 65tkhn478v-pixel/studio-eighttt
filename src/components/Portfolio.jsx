import { useMemo, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { CATEGORIES, PORTFOLIO } from "../data/portfolio"
import { INSTAGRAM_DM_URL } from "../data/site"
import { useReveal } from "../hooks/useReveal"

export function Portfolio() {
  const [active, setActive] = useState("all")
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const scopeRef = useReveal([active])

  const items = useMemo(
    () =>
      active === "all"
        ? PORTFOLIO
        : PORTFOLIO.filter((p) => p.category === active),
    [active]
  )

  const openAt = (id) => {
    const idx = items.findIndex((p) => p.id === id)
    setLightboxIndex(idx)
  }

  const close = () => setLightboxIndex(null)
  const step = (delta) => {
    setLightboxIndex((i) => {
      if (i === null) return i
      const len = items.length
      return (i + delta + len) % len
    })
  }

  const current = lightboxIndex !== null ? items[lightboxIndex] : null

  return (
    <section id="portfolio" className="border-b border-chrome-dim/40 py-20 sm:py-28">
      <div ref={scopeRef} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-xs text-chrome">Portfolio</p>
            <h2 className="mt-3 max-w-xl text-4xl sm:text-5xl">
              La preuve, c'est l'image.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-bone-dim">
            30 créations réelles, tirées du compte Instagram du studio.
            Zéro visuel générique — que du fait main.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrer le portfolio par univers"
          className="reveal mt-10 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`text-eyebrow border px-4 py-2.5 text-xs transition-colors duration-200 ${
                active === cat.id
                  ? "border-bone bg-bone text-ink"
                  : "border-chrome-dim text-bone-dim hover:border-bone hover:text-bone"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/*
          Mobile (<640px) : 2 colonnes plutôt qu'1 pleine largeur — réduit
          mécaniquement la taille affichée de chaque image et donc la
          hauteur totale du bloc avant "Le studio". Le comportement à
          partir de sm: (640px) et lg: (1024px) est inchangé (colonnes et
          gap identiques à avant), donc rien ne bouge dès 768px.
        */}
        <ul className="reveal mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3 lg:gap-5">
          {items.map((item, idx) => (
            <li key={item.id} className="mb-3 break-inside-avoid sm:mb-4 lg:mb-5">
              <button
                type="button"
                onClick={() => openAt(item.id)}
                className="group relative block w-full overflow-hidden chrome-border text-left"
                aria-label={`Agrandir : ${item.alt}`}
              >
                <img
                  src={item.thumb}
                  srcSet={`${item.sm} 480w, ${item.thumb} 700w`}
                  // Largeur affichée réelle de la carte à chaque palier
                  // (colonnes − gap − padding de section), pour que le
                  // navigateur choisisse sm (mobile, 2 colonnes) ou thumb
                  // (tablette/desktop) au lieu de toujours télécharger le
                  // format pensé pour le desktop.
                  sizes="(min-width: 1024px) calc(33vw - 27px), (min-width: 640px) calc(50vw - 40px), calc(50vw - 26px)"
                  alt={item.alt}
                  width={700}
                  height={Math.round(700 / item.ratio)}
                  loading={idx < 4 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 px-3 py-2 text-eyebrow text-[10px] text-bone-dim transition-transform duration-300 group-hover:translate-y-0">
                  {CATEGORIES.find((c) => c.id === item.category)?.label}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="reveal mt-14 flex flex-col items-center gap-4 border-t border-chrome-dim/40 pt-12 text-center">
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

      <Dialog.Root open={current !== null} onOpenChange={(o) => !o && close()}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-sm data-[state=open]:animate-[fadeIn_0.25s_ease]" />
          <Dialog.Content
            className="fixed inset-0 z-[61] flex flex-col items-center justify-center px-4 py-10 outline-none"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1)
              if (e.key === "ArrowLeft") step(-1)
            }}
          >
            <Dialog.Title className="sr-only">
              {current?.alt ?? "Visuel du portfolio Studio Eight"}
            </Dialog.Title>
            <Dialog.Description className="sr-only">
              Visionneuse plein écran du portfolio. Flèches gauche/droite pour
              naviguer, Échap pour fermer.
            </Dialog.Description>

            <Dialog.Close asChild>
              <button
                type="button"
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-chrome-dim text-bone transition-colors hover:border-bone sm:right-8 sm:top-8"
                aria-label="Fermer la visionneuse"
              >
                ✕
              </button>
            </Dialog.Close>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-chrome-dim text-bone transition-colors hover:border-bone sm:left-6"
                  aria-label="Création précédente"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-chrome-dim text-bone transition-colors hover:border-bone sm:right-6"
                  aria-label="Création suivante"
                >
                  ›
                </button>
              </>
            )}

            {current && (
              <figure className="flex max-h-full max-w-4xl flex-col items-center gap-4">
                <img
                  src={current.full}
                  alt={current.alt}
                  className="max-h-[75vh] w-auto object-contain chrome-border"
                />
                <figcaption className="text-center text-sm text-bone-dim">
                  {current.alt}
                  <span className="text-eyebrow ml-2 text-[10px] text-chrome">
                    {lightboxIndex + 1}/{items.length}
                  </span>
                </figcaption>
              </figure>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
