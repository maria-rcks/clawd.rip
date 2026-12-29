import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "researchers-quit-over-ai-race",
  deck: "People who had worked on the models were asking who gave their employers permission to run the experiment.",
  body: [
    'Joe Benton left Anthropic in late August for the independent evaluator METR. <a href="https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/">In his account</a>, the danger was the scale of the risk that a few companies were imposing on everybody else.',
    'In September, <a href="https://techcrunch.com/2026/09/09/gambling-with-our-lives-anthropic-researcher-quits-warns-against-self-improving-ai/">Jacob Coxon went further</a>. He had worked on pretraining at both OpenAI and Anthropic. His worry was recursive self-improvement, the prospect that increasingly capable models could speed up the development of their successors faster than people could work out how to control them.',
    "Coxon thought people at Anthropic understood the stakes and had convinced themselves they needed to win the race because they couldn’t trust anyone else to win it. Every other lab is free to reach the same conclusion.",
  ],
  receipts: [
    "Benton moved to METR in August.",
    "Coxon’s public departure was reported on September 9.",
    "Their warnings concerned the direction of development and its risks.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Joe Benton",
      meta: "Via TechCrunch",
      quote: "AI companies are on track to impose an unprecedented level of risk on society.",
      url: "https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/",
    },
    {
      platform: "news",
      author: "Jacob Coxon",
      meta: "Via TechCrunch",
      quote:
        "Accepting this race and entering the “endgame” is a hubristic gamble that should not be launched from a private company’s Slack.",
      url: "https://techcrunch.com/2026/09/09/gambling-with-our-lives-anthropic-researcher-quits-warns-against-self-improving-ai/",
    },
  ],
  aftermath:
    'In December, Anthropic <a href="https://www.anthropic.com/news/piloting-a-speed-limit">reported on a pilot</a> that held back its newest model from some internal research for 14 days. The company still got to pick the length of the pause.',
};
