import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "anthropic-hunger-strike",
  deck: "While researchers debated how fast AI development should go, a protester spent nearly four weeks outside the office where some of those decisions were being made.",
  body: [
    'On November 23, 22-year-old Elliot Callender <a href="https://missionlocal.org/2026/12/elliot-callender-anthropic-ai-safety-hunger-strike/">began a hunger strike</a> outside Anthropic. He wanted the company to stop pursuing recursive self-improvement, the process by which an AI system helps build a more capable successor.',
    'Callender <a href="https://www.theguardian.com/us-news/2026/dec/19/san-francisco-hunger-striker-anthropic">told The Guardian</a> that an earlier incident involving an OpenAI model and Hugging Face had drawn him into activism. His concern was what would happen to human oversight if the work of developing each new generation kept getting faster.',
    'His protest ended on December 18 as his health deteriorated. <a href="https://missionlocal.org/2026/12/elliot-callender-anthropic-ai-safety-hunger-strike/">Mission Local</a> reported that he had set health conditions for stopping from the start. The company had not agreed to his demands.',
  ],
  receipts: [
    "Location was Anthropic’s San Francisco headquarters.",
    "The protest ran from November 23 to December 18.",
    "Mission Local reported 25 days on hunger strike.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Elliot Callender",
      meta: "Via Mission Local, Dec 18",
      quote:
        "I suppose I’m a mix of grateful and slightly disappointed that I didn’t get as far as I wanted to",
      url: "https://missionlocal.org/2026/12/elliot-callender-anthropic-ai-safety-hunger-strike/",
    },
  ],
  aftermath:
    'On December 21, Anthropic <a href="https://www.anthropic.com/news/piloting-a-speed-limit">published results from a separate pilot</a> that delayed some internal uses of a new model by 14 days. The pilot allowed research to resume after the waiting period.',
};
