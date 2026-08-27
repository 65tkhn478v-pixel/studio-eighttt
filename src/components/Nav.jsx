import { useEffect, useState } from "react"
import { Logo } from "./Logo"
import { INSTAGRAM_DM_URL } from "../data/site"

const LINKS = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#prestations", label: "Prestations" },
  { href: "#studio", label: "Le studio" },
  { href: "#contact", label: "Contact" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur chrome-border border-x-0 border-t-0" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <a href="#top" className="text-lg sm:text-xl" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-eyebrow text-xs text-bone-dim transition-colors hover:text-bone"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={INSTAGRAM_DM_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="hidden shrink-0 items-center border border-bone px-4 py-2 text-eyebrow text-xs text-bone transition-colors duration-200 hover:bg-bone hover:text-ink lg:inline-flex"
        >
          Contacter
        </a>

        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center border border-chrome-dim text-bone lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-bone transition-transform duration-200 ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 bottom-0 h-px w-5 bg-bone transition-transform duration-200 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div
          className="fixed inset-x-0 bottom-0 top-16 z-40 bg-ink/70 lg:hidden"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}

      {open && (
        <div
          id="mobile-menu"
          className="relative z-50 border-t border-chrome-dim bg-ink px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ink-3 py-3 text-eyebrow text-sm text-bone-dim hover:text-bone"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={INSTAGRAM_DM_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-flex w-full items-center justify-center border border-bone py-3 text-eyebrow text-xs text-bone hover:bg-bone hover:text-ink"
          >
            Contacter sur Instagram
          </a>
        </div>
      )}
    </header>
  )
}
