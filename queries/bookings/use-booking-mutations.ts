import { useMutation } from "@tanstack/react-query"

import { bookingMutations } from "./booking-options"

export const useReviewBookingMutation = () =>
  useMutation(bookingMutations.review())

export const useCreateBookingMutation = () =>
  useMutation(bookingMutations.create())
