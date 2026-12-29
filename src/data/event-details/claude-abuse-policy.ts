import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-abuse-policy",
  deck: "After giving Claude permission to end a conversation, Anthropic put the customer’s side of the bargain in writing.",
  body: [
    'On October 8, <a href="https://www.anthropic.com/news/2026-usage-policy-update">Anthropic updated its Usage Policy</a>. Among the changes <a href="https://techcrunch.com/2026/10/08/anthropic-changes-usage-policy-to-ban-model-abuse-and-election-interference/">reported by TechCrunch</a> was a new prohibition on repeatedly abusing a model for no discernible purpose.',
    "That left users trying to locate the line between a policy violation and the natural end of an afternoon spent asking Claude to stop fixing the test by deleting it. Anthropic specifically exempted ordinary frustration and pushback, along with dark creative material, research and model testing.",
    "The company had already given Claude the ability to walk away from persistently abusive conversations in Claude.ai and Claude Code. The new rule made that interaction a matter of written policy.",
  ],
  receipts: [
    "The change was published October 8.",
    "It applies to extreme, repeated behavior.",
    "The stated primary response is for Claude to end the conversation.",
  ],
  reactions: [
    {
      platform: "hackernews",
      author: "bicepjai",
      meta: "Hacker News",
      quote: "Please ask Claude to be nice to me in doing its job :)",
      url: "https://news.ycombinator.com/item?id=50039915",
    },
  ],
  aftermath:
    'Anthropic <a href="https://www.anthropic.com/news/2026-usage-policy-update">said</a> it would keep relying primarily on Claude ending the chat. Anyone merely pointing out that the same bug was still there for the fifth time had the company’s blessing.',
};
