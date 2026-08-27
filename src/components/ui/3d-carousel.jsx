"use client"

// Adapté de cult-ui (https://21st.dev/@cult-ui/components/3d-carousel,
// source https://github.com/nolly-studio/cult-ui) : images/alt injectées
// via props au lieu du jeu de démo Picsum, palette et contrôles adaptés au
// design system Studio Eight (chrome/argent, fond anthracite, accent rouge
// sang), navigation clavier ajoutée, rotation automatique désactivable et
// respectant prefers-reduced-motion.
//
// Le composant d'origine fige la largeur du cylindre en dur (2 valeurs,
// mobile/desktop). Ici la géométrie (largeur/hauteur des faces, rayon,
// perspective, sensibilité du drag) est recalculée en continu à partir de
// la largeur réelle du conteneur (ResizeObserver) et du ratio portrait
// réel du corpus (~3:4), pour rester lisible et non déformée à tous les
// paliers, du mobile au grand desktop.

import {
  memo,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import { createPortal } from "react-dom"
import {
  AnimatePresence,
  motion,
  useAnimation,
  useMotionValue,
  useTransform,
} from "framer-motion"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

function useMediaQuery(query, defaultValue = false) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : defaultValue
  )

  useIsomorphicLayoutEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [query])

  return matches
}

// Largeur mesurée en continu (ResizeObserver) plutôt qu'un simple point de
// rupture binaire, pour s'adapter en fluide à chaque palier (320 → 1440px+).
function useContainerWidth(fallback = 360) {
  const ref = useRef(null)
  const [width, setWidth] = useState(fallback)

  useIsomorphicLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof ResizeObserver === "undefined") {
      setWidth(el.clientWidth || fallback)
      return
    }

    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect?.width
      if (w) setWidth(w)
    })
    ro.observe(el)
    setWidth(el.clientWidth || fallback)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return [ref, width]
}

// Panneaux strictement carrés : le corpus mélange portrait plein cadre,
// carré et paysage — un panneau carré uniforme (l'image est recadrée en
// object-cover dedans) est ce qui garde la rotation 3D régulière, quelle
// que soit l'image. Jamais l'inverse (l'image ne doit jamais définir la
// taille du panneau).
const MIN_FACE_SIZE = 128
const MAX_FACE_SIZE = 460

// Plus ce chiffre est petit, plus la face dominante occupe le conteneur
// (elle vaut environ largeur / ce nombre). Sur les grands écrans, une face
// trop petite dans un conteneur large laisse beaucoup de place "vide" de
// part et d'autre — assez pour que plusieurs faces voisines, même
// correctement reculées en 3D, restent visibles simultanément (surtout
// pour les catégories à beaucoup de faces, où l'écart angulaire entre deux
// faces est faible). Réduire ce diviseur agrandit la face dominante et
// referme cet espace.
function facesVisibleFor(width) {
  if (width < 400) return 1.1
  if (width < 560) return 1.3
  if (width < 768) return 1.5
  if (width < 900) return 1.8
  if (width < 1100) return 2
  if (width < 1300) return 2.2
  return 2.4
}

const transition = {
  duration: 0.15,
  ease: [0.32, 0.72, 0, 1],
}
const transitionOverlay = { duration: 0.4, ease: [0.32, 0.72, 0, 1] }

const Carousel = memo(function Carousel({
  handleClick,
  controls,
  cards,
  isCarouselActive,
  reducedMotion,
  containerWidth,
}) {
  const faceCount = cards.length
  // faceSize dérivé uniquement de la largeur réelle du conteneur (mesurée
  // au montage puis recalculée à chaque resize par le ResizeObserver du
  // parent) : jamais de valeur fixe pensée pour desktop.
  const faceSize = Math.min(
    MAX_FACE_SIZE,
    Math.max(MIN_FACE_SIZE, containerWidth / facesVisibleFor(containerWidth))
  )
  // Rayon du polygone régulier inscrit (apothème) formé par les panneaux :
  // c'est la distance qui fait que chaque face touche pile ses voisines
  // par les bords, sans les valeurs approximatives d'avant (une simple
  // "circonférence" width×count/2π) qui aplatissaient l'effet 3D pour les
  // catégories à peu de faces.
  const radius = faceSize / 2 / Math.tan(Math.PI / faceCount)
  // Distance de perspective ≈ 1.6× le rayon (bas de la plage recommandée
  // 1.5×–2.5×) : plus la caméra est proche, plus les faces voisines
  // rapetissent vite en sortant de l'axe — utile ici car certaines
  // catégories comptent beaucoup de faces (pas d'angulaire serré), donc il
  // faut une chute de taille plus franche pour garder une seule face
  // dominante malgré le nombre.
  const perspective = radius * 1.6
  const rotation = useMotionValue(0)
  const transform = useTransform(
    rotation,
    // Le cylindre entier est reculé de -radius : sans ce recul, la face de
    // face (à rotation 0) reste à z=+radius, donc plus proche de la caméra
    // que le plan de référence — la perspective l'agrandit alors bien
    // au-delà de sa taille native et elle déborde verticalement de son
    // panneau (symptôme observé). En la ramenant à z=0, elle s'affiche à sa
    // taille réelle et les faces voisines reculent proprement dans l'écran.
    (value) => `translateZ(${-radius}px) rotate3d(0, 1, 0, ${value}deg)`
  )
  const cylinderWidth = faceSize * faceCount
  // Un tour complet du cylindre (sa circonférence) doit correspondre à peu
  // près à 360° de glisser, quelle que soit sa taille réelle à l'écran.
  const dragFactor = cylinderWidth ? 360 / cylinderWidth : 0.05

  return (
    // .carousel-perspective : 3D SEUL (perspective). Jamais d'overflow ni
    // de clip-path ici — c'est .carousel-clip (le parent, hors de ce
    // sous-composant) qui s'en charge, sur un élément entièrement distinct.
    <div
      className="carousel-perspective flex items-center justify-center"
      style={{
        height: faceSize,
        perspective,
      }}
    >
      <motion.div
        drag={isCarouselActive ? "x" : false}
        dragElastic={0}
        className="carousel-cylinder relative flex h-full origin-center cursor-grab justify-center active:cursor-grabbing"
        style={{
          transform,
          width: cylinderWidth,
          transformStyle: "preserve-3d",
          touchAction: "pan-y",
        }}
        onDrag={(_, info) =>
          isCarouselActive && rotation.set(rotation.get() + info.offset.x * dragFactor)
        }
        onDragEnd={(_, info) =>
          isCarouselActive &&
          controls.start({
            rotateY: rotation.get() + info.velocity.x * dragFactor,
            transition: {
              type: "spring",
              stiffness: 100,
              damping: 30,
              mass: 0.1,
            },
          })
        }
        animate={controls}
      >
        {cards.map((card, i) => (
          <motion.div
            key={card.id}
            className="absolute flex h-full origin-center items-center justify-center border border-chrome-dim/50 bg-ink-2 p-1.5"
            style={{
              width: `${faceSize}px`,
              transform: `rotateY(${i * (360 / faceCount)}deg) translateZ(${radius}px)`,
            }}
            onClick={() => handleClick(card, i)}
          >
            <motion.img
              src={card.thumb}
              alt={card.alt}
              loading="lazy"
              decoding="async"
              className="pointer-events-none h-full w-full object-cover object-center"
              style={{ aspectRatio: "1 / 1" }}
              initial={reducedMotion ? false : { filter: "blur(4px)" }}
              animate={{ filter: "blur(0px)" }}
              transition={transition}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
})

export function ThreeDPhotoCarousel({ cards, className = "", label }) {
  const [activeCard, setActiveCard] = useState(null)
  const [isCarouselActive, setIsCarouselActive] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const controls = useAnimation()
  const rotationRef = useRef(0)
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const closeButtonRef = useRef(null)
  const lastFocusedRef = useRef(null)
  const [containerRef, containerWidth] = useContainerWidth()

  const faceCount = cards.length
  const stepAngle = faceCount ? 360 / faceCount : 0

  const rotateBy = (deltaDeg) => {
    rotationRef.current += deltaDeg
    controls.start({
      rotateY: rotationRef.current,
      transition: { type: "spring", stiffness: 100, damping: 30, mass: 0.1 },
    })
  }

  // Rotation automatique lente, en pause au survol/interaction/focus, et
  // totalement désactivée si prefers-reduced-motion est actif.
  useEffect(() => {
    if (reducedMotion || isPaused || !isCarouselActive || faceCount < 2) return
    const id = setInterval(() => {
      rotationRef.current -= 0.35
      controls.start({
        rotateY: rotationRef.current,
        transition: { duration: 0.05, ease: "linear" },
      })
    }, 50)
    return () => clearInterval(id)
  }, [reducedMotion, isPaused, isCarouselActive, faceCount, controls])

  const handleClick = (card) => {
    lastFocusedRef.current =
      typeof document !== "undefined" ? document.activeElement : null
    setActiveCard(card)
    setIsCarouselActive(false)
    controls.stop()
  }

  const handleClose = () => {
    setActiveCard(null)
    setIsCarouselActive(true)
    lastFocusedRef.current?.focus?.()
  }

  useEffect(() => {
    if (!activeCard) return
    closeButtonRef.current?.focus()

    const onKey = (e) => {
      if (e.key === "Escape") {
        handleClose()
        return
      }
      // Focus trap minimal : le dialogue ne contient que deux éléments
      // focusables (fermer, figure) — Tab boucle entre les deux.
      if (e.key === "Tab") {
        e.preventDefault()
        closeButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCard])

  if (!cards?.length) return null

  // Portalé sur document.body : un modal en position fixed ne doit jamais
  // rester descendant d'un ancêtre animé par Framer Motion (transform /
  // will-change), sans quoi "fixed" se recale sur cet ancêtre au lieu du
  // viewport.
  const modal =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence mode="wait">
            {activeCard && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={activeCard.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-6 backdrop-blur-sm"
                transition={transitionOverlay}
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Fermer l'aperçu"
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-chrome-dim text-bone transition-colors hover:border-bone sm:right-8 sm:top-8"
                >
                  ✕
                </button>
                <motion.figure
                  className="flex max-h-full max-w-3xl flex-col items-center gap-4"
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={transitionOverlay}
                >
                  <img
                    src={activeCard.full}
                    alt={activeCard.alt}
                    className="max-h-[75vh] w-auto max-w-full border border-chrome-dim/50 object-contain"
                  />
                  <figcaption className="px-4 text-center text-sm text-bone-dim">
                    {activeCard.alt}
                  </figcaption>
                </motion.figure>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null

  return (
    <div className={`relative ${className}`}>
      {modal}

      <div
        ref={containerRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        // .carousel-clip : clipping 2D SEUL (overflow: clip, repli hidden).
        // Ne jamais lui ajouter perspective, transform-style ou un
        // transform 3D — ces responsabilités vivent uniquement sur
        // .carousel-perspective / .carousel-cylinder ci-dessous.
        className="carousel-clip relative w-full max-w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") rotateBy(-stepAngle)
          if (e.key === "ArrowLeft") rotateBy(stepAngle)
        }}
      >
        <Carousel
          handleClick={handleClick}
          controls={controls}
          cards={cards}
          isCarouselActive={isCarouselActive}
          reducedMotion={reducedMotion}
          containerWidth={containerWidth}
        />
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => rotateBy(stepAngle)}
          aria-label={`Créations précédentes — ${label}`}
          className="grid h-11 w-11 shrink-0 place-items-center border border-chrome-dim text-bone transition-colors hover:border-blood hover:text-blood"
        >
          ‹
        </button>
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-chrome-dim" />
        <button
          type="button"
          onClick={() => rotateBy(-stepAngle)}
          aria-label={`Créations suivantes — ${label}`}
          className="grid h-11 w-11 shrink-0 place-items-center border border-chrome-dim text-bone transition-colors hover:border-blood hover:text-blood"
        >
          ›
        </button>
      </div>
    </div>
  )
}

export default ThreeDPhotoCarousel
