import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-code-weekly-boost",
  deck: "Anthropic measured the increase from before the promotion, while subscribers were comparing it with last week.",
  body: [
    '<a href="https://x.com/ClaudeDevs/status/2093742321473065266">Claude’s developers announced</a> a permanent increase for Pro, Max, Team and seat-based Enterprise. The awkward bit was the starting point. Subscribers had already spent months working with a bigger temporary allowance.',
    'Give the original week 100 imaginary units. During the promotion those became 150. On September 14 they became 125. The <a href="https://the-decoder.com/anthropics-claude-code-limit-change-is-a-raise-on-paper-but-a-cut-in-practice/">roughly 17% drop</a> comes from dividing the missing 25 by the 150 people had been using.',
    "Both percentages check out. Only one of them tells you whether the workload that fit inside last week’s subscription will still fit this week.",
  ],
  receipts: [
    "Before the promotion, 100 units in this example.",
    "During the promotion, 150.",
    "From September 14, 125, or five sixths of the promotional allowance.",
  ],
  reactions: [
    {
      platform: "hackernews",
      author: "gs17",
      meta: "Hacker News",
      quote: "They're permanently raising it by less than a current temporary raise.",
      url: "https://news.ycombinator.com/item?id=49491631",
    },
  ],
  aftermath:
    "The permanent increase preserved half the promotional bonus. It also gave subscribers a reason to read every future announcement of an increase all the way down to the baseline.",
};
