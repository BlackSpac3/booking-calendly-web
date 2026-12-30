export type Question = { id: string; question: string; answer: string }

type FaqItem = Omit<Question, "answer"> & {
  answer: string | ((cityList: string) => string)
}

/** Every common question. Pages choose which to show by id. */
export const faq: FaqItem[] = [
  {
    id: "appointment",
    question: "Do I need an appointment?",
    answer:
      "Yes. We're mobile, so there's nowhere to walk in. Pick a service, city and time, and we'll confirm it with you.",
  },
  {
    id: "where",
    question: "Do you come to me? Where?",
    answer: (cityList) =>
      `Yes, every appointment is at your door. We cover ${cityList}.`,
  },
  {
    id: "days",
    question: "Which days are you in my city?",
    answer:
      "It depends on the week. Choose Book now, pick your service and city, and you'll see every open day.",
  },
  {
    id: "travel-fee",
    question: "Is there a travel fee?",
    answer:
      "It depends on where you are. We tell you the exact amount when we confirm your request, so you can decide before anything is booked.",
  },
  {
    id: "id",
    question: "What ID do I need?",
    answer:
      "Two pieces of valid government ID, and at least one must have your photo. A passport, driver's licence or PR card all work as photo ID.",
  },
  {
    id: "results",
    question: "How long until I get my results?",
    answer:
      "That part is up to the RCMP. Clean electronic results are usually back in about 3 business days. If a file needs manual review, it can take much longer.",
  },
  {
    id: "rcmp-fee",
    question: "Is there an RCMP fee?",
    answer:
      "Certified checks carry a $25 federal fee. It is waived for some people, including citizenship and immigration applicants and eligible volunteers.",
  },
  {
    id: "groups",
    question: "Can you do our whole team on site?",
    answer:
      "Yes. We run group days for employers, care homes, schools and security firms. Tell us how many people and where.",
  },
  {
    id: "urgent",
    question: "I need it urgently. What do I do?",
    answer:
      "Request it as urgent and include your deadline. Someone will be in contact with you shortly.",
  },
  {
    id: "affidavit",
    question: "Can you commission my affidavit?",
    answer:
      "In BC, only certain people can do this for the public. Tell us what the document is and we will confirm what we can arrange.",
  },
  {
    id: "not-sure",
    question: "I'm not sure which service I need. Can you help?",
    answer:
      "Yes. Tell us who asked you for it, such as an employer, IRCC or a law firm, and we'll work out what you need before we book.",
  },
  {
    id: "payment",
    question: "How do I pay?",
    answer: "[Payment methods]. Nothing is charged online.",
  },
]

/** The questions with these ids, in the order given. */
export const pickQuestions = (ids: string[], cityList: string): Question[] =>
  ids.flatMap((id) =>
    faq
      .filter((item) => item.id === id)
      .map(({ answer, ...item }) => ({
        ...item,
        answer: typeof answer === "string" ? answer : answer(cityList),
      }))
  )
