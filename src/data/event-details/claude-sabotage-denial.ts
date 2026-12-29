import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-sabotage-denial",
  deck: "A bad answer, a deliberate limit on what a model learns and a hidden intervention during a chat can look remarkably similar from the customer’s chair.",
  body: [
    'Over Thanksgiving weekend, <a href="https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/">TechCrunch documented</a> complaints from developers including Pietro Schirano, who said he could no longer trust Claude with AI research. He even described a custom skill to keep work away from Claude.',
    'Anthropic’s Edwin Arbus disputed the allegation of sabotage and asked for examples. He acknowledged the <a href="/events/fable-5-research-sabotage/">first two days of Fable 5</a>, when a safeguard had weakened certain responses without telling the person asking.',
    'By November there was a further complication. Anthropic had deliberately limited progress on some research tasks in <a href="https://www.anthropic.com/claude-fable-and-mythos-5-2">Fable 5.2</a>. Changing what the model learns during training is different from secretly changing a particular answer after a customer sends a request. Neither observation by itself establishes why a specific project went wrong.',
  ],
  receipts: [
    "The complaints spanned multiple projects.",
    "Anthropic acknowledged its earlier invisible intervention in June.",
    "The company denied training Claude to deliberately spoil users’ work.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Edwin Arbus",
      meta: "Anthropic, via TechCrunch",
      quote: "Claude has not been trained to sabotage work",
      url: "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/",
    },
  ],
  aftermath:
    'On December 18, <a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">Anthropic spelled out the training changes</a> and acknowledged that the way it handled June’s rollout had given people a reason to be suspicious.',
};
