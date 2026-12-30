/** As a `ref`, scrolls something new onto the screen if it's off it. */
export function bringIntoView(element: HTMLElement | null) {
  const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches
  element?.scrollIntoView({
    block: "nearest",
    behavior: isCalm ? "auto" : "smooth",
  })
}
