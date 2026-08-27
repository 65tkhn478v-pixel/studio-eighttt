// Photo de profil de la nail artist. Le fichier réel n'est volontairement
// pas importé en dur : import.meta.glob détecte src/assets/profile.(jpg|
// jpeg|png|webp) s'il existe et l'utilise automatiquement, sans casser le
// build tant qu'il est absent. Déposer le fichier réel à cet emplacement
// suffit à remplacer le placeholder — aucun autre changement de code requis.
const profileModules = import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
})
const PROFILE_SRC = Object.values(profileModules)[0] ?? null

const SIZES = {
  sm: "h-9 w-9",
  md: "h-24 w-24 sm:h-28 sm:w-28",
  lg: "h-40 w-40 sm:h-52 sm:w-52",
}

const MONOGRAM_SIZES = {
  sm: "text-xs",
  md: "text-2xl sm:text-3xl",
  lg: "text-4xl sm:text-5xl",
}

export function Avatar({ size = "md", showPlaceholderLabel = false, className = "" }) {
  const sizeClass = SIZES[size] ?? SIZES.md
  const monogramClass = MONOGRAM_SIZES[size] ?? MONOGRAM_SIZES.md

  return (
    <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
      <div
        className={`relative shrink-0 overflow-hidden rounded-full border border-chrome/60 bg-ink-2 ${sizeClass}`}
      >
        {PROFILE_SRC ? (
          <img
            src={PROFILE_SRC}
            alt="Portrait de la personne derrière Studio Eight"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`chrome-text flex h-full w-full items-center justify-center font-display font-bold leading-none ${monogramClass}`}
          >
            SE
          </span>
        )}
      </div>
      {!PROFILE_SRC && showPlaceholderLabel && (
        <span className="text-eyebrow text-[10px] text-bone-dim">Photo à venir</span>
      )}
    </div>
  )
}
