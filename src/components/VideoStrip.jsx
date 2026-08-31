import { useEffect, useRef, useState } from "react"
import { VIDEOS } from "../data/videos"
import { useReveal } from "../hooks/useReveal"

function VideoCard({ video }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (inView && !reducedMotion) {
      el.play?.().catch(() => {})
    } else {
      el.pause?.()
    }
  }, [inView, reducedMotion])

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden chrome-border bg-ink-2">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={video.poster}
        className="h-full w-full object-cover"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4">
        <p className="text-xs text-bone-dim">{video.caption}</p>
      </div>
    </div>
  )
}

export function VideoStrip() {
  const scopeRef = useReveal()

  return (
    <section ref={scopeRef} className="border-b border-chrome-dim/40 bg-ink-2 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-xl">
          <p className="text-eyebrow text-xs text-chrome">En mouvement</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Le geste, pas juste le résultat.</h2>
          <p className="mt-5 text-bone-dim">
            Extraits vidéo tirés du compte du studio — le chrome et le
            relief 3D se voient mieux en mouvement qu'en photo figée.
          </p>
        </div>

        <div className="reveal mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
          {VIDEOS.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </div>
    </section>
  )
}
