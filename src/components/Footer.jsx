import { Avatar } from "./Avatar"
import { Logo } from "./Logo"
import { SOCIALS } from "../data/site"

export function Footer() {
  return (
    <footer className="border-t border-chrome-dim/40 bg-ink-2">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <Avatar size="sm" className="mt-1" />
          <div>
            <Logo className="text-xl" />
            <p className="mt-3 max-w-xs text-sm text-bone-dim">
              Nail artist &amp; prothésiste ongulaire à Lille. Gel X, gainage,
              press-on — safe place / queer space.
            </p>
          </div>
        </div>

        <nav aria-label="Réseaux sociaux" className="flex flex-wrap gap-x-6 gap-y-3">
          {SOCIALS.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              className="text-eyebrow text-xs text-bone-dim transition-colors hover:text-bone"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-chrome-dim/40 px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-bone-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Studio Eight — Lille.</p>
          <p>
            Site de démonstration — visuels réels issus du compte Instagram
            du studio.
          </p>
        </div>
      </div>
    </footer>
  )
}
