import { useEffect, useRef } from "react"

/**
 * Adds an `is-visible` class to elements carrying `.reveal` once they enter
 * the viewport. Pure CSS handles the transition (see index.css) and
 * prefers-reduced-motion is respected there, not here.
 */
export function useReveal(deps = []) {
  const scopeRef = useRef(null)

  useEffect(() => {
    const scope = scopeRef.current
    if (!scope) return

    const targets = scope.matches?.(".reveal")
      ? [scope]
      : Array.from(scope.querySelectorAll(".reveal"))

    if (targets.length === 0) return

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scopeRef
}
