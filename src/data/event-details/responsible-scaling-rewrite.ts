import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "responsible-scaling-rewrite",
  deck: "The company that wrote its own stopping rule rewrote it once it was clear the rest of the industry might keep going.",
  body: [
    'The point of a stopping rule is to decide what to do <em>before</em> the next model is too tempting to pass up. In 2023, Anthropic tied further development to having safeguards ready for dangerous new capabilities. <a href="https://time.com/7380854/exclusive-anthropic-drops-flagship-safety-pledge/">TIME reported</a> that the company dropped that blanket commitment in February.',
    'In <a href="https://www.anthropic.com/news/responsible-scaling-policy-v3">version 3.0</a>, Anthropic argued that a unilateral pause could hand the lead to a less careful rival. It distinguished commitments it could make on its own from precautions it wanted competitors and governments to adopt together.',
    "In exchange, the public got more paperwork worth reading. Anthropic promised safety roadmaps laying out the work ahead and recurring reports on how much risk remained. Chris Painter at the independent evaluator METR welcomed the disclosures but worried about danger creeping up without a clear point at which someone had to stop.",
  ],
  receipts: [
    "Original policy published in 2023.",
    "Version 3.0 took effect February 24, 2026.",
    "Risk reports were promised every three to six months.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Chris Painter",
      meta: "METR, via TIME",
      quote:
        "This is more evidence that society is not prepared for the potential catastrophic risks posed by AI.",
      url: "https://time.com/7380854/exclusive-anthropic-drops-flagship-safety-pledge/",
    },
  ],
  aftermath:
    "The next risk report could tell readers that a safeguard was behind schedule. The harder question was which training run would have to wait for it.",
};
