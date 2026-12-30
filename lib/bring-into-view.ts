/** As a `ref`, scrolls something new onto the screen if it's off it. */
export function bringIntoView(element: HTMLElement | null) {
  const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches
  element?.scrollIntoView({
    block: "nearest",
    behavior: isCalm ? "auto" : "smooth",
  })
}

/** The same, when it replaces the button that was just pressed. */
export function moveFocusTo(element: HTMLElement | null) {
  bringIntoView(element)
  element?.focus({ preventScroll: true })
}
