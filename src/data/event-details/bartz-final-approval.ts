import type { EventDetail } from "@/data/event-detail";

export const detail: EventDetail = {
  slug: "bartz-final-approval",
  deck: "The headline number stayed put, but the final order changed how much of the fund would reach the people who wrote the books.",
  body: [
    'Ten months after <a href="/events/pirated-books-settlement/">preliminary approval</a>, Judge Araceli Martínez-Olguín <a href="https://authorsguild.org/news/court-grants-final-approval-anthropic-copyright-settlement/">approved the settlement</a> in <em>Bartz v. Anthropic</em>. The <a href="https://apnews.com/article/74b140444023898aeba8579b6e9f0d63">Associated Press</a> reported that authors or publishers had claimed about 91% of the more than 482,000 covered books.',
    "The rough figure of $3,000 per book was never a promise of a $3,000 check for every author. Rights holders can split a work, and fees come out of the fund. Class counsel had already lowered its request to $187.5 million. The judge brought it down again to about $101.56 million.",
    "The fine print mattered as much as the price. Class members settled claims over Anthropic’s past acquisition and copying of the covered works through August 25, 2025. Future claims and disputes about what Claude outputs were a different matter.",
  ],
  receipts: [
    "$1.5 billion settlement fund.",
    "More than 482,000 books covered.",
    "10% of the reduced fee award held back pending an accounting.",
  ],
  reactions: [
    {
      platform: "news",
      author: "Justin Nelson",
      meta: "Plaintiffs’ counsel, via AP",
      quote: "We look forward to making distributions to the Class as promptly as possible.",
      url: "https://apnews.com/article/74b140444023898aeba8579b6e9f0d63",
    },
  ],
  aftermath:
    'By December the <a href="https://authorsguild.org/news/anthropic-settlement-update-next-payments-december-14/">Authors Guild</a> was announcing another round of payments. Works with unresolved disputes over the split still had to wait.',
};
