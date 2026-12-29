import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-text-watermarks",
  deck: "Claude can leave a statistical trace in a sentence without adding a single visible character to the end of it.",
  body: [
    'By August 12, <a href="https://techcrunch.com/2026/08/12/some-claude-users-are-mad-that-anthropics-new-watermarks-will-catch-them-cheating-at-their-jobs-classes/">users were pushing back</a> on Anthropic’s plans to mark generated text. A document can go through a dozen human drafts and one pass through Claude. A detector gets the finished document. It doesn’t get the drafts.',
    'Anthropic <a href="https://www.anthropic.com/news/claude-text-watermark">explained the mechanism</a> two days later. When several words would work equally well, the model slightly favors certain choices. Across enough text, those preferences can add up to a detectable signal. A light proofreading pass might leave too few choices to detect anything.',
    "Developers asked what happened when the answer had to be exact. Anthropic said the watermark leaves necessary code alone but can affect discretionary wording, including comments. The signal says nothing about the author’s identity, account or conversation.",
  ],
  receipts: [
    "Supported models and platforms vary.",
    "Detection estimates whether Claude contributed text.",
    "A positive result cannot say how much work the human did.",
  ],
  reactions: [
    {
      platform: "hackernews",
      author: "simonw",
      meta: "Hacker News",
      quote: "A lot of my interactions with Claude return pretty precise text.",
      url: "https://news.ycombinator.com/item?id=49250569",
    },
  ],
  aftermath:
    'The <a href="https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content">help center</a> lists educational institutions among the organizations eligible for detection access. The question a teacher actually wants answered, who did the work, still requires a conversation.',
};
