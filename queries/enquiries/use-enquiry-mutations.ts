import { useMutation } from "@tanstack/react-query"

import { enquiryMutations } from "./enquiry-options"

export const useSendEnquiryMutation = () => useMutation(enquiryMutations.send())
