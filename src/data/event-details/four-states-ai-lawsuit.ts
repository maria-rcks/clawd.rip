import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "four-states-ai-lawsuit",
  deck: "The states wanted independent reviewers with the power to make a launch wait.",
  body: [
    'On December 16, Rhode Island, Kentucky, New Hampshire and New Mexico <a href="https://riag.ri.gov/media/9586/download">filed suit in federal court</a> against nine AI developers. They sought outside review of high-risk development and deployment, disclosure of incidents and near misses, and a commitment of at least 10% of computing resources to safety research.',
    'One supporting account came from former Anthropic researcher Mrinank Sharma. <a href="https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/">According to TechCrunch</a>, he said the company narrowed a security requirement eight days before releasing Opus 4 in May 2025. He suspected launch pressure played a role and expressly acknowledged he couldn’t be sure.',
    'Anthropic opposed the lawsuit. It <a href="https://apnews.com/article/c04a27399f3094ae1889776549b9e252">told the Associated Press</a> it already tests models, publishes results and brings in independent evaluators. The company also said it favored a legal requirement for outside evaluation. The dispute was over how much power those outsiders should have.',
  ],
  receipts: [
    "Case 1:26-cv-00944, U.S. District Court for Rhode Island.",
    "Four states sued nine companies.",
    "The 10% computing requirement was requested relief, not a court order.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Mrinank Sharma",
      meta: "Sworn statement quoted by TechCrunch",
      quote:
        "If a safety commitment can be rewritten days before it takes effect, without reasons and accountability, it does not function as a commitment",
      url: "https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/",
    },
  ],
  aftermath:
    "The states asked for a third party with the power to delay a launch. Anthropic supported outside review and opposed the suit. That left the court to decide who, if anyone, gets a veto.",
};
