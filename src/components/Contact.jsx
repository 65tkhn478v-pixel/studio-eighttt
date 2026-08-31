import { SOCIAL_ICONS } from "./icons/socialIconMap"
import { INSTAGRAM_DM_URL, SOCIALS } from "../data/site"
import { useReveal } from "../hooks/useReveal"

export function Contact() {
  const scopeRef = useReveal()

  return (
    <section id="contact" ref={scopeRef} className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-eyebrow text-xs text-chrome">Contact</p>
            <h2 className="mt-3 max-w-lg text-4xl sm:text-5xl">
              On en parle en DM.
            </h2>
            <p className="mt-5 max-w-lg text-bone-dim">
              Studio basé à Lille, sur rendez-vous. Pas de ligne de
              réservation en direct pour l'instant : tout passe par
              Instagram, où les disponibilités sont tenues à jour.
            </p>

            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-8 inline-flex items-center gap-3 border border-bone bg-bone px-7 py-4 text-eyebrow text-sm text-ink transition-colors duration-300 hover:bg-transparent hover:text-bone"
            >
              Envoyer un message sur Instagram
            </a>
          </div>

          <div className="lg:col-span-5">
            <ul className="divide-y divide-chrome-dim/40 chrome-border">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.id]
                return (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${s.label} de Studio Eight`}
                      className="group flex items-center justify-between px-6 py-5 transition-colors duration-200 hover:bg-ink-2"
                    >
                      <Icon className="h-5 w-5 text-bone transition-colors group-hover:text-chrome" />
                      <span className="text-sm text-bone-dim transition-colors group-hover:text-bone">
                        {s.handle}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-bone-dim">
              Lille, France — adresse communiquée au moment de la prise de
              rendez-vous.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
