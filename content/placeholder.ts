/** Copy the client hasn't supplied yet is written as "[What it is]". */
export function isPlaceholder(value: string) {
  return /\[[^\]]+\]/.test(value)
}
