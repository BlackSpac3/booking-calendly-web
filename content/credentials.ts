/**
 * Credentials. An item reaches the live site only when `isVerified` is true;
 * until then it shows as pending in development and is hidden in production.
 * Never set the accreditation item to true for Doorzy itself unless it is on
 * the RCMP list, or the label names the accredited partner.
 */
export const credentials: {
  label: string
  isVerified: boolean
  verifyHref?: string
}[] = [
  {
    label: "Fingerprint accreditation or partner",
    isVerified: false,
    verifyHref:
      "https://rcmp.ca/en/criminal-records/criminal-record-checks/private-fingerprinting-companies-accredited-rcmp",
  },
  { label: "BC security business licence", isVerified: false },
  { label: "Privacy statement", isVerified: false },
]

export const credentialsCopy = {
  label: "Credentials",
  pendingSuffix: " (pending, hidden on the live site)",
  verify: "Verify",
}
