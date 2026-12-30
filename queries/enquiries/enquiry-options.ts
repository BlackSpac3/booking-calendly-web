import { ENQUIRY_MUTATIONS } from "../../lib/api/routes/enquiries/enquiry-routes.ts"
import { createMutationOptions } from "../factories/mutation-options-factory.ts"

export const enquiryMutations = createMutationOptions(ENQUIRY_MUTATIONS, [
  "enquiries",
])
