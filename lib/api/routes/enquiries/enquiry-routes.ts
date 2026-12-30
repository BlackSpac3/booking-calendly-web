import { defineMutation } from "../../route-types.ts"
import type { Enquiry } from "./enquiry-routes.types.ts"

export const ENQUIRY_MUTATIONS = {
  /** Has no protection against duplicates: every send is another email. */
  send: defineMutation<Enquiry, { message: string }>({
    request: (data) => ({
      method: "POST",
      url: "/v2/submitCustomerEnquiry",
      data,
    }),
  }),
}
