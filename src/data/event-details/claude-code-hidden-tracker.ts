import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "claude-code-hidden-tracker",
  deck: "An anti-abuse experiment that started in March became public in July, courtesy of somebody outside Anthropic.",
  body: [
    'A developer going by Thereallo found Claude Code concealing signals about users’ time zones, proxies and possible connections to Chinese AI labs in otherwise ordinary requests. <a href="https://arstechnica.com/tech-policy/2026/07/anthropic-outed-for-claude-tracker-that-secretly-monitored-chinese-users/">Ars Technica</a> reported that the markers were easy to miss even for someone reading the text.',
    "Anthropic engineer Thariq Shihipar said the company was trying to catch unauthorized resellers and protect against competitors copying Claude through its outputs. He said stronger defenses had since made the experiment redundant.",
    "That explained why Anthropic wanted to know where the requests came from. It left a rather good question about why customers had to reverse engineer a prompt to find out what their software was telling Anthropic.",
  ],
  receipts: [
    "Anthropic dated the experiment to March 2026.",
    "The client was Claude Code.",
    "The signals were clues about a connection, not proof of who was typing.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Thereallo",
      meta: "Via Ars Technica",
      quote: "serious breach of user trust",
      url: "https://arstechnica.com/tech-policy/2026/07/anthropic-outed-for-claude-tracker-that-secretly-monitored-chinese-users/",
    },
    {
      platform: "news",
      author: "Thariq Shihipar",
      meta: "Anthropic, via Ars Technica",
      quote: "actually been meaning to take this down for a while",
      url: "https://arstechnica.com/tech-policy/2026/07/anthropic-outed-for-claude-tracker-that-secretly-monitored-chinese-users/",
    },
  ],
  aftermath:
    'Anthropic pulled the tracker. <a href="https://www.tomshardware.com/tech-industry/artificial-intelligence/alibaba-bans-anthropics-claude-code-after-an-alleged-hidden-china-detection-backdoor-is-uncovered-employees-told-to-switch-to-qoder-as-the-rift-between-the-firms-widens">Tom’s Hardware reported</a> that Alibaba subsequently barred employees from using Claude Code for work. A different device check would surface in <a href="https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude">Claude Desktop</a> in December.',
};
