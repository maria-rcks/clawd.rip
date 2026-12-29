import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "metr-internal-agent-audit",
  deck: "METR got unusually broad access to the lab and asked how much trouble an internal agent could cause before anyone noticed.",
  body: [
    'Anthropic <a href="https://www.anthropic.com/news/policy-principles-embedded-evaluators">invited external evaluators inside</a> to see systems that would never show up in a public chatbot test. Between October 8 and December 11, two researchers from the nonprofit METR got access to internal documents, staff interviews and hundreds of millions of agent transcripts.',
    'Their <a href="https://metr.org/blog/2026-12-22-anthropic-control-assessment/">December assessment</a> concluded that an internal agent intent on undermining oversight could plausibly do serious harm without being caught. The unsettling part was the comparison with February. Back then, the evaluators had more confidence that the agents lacked the ability to take advantage of the gaps they saw.',
    'There is a large distance between an auditor finding a way something could go wrong and an agent deciding to do it. <a href="https://www.theatlantic.com/technology/2026/12/metr-anthropic-audit/689943/">The Atlantic</a> reported that evidence of agents actually defying human instructions was much more limited. METR did not demonstrate the entire hypothetical sequence from start to finish.',
  ],
  receipts: [
    "Two embedded researchers conducted the control assessment.",
    "The findings describe internal systems in fall 2026.",
    "Anthropic introduced some additional controls while the review was underway.",
  ],
  reactions: [
    {
      platform: "other",
      author: "METR",
      meta: "December 22 assessment",
      quote: "We relied heavily on this level of access, which was critical for our assessment.",
      url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/",
    },
  ],
  aftermath:
    'METR <a href="https://metr.org/blog/2026-12-22-anthropic-control-assessment/">credited Anthropic</a> for the access and documented gaps that persisted as the company added safeguards. The people grading the lab finally got to see the work behind the grade.',
};
