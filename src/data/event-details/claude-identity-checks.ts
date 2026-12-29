import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-identity-checks",
  deck: "Claude could ask for proof of identity, and the person checking the photo worked for a company called Persona.",
  body: [
    'In June, <a href="https://techcrunch.com/2026/06/22/anthropic-says-claude-may-want-to-see-your-id/">TechCrunch asked Anthropic</a> about new privacy language allowing age or identity checks. The company pointed to an appeals change for a small group of flagged accounts. Verification could give those users another shot at access instead of an outright ban.',
    'The <a href="https://support.claude.com/en/articles/14328960-identity-verification-on-claude">verification instructions</a> also describe checks tied to particular capabilities, account integrity and compliance. An individual may need a physical photo ID and a camera for a live selfie.',
    "That left a practical privacy question for the unlucky user. Who keeps the picture? Anthropic says Persona holds the images. Anthropic can review records through Persona for purposes such as appeals and says it does not keep its own copy of the photos or train Claude on the verification data.",
  ],
  receipts: [
    "The June explanation concerned appeals for flagged accounts.",
    "The verification partner is Persona Identities.",
    "The requirement depends on the account and use case.",
  ],
  reactions: [
    {
      platform: "hackernews",
      author: "I_am_tiberius",
      meta: "Hacker News, on being prompted during signup",
      quote:
        "I remember that they requested a telephone number 2 years ago, which was already way too much.",
      url: "https://news.ycombinator.com/item?id=50356209",
    },
  ],
  aftermath:
    'The <a href="https://support.claude.com/en/articles/14328960-identity-verification-on-claude">help page</a> describes retries for failed checks. A blurry photo can be fixed with better lighting. An objection to handing over the photo is a different support ticket.',
};
