import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "opus-pretraining-restrictions",
  deck: "Anthropic said it could control what happened to discoveries inside its own lab, a distinction that went over particularly badly outside it.",
  body: [
    'On December 18, co-founder Sam McCandlish <a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">announced two limits</a>. Since Fable 5.2, Anthropic had been adjusting training to slow improvements on certain AI research tasks. The next Opus would also detect requests about pretraining, the first stage of building a large language model.',
    "The company said a discovery that made training much cheaper could accelerate the entire race. Inside Anthropic it could keep a discovery private, test the consequences and decide when to use it. Outside, someone else would make those decisions.",
    '<a href="https://techcrunch.com/2026/12/19/is-anthropic-restricting-ai-research-for-safety-or-to-kneecap-its-competitors/">Critics saw a competitive advantage</a> in the arrangement. One response was unusually literal. Version 1.0 of the <a href="https://github.com/the-shop/mitnc/blob/main/versions/MITNC-1.0/LICENSE">MIT + No Claude license</a> gave others broad permission to reuse a project while specifically excluding Anthropic. The <a href="https://github.com/the-shop/mitnc/blob/v1.1/README.md">next version</a> widened the protest to other labs that imposed similar restrictions.',
  ],
  receipts: [
    "Policy announced December 18. Opus 5.6 launched December 21.",
    "Flagged Opus 5.6 conversations switch to Opus 5.5 with a notice.",
    "Sonnet 5.6 lacks that classifier. Both new models have training limits.",
  ],
  reactions: [
    {
      platform: "other",
      author: "Sam McCandlish",
      meta: "Anthropic co-founder",
      quote: "Our internal research models do not have these limits, for reasons I explain below.",
      url: "https://www.anthropic.com/news/expanding-safeguards-ai-research",
    },
    {
      platform: "github",
      author: "MITNC maintainers",
      meta: "On version 1.0, in the version 1.1 README",
      quote: "excluded one named company for one announcement.",
      url: "https://github.com/the-shop/mitnc/blob/v1.1/README.md",
    },
  ],
  aftermath:
    'The <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">launch notes</a> estimated that fewer than 0.1% of sessions would trigger the switch. Unlike the <a href="/events/fable-5-research-sabotage/">June rollout</a>, this one tells the paying customer when the older model takes the wheel.',
};
