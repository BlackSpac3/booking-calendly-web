/** Copy for the not found, loading and error pages. */
export const pageStates = {
  notFound: {
    meta: { title: "Page not found" },
    title: "This door doesn't lead anywhere",
    description:
      "The page may have moved, or the address has a typo. Try one of these instead.",
    links: {
      home: "Go to the home page",
      services: "See services",
      book: "Book a visit",
    },
  },
  loading: {
    label: "Loading",
  },
  error: {
    title: "Something went wrong",
    description:
      "This page didn't load properly. Try again, or call us and we'll help you directly.",
    retry: "Try again",
    home: "Go to the home page",
  },
}
