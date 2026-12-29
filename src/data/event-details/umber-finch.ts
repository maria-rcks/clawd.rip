import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "umber-finch",
  deck: "Anthropic wanted to know whether customers were reselling Claude accounts. Customers wanted to know why Claude was looking at their antivirus settings.",
  body: [
    'Between December 15 and 27, Anthropic ran an undisclosed device check on a subset of personal Claude Desktop accounts. The component’s name was <em>Umber Finch</em>. By the time <a href="https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-disables-hidden-claude-desktop-device-inspection-test-following-spyware-accusations-umber-finch-component-could-tally-keypresses-check-open-ports-and-scan-hardware-to-detect-misuse">users were calling it spyware</a>, the people who installed the app were learning what it could do from people who had taken it apart.',
    'In its <a href="https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude">account of the test</a>, Anthropic said it was trying to spot account farms and resellers. Depending on the device, it collected hashed machine identifiers, hardware details, disk encryption and antivirus status, whether a VPN or proxy was in use, and whether an employer or school managed the computer.',
    'An <a href="https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool">Axios review of the Mac and Windows apps</a> found that the code could also count key presses and mouse activity inside Claude over five-second intervals. The reporters found no opt-out and couldn’t establish which of those signals reached Anthropic. Counting presses is different from recording what someone typed. Anthropic says the test never read typed text, documents or chats.',
    "The file itself came with a particularly unhelpful twist. Claude Desktop created it when it asked the server whether to run the check. Finding Umber Finch on disk therefore couldn’t tell you whether the server had said yes.",
  ],
  receipts: [
    "The desktop test ran December 15–27, 2026.",
    "Anthropic says it reached fewer than 10% of Free, Pro, Max and Ultra accounts using the app.",
    "A personal account on a work laptop could be included. Team, Enterprise, API and terminal Claude Code were excluded.",
    "Anthropic says it is deleting the collected data, subject to legal retention requirements.",
  ],
  reactions: [
    {
      platform: "news",
      author: "George Kurtz",
      meta: "CrowdStrike CEO, via Axios",
      quote: "Trust. Earned in drips. Lost in buckets",
      url: "https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool",
    },
    {
      platform: "other",
      author: "Anthropic",
      meta: "Claude Help Center",
      quote:
        "this code was broader than the test required, and could have allowed for access to data that we did not collect.",
      url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude",
    },
  ],
  aftermath:
    'Anthropic disabled the check. <a href="https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool">Axios</a> confirmed the component was gone from the latest Mac and Windows builds. Anthropic also <a href="https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude">disclosed related mobile tests</a>, said those were off and promised app updates to remove the code. It was the second time in six months users had learned about an anti-abuse experiment only after <a href="https://arstechnica.com/tech-policy/2026/07/anthropic-outed-for-claude-tracker-that-secretly-monitored-chinese-users/">someone spotted it in the client</a>.',
};
