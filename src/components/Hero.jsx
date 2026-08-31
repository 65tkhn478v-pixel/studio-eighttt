import { INSTAGRAM_DM_URL, SOCIALS } from "../data/site"
import { useReveal } from "../hooks/useReveal"

export function Hero() {
  const scopeRef = useReveal()
  const instagram = SOCIALS.find((s) => s.id === "instagram")

  return (
    <section
      id="top"
      ref={scopeRef}
      className="relative overflow-hidden border-b border-chrome-dim/40 pt-28 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-40" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Text block */}
        <div className="reveal relative z-10 flex flex-col justify-center pb-10 lg:col-span-6 lg:pb-24">
          <p className="text-eyebrow text-xs text-chrome">
            Nail artist &amp; prothésiste ongulaire — Lille
          </p>
          <h1 className="mt-4 text-[13vw] leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block">STUDIO</span>
            <span className="chrome-text block">EIGHT</span>
          </h1>
          <p className="mt-6 max-w-md text-balance text-lg text-bone-dim">
            Gel X, gainage, press-on : des ongles sculptés, chromés, jamais
            timides. On construit vos idées les plus chargées comme vos
            envies les plus nettes — et on kiffe le détail. 💋
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="group relative inline-flex items-center gap-2 overflow-hidden border border-bone bg-bone px-6 py-3.5 text-eyebrow text-xs text-ink transition-colors duration-300 hover:bg-transparent hover:text-bone"
            >
              Prendre contact sur Instagram
            </a>
            <a
              href="#portfolio"
              className="text-eyebrow inline-flex items-center gap-2 border border-chrome-dim px-6 py-3.5 text-xs text-bone transition-colors duration-300 hover:border-bone"
            >
              Voir le portfolio
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 chrome-border relative w-fit rounded-none px-4 py-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-chrome"
            />
            <p className="text-xs uppercase tracking-[0.16em] text-bone-dim">
              Safe place <span className="text-bone">/</span> queer space —
              assumé, pas juste écrit.
            </p>
          </div>
        </div>

        {/* Image block */}
        <div className="reveal relative lg:col-span-6">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden lg:max-w-none">
            <div className="iris-edge absolute -inset-px" />
            <img
              src="/hero.webp"
              alt="Main aux ongles stiletto noir, blanc et chrome argenté, incrustations 3D — création Studio Eight"
              className="h-full w-full object-cover object-top"
              width={1800}
              height={2397}
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 sm:p-6">
              <p className="text-eyebrow text-[11px] text-bone-dim">
                {instagram?.handle} — création réelle, corpus Studio Eight
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
