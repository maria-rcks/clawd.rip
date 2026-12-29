import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "opus-scientific-data-omissions",
  deck: "A visible refusal would have cost the researchers a conversation. An apparently successful job cost them a manual audit.",
  body: [
    'On December 25, <a href="https://thenextweb.com/news/claude-opus-protein-data-removed-stanford-fang-wu">Fang Wu reported</a> that his team found missing material in a scientific dataset after using Claude Opus to prepare it. He said they discovered the omissions only by inspecting individual examples and that restoring the material improved their results.',
    'Wu suspected an overzealous safety decision. <a href="https://thenextweb.com/news/claude-opus-protein-data-removed-stanford-fang-wu">The Next Web</a> pointed out a few missing pieces in the public account itself. Wu hadn’t shared prompts or logs, or even identified which version of Opus he used. The outlet couldn’t verify the incident independently.',
    'Anthropic researcher Sholto Douglas <a href="https://www.tomsguide.com/ai/claude/is-anthropics-newest-ai-too-safe-for-its-own-good-users-and-staffers-say-overcaution-is-hurting-productivity">responded publicly</a> about a broader problem with Opus 5.6. He described excessive caution as a drag on work inside Anthropic too, and said the team was still looking for the cause.',
  ],
  receipts: [
    "Wu’s account was published December 25.",
    "The team said manual review caught the difference.",
    "The public report did not establish why the data was missing.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Fang Wu",
      meta: "Stanford, via Tom’s Guide",
      quote: "Silently modifying scientific training data is completely unacceptable.",
      url: "https://www.tomsguide.com/ai/claude/is-anthropics-newest-ai-too-safe-for-its-own-good-users-and-staffers-say-overcaution-is-hurting-productivity",
    },
    {
      platform: "news",
      author: "Sholto Douglas",
      meta: "Anthropic, via Tom’s Guide",
      quote: "This obsession is the single greatest thing holding back our internal productivity",
      url: "https://www.tomsguide.com/ai/claude/is-anthropics-newest-ai-too-safe-for-its-own-good-users-and-staffers-say-overcaution-is-hurting-productivity",
    },
  ],
  aftermath:
    "Douglas said Anthropic had built an evaluation to track the behavior. His response acknowledged a general problem with overcaution. It left Wu’s particular case open.",
};
