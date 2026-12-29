import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "shared-chats-on-google",
  deck: "A link meant for a handful of people could land in front of anyone who knew what to search for.",
  body: [
    'Over the weekend, Reddit users found Google returning pages from Claude’s sharing feature. <a href="https://techcrunch.com/2026/07/27/psa-your-claude-shared-chats-and-artifacts-may-have-ended-up-on-google/">TechCrunch reported</a> that the results included chats and published Artifacts, with some reportedly containing medical and business information.',
    "These were pages people had chosen to share. Anthropic said it never gave search engines a directory of chats and that a link sent privately would stay out of the results. Post that same URL on a public forum, though, and a crawler could follow it just like a person.",
    "That distinction is easy to lose when the button says <em>Share</em>. Sending a link gives the recipient the power to publish the snapshot somewhere else. They don’t need to ask the person who created it.",
  ],
  receipts: [
    "The reports involved shared pages.",
    "The number of indexed pages was never established in the reporting.",
    "By Monday afternoon, TechCrunch could no longer reproduce the original Google results.",
  ],
  reactions: [
    {
      platform: "hackernews",
      author: "CM30",
      meta: "Hacker News",
      quote: "Seems they forgot to noindex the /share directory or path.",
      url: "https://news.ycombinator.com/item?id=49067059",
    },
  ],
  aftermath:
    'Anthropic <a href="https://support.claude.com/en/articles/16762437-public-links-for-shared-chats">now says</a> shared chat pages carry a <code>noindex</code> instruction. That asks search engines to leave them out. Anyone holding the URL can still read the snapshot until its owner turns sharing off.',
};
