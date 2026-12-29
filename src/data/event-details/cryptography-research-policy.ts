import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "cryptography-research-policy",
  deck: "Anthropic drew a line around prohibited research and warned mathematicians that the software enforcing it might draw a bigger one.",
  body: [
    'On December 8, <a href="https://claude.com/changelog/cyber-safeguards-cryptanalysis">Anthropic changed its rules</a> to bar the use of Claude to develop new ways of breaking widely used cryptography. <a href="https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/">TechCrunch reported</a> that the restriction extended even to researchers who had already gone through the company’s verification process.',
    "Anthropic said the policy left room for routine software work such as adding encryption to an application. It also conceded that the automated checks could interrupt allowed research in fields as broad as number theory and computational complexity.",
    "The distinction matters to anyone budgeting time for a project. A university can check the written policy before paying for access. It can’t tell from that policy alone which perfectly ordinary question is going to bring a session to a halt.",
  ],
  receipts: [
    "Initial rollout on Opus 5.5, Fable 5.2 and Mythos 5.2.",
    "The Cyber Verification Program offered no exemption.",
    "Anthropic estimated an impact below 0.006% of all Opus sessions.",
  ],
  reactions: [
    {
      platform: "other",
      author: "Anthropic",
      meta: "December 8 changelog",
      quote:
        "The safeguards may block some non-violative work, including the design of new cryptography and math research that overlaps with it",
      url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis",
    },
  ],
  aftermath:
    "Anthropic promised to label affected requests. Its estimate used every Opus session as the denominator, which tells a mathematician very little about the odds in their own department.",
};
