import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "consumer-training-choice",
  deck: "The prompt that let you get back to work also asked if your work could help train the next Claude.",
  body: [
    'Anthropic’s <a href="https://www.anthropic.com/news/updates-to-our-consumer-terms">August update</a> asked Free, Pro and Max users whether it could use their conversations and Claude Code sessions to improve its models. Existing customers had until October 8 to make the choice as part of accepting the new terms.',
    'The small switch did two jobs. Turning on model improvement also extended the retention period for eligible data to five years. <a href="https://techcrunch.com/2025/08/28/anthropic-users-face-a-new-choice-opt-out-or-share-your-data-for-ai-training/">TechCrunch</a> contrasted that with the previous 30-day default for consumer data, subject to safety and legal exceptions.',
    "The word <em>resumed</em> did a lot of work. Opening a fresh chat was easy enough to understand. Going back to an old project and continuing the conversation could put it under the new setting too.",
  ],
  receipts: [
    "Free, Pro and Max were covered by the change.",
    "The five-year window depended on allowing model improvement.",
    "Commercial terms and API use were outside this update.",
  ],
  reactions: [
    {
      platform: "hackernews",
      author: "troad",
      meta: "Aug 29, 2025",
      quote:
        "the fact that it's opt-in by default and made to look like a simple T/C update prompt leaves a sour taste in my mouth.",
      url: "https://news.ycombinator.com/item?id=45062852",
    },
  ],
  aftermath:
    'Anthropic let people <a href="https://www.anthropic.com/news/updates-to-our-consumer-terms">change the setting</a> later. Accepting the terms and agreeing to training were separate decisions, even if they arrived on the same screen.',
};
