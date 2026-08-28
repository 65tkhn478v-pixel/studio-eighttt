import { Avatar } from "./Avatar"
import { useReveal } from "../hooks/useReveal"

export function About() {
  const scopeRef = useReveal()

  return (
    <section id="studio" ref={scopeRef} className="border-b border-chrome-dim/40 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="reveal lg:col-span-7">
          <div className="flex items-center gap-5">
            <Avatar size="md" showPlaceholderLabel />
            <div>
              <p className="text-eyebrow text-xs text-blood">Le studio</p>
              <h2 className="mt-3 max-w-xl text-4xl sm:text-5xl">
                Un espace sûr et queer-friendly, pas juste un studio de nail art.
              </h2>
            </div>
          </div>
          <div className="mt-6 max-w-xl space-y-4 text-bone-dim">
            <p>
              Studio Eight, c'est de la nail art alternative faite à Lille :
              structures 3D, chrome liquide, motifs graphiques poussés à
              fond. On part de vos idées les plus chargées et on les sculpte
              ongle par ongle — perles, chaînes, breloques, effets miroir,
              rien n'est laissé au hasard.
            </p>
            <p>
              Ici, la technique sert l'univers : gel X, gainage et press-on
              sont des outils, pas des cases. L'objectif reste le même à
              chaque rendez-vous — repartir avec des mains qui racontent
              quelque chose.
            </p>
          </div>

          <div className="iris-edge relative mt-10 max-w-xl bg-ink-2 p-7 sm:p-9">
            <p className="text-eyebrow text-xs text-chrome">Safe place / Queer space</p>
            <p className="mt-3 text-2xl leading-snug text-bone sm:text-3xl">
              Un espace sûr, queer-friendly, sans jugement — assumé, pas
              relégué en petit texte.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-bone-dim">
              Peu importe qui vous êtes ou d'où vous venez : ici on vous
              installe, on vous écoute, et on bosse vos ongles avec la même
              exigence pour tout le monde.
            </p>
          </div>
        </div>

        <div className="reveal relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden chrome-border lg:sticky lg:top-28">
            <img
              src="/video/loop-02-poster.jpg"
              alt="Finitions pastel et strass sur ongles amande, contenu coulisses du studio"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-5">
              <p className="text-eyebrow text-[11px] text-bone-dim">
                Coulisses — atelier Studio Eight
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
