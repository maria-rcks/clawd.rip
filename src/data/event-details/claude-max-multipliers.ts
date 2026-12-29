import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-max-multipliers",
  deck: "Claude Max was billed by the month, advertised with a multiplier and rationed on two different clocks.",
  body: [
    'Karl Kahn and Solomon Smith <a href="https://the-decoder.com/class-action-lawsuit-accuses-anthropic-of-overselling-claude-subscriptions-with-deceptive-usage-multipliers/">challenged the sales pitch</a> for the $100 and $200 Max plans. Their argument was simple enough. If the bill comes once a month, a customer could reasonably expect the advertised multiple of Pro usage over that month.',
    "Anthropic pointed to a disclosure saying the multiplier applied per five-hour session. A separate weekly cap could intervene long before a subscriber got the same multiple over a full week. For Sonnet 4, the plaintiffs estimated weekly multiples of 3.5 and 6 respectively. Those estimates concerned the plans in the lawsuit.",
    'The <a href="https://www.govinfo.gov/content/pkg/USCOURTS-cand-3_26-cv-05763/pdf/USCOURTS-cand-3_26-cv-05763-1.pdf">November 6 order</a> put some distance on the fine print. The per-session explanation was two links away from the main sales pages, along a route a buyer never had to take to complete checkout.',
  ],
  receipts: [
    "Kahn v. Anthropic, Northern District of California, 3:26-cv-05763-AGT.",
    "Two clocks governed usage, a five-hour session and a weekly cap.",
    "The court allowed the contract and negligent misrepresentation claims to proceed.",
  ],
  reactions: [
    {
      platform: "other",
      author: "Judge Alex G. Tse",
      meta: "November 6 order, page 1",
      quote: "The advertising in question is plausibly misleading, so the case will move forward.",
      url: "https://www.govinfo.gov/content/pkg/USCOURTS-cand-3_26-cv-05763/pdf/USCOURTS-cand-3_26-cv-05763-1.pdf",
    },
  ],
  aftermath:
    "Smith’s consumer remedies claim also survived. The court dismissed several other claims with leave to amend. The ruling let the case proceed without deciding liability or awarding subscribers a refund.",
};
