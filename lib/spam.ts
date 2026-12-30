/** Hidden field that people never fill in. Bots usually do. */
export const HONEYPOT = "website"
export const isSpam = (data: FormData) => Boolean(data.get(HONEYPOT))
