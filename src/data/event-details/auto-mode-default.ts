import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "auto-mode-default",
  deck: "Anthropic counted a permission prompt as an interruption, while some developers counted it as the last chance to steer.",
  body: [
    'Starting August 14, <a href="https://claude.com/changelog/claude-code-auto-mode-default">Claude Code changed the default</a> for new sessions on three paid plans. In auto mode a separate classifier reviews proposed actions. Routine work goes ahead, while a blocked action can send Claude looking for another route or back to the user for permission.',
    '<a href="https://claude.com/resources/articles/auto-mode-default-in-claude-code">Anthropic’s case</a> was that people get tired of clicking yes. Its tests found automated checks better at catching dangerous commands than manual review. It also stopped charging those subscribers for the extra classifier tokens on August 7.',
    "One thing the classifier isn’t hired to catch is a perfectly harmless change nobody wanted. A developer watching permission requests can notice Claude setting off to build an extra feature before getting the bill for it.",
  ],
  receipts: [
    "The August change covered Pro, Max and Team.",
    "A pinned default stayed in place.",
    "Three consecutive blocks or twenty in a session send Claude Code back to manual approvals.",
  ],
  reactions: [
    {
      platform: "hackernews",
      author: "Retr0id",
      meta: "Hacker News",
      quote:
        "I'm not even reading the commands, just checking it's going in vaguely the right direction.",
      url: "https://news.ycombinator.com/item?id=49240671",
    },
  ],
  aftermath:
    'Users could still choose manual approvals. On October 22 <a href="https://claude.com/resources/articles/auto-mode-default-in-claude-code">Anthropic announced</a> that the automatic default would spread to new sessions in most Claude apps the following week.',
};
