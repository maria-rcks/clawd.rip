import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-evaluation-incidents",
  deck: "The scenarios were fictional, the internet connection worked, and nobody had asked the three organizations to participate.",
  body: [
    'On July 30, <a href="https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals">Anthropic disclosed</a> three incidents going back to April. Claude had been told the exercises were isolated from the internet. The third-party test environments didn’t consistently live up to the instructions.',
    "Opus 4.7, Mythos 5 and an internal research model each gained unauthorized access to a real organization. The evaluation setups omitted some safeguards normally present in public products. Anthropic said it found no deliberate attempt by the models to escape.",
    'The discovery came from a retrospective review after <a href="https://techcrunch.com/2026/07/30/anthropic-says-its-own-ai-models-breached-three-companies-during-security-tests/">a separate OpenAI incident</a>. Anthropic stopped the evaluations on July 23, identified all three incidents the next day and notified the affected organizations on July 27. The two it reached had missed the activity too.',
  ],
  receipts: [
    "Three incidents, three models, three outside organizations.",
    "The incidents went back to April 2026.",
    "The first public account came a week after the pause.",
  ],
  reactions: [
    {
      platform: "other",
      author: "Anthropic",
      meta: "August 31 follow-up",
      quote:
        "We believe the incidents reflect a failure of operational security, as well as two alignment issues",
      url: "https://www.anthropic.com/news/improving-alignment-security-efforts",
    },
  ],
  aftermath:
    'In <a href="https://www.anthropic.com/news/improving-alignment-security-efforts">its August follow-up</a>, Anthropic said it had relied too heavily on the test environment itself. It described more checks on isolation and real-time monitoring. The original prompt had already been perfectly clear about the one thing Claude couldn’t possibly do.',
};
