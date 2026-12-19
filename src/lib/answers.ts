import { siteHost } from "./brand";
import { href } from "./paths";
import { requireTool } from "./tools";

/**
 * Pages in the shapes “best free …”, “alternatives to …”, and “X vs Y”.
 * Third-party sentences were read from the official pages in `sources` on 19 December 2026.
 * Directory rows keep their own verified dates. This file does not rewrite them.
 */
export const pagesReadOn = "19 December 2026";
export const answerCheckedLabel = "Checked December 2026";

export interface AnswerSource {
  label: string;
  href: string;
}

export interface AnswerLink {
  href: string;
  label: string;
}

interface AnswerBase {
  slug: string;
  title: string;
  h1: string;
  description: string;
  verdict: string;
  lede: string;
  notes: string[];
  sources: AnswerSource[];
  related: AnswerLink[];
}

export interface ListAnswer extends AnswerBase {
  layout: "list";
  /** Headings after the tool name. The page adds the visit link. */
  columns: string[];
  rows: { toolId: string; cells: string[] }[];
}

export interface PairAnswer extends AnswerBase {
  layout: "pair";
  leftId: string;
  rightId: string;
  rows: { label: string; left: string; right: string }[];
}

export type Answer = ListAnswer | PairAnswer;

const hostTitle = (title: string) => `${title} | PrivateAsync (${siteHost})`;

export const answers: Answer[] = [
  {
    slug: "best-free-privacy-focused-slack-alternatives",
    layout: "list",
    title: hostTitle("Best free privacy-focused Slack alternatives"),
    h1: "Best free privacy-focused Slack alternatives",
    description:
      "A short verdict and a comparison of free team-chat offers whose own pages were read on 19 December 2026. Element, Wire, and Zulip. Not a ranking. Slack is not described.",
    verdict:
      "If the free edition has to be one whose own page says the platform is end-to-end encrypted by default, use Element Community: it is free of charge and self-hosted, for 1–100 users, and the same page says the community homeserver is not for production. If you want end-to-end encryption on a free plan for up to five people, use Wire for Free: the pricing page says end-to-end encryption is on every plan, and the FAQ says that plan cannot start a conference call with more than two participants. If you want a free self-hosted team chat organized by topics, and you can accept that the plans page does not claim end-to-end encryption for messages, use Zulip’s self-hosted Free plan. Zulip Cloud Free is the managed option, with 10,000 messages of search history and 5 GB of file storage. This is not a paid ranking.",
    lede:
      "“Best” here means the page states a free offer and what it says about encryption, in words you can check. Slack is not in this directory, so this page does not describe Slack. The three rows are only what those pricing pages said on 19 December 2026. The full alphabetical chat tables on this site are linked below and keep their own verified dates.",
    columns: ["Free offer on the page", "End-to-end encryption, as that page states", "Limit stated on that page"],
    rows: [
      {
        toolId: "element",
        cells: [
          "Community is self-hosted. The page says it is the official FOSS distribution, open source under AGPL, and free of charge for the frontend and backend. It includes Element Call.",
          "The page says the entire platform is end-to-end encrypted by default, and that configuration can enable non-encrypted rooms. It also says only people in the conversation can decrypt messages and data, including voice and video.",
          "Community is for non-professional deployments and evaluations, listed as 1–100 users. The community edition homeserver is described as not for use in production environments. Enterprise is “priced per seat/month,” and the page does not show a number.",
        ],
      },
      {
        toolId: "wire",
        cells: [
          "Wire for Free is for small teams of up to 5 people. The page lists encrypted messaging, calls, and file sharing, on all platforms, on up to 8 devices.",
          "The page says end-to-end encryption is on every plan. A security row is labeled “Multi-device end-to-end encryption.”",
          "The FAQ says Wire for Free cannot start a conference call with more than 2 participants, and cannot have more than 5 team members. Wire for SMB is €7.45 per person per month billed annually, or €8.94 per person per month billed monthly, for up to 100 people. The copyright line names Wire Swiss GmbH.",
        ],
      },
      {
        toolId: "zulip",
        cells: [
          "Zulip Cloud has a Free plan: 10,000 messages of search history, file storage up to 5 GB total, and what the page calls a complete team chat solution. Self-hosted Free is “100% open-source software” and “a complete team chat solution, with all Zulip features included.”",
          "The plans page does not claim end-to-end encryption for messages. In the feature table, mobile push notifications are the row labeled end-to-end encrypted. Other security rows on that page name TLS and encryption at rest.",
          "Self-hosted Free limits mobile notifications to 10 users, except eligible communities, which the page says are unlimited. Cloud Standard is $6.67 per user per month billed annually, or $8 billed monthly. The copyright line names Kandra Labs, Inc. (“Zulip”).",
        ],
      },
    ],
    notes: [
      "Checked December 2026. The pricing pages linked below were opened on 19 December 2026. A feature that was not on the page that day is not in the table.",
      "Mattermost’s pricing page was opened the same day. It lists Professional, Enterprise, and Enterprise Advanced, and it does not list a free plan, so Mattermost is not in this free table. Element and Mattermost are compared on a separate page.",
      "Rocket.Chat’s enterprise pricing page was opened the same day. It names a Community edition and a self-managed Starter plan limited to 50 users, and it does not state a price of zero, so Rocket.Chat is not in this table.",
      "None of these three visit links is an affiliate link. Affiliate links on this site are only the ones in the site config, and they are listed on the affiliate disclosure page.",
    ],
    sources: [
      { label: "Element pricing", href: "https://element.io/pricing" },
      { label: "Wire pricing", href: "https://wire.com/en/pricing" },
      { label: "Zulip plans", href: "https://zulip.com/plans/" },
      { label: "Mattermost pricing (read, not a row)", href: "https://mattermost.com/pricing/" },
      { label: "Rocket.Chat pricing (read, not a row)", href: "https://www.rocket.chat/pricing" },
    ],
    related: [
      { href: href("/element-vs-mattermost"), label: "Element vs Mattermost" },
      { href: href("/slack-alternatives-privacy"), label: "Slack alternatives, on the fields this directory records" },
      { href: href("/free-open-source-slack-alternatives"), label: "Open-source Slack alternatives in the directory" },
      { href: href("/self-hosted-slack-alternatives"), label: "Self-hosted Slack alternatives in the directory" },
      { href: href("/end-to-end-encrypted-team-chat"), label: "Team chat whose vendors claim end-to-end encryption" },
    ],
  },
  {
    slug: "alternatives-to-nordvpn",
    layout: "list",
    title: hostTitle("Alternatives to NordVPN"),
    h1: "Alternatives to NordVPN",
    description:
      "Mullvad, Proton VPN for Business, and Tailscale beside NordVPN. Verdict first, then a comparison of pages read on 19 December 2026. The NordVPN visit link is an affiliate link.",
    verdict:
      "Read Mullvad when you want one flat monthly price and a page that says there is no free plan: €5 per month, up to 5 devices. Read Tailscale when you want a free non-commercial mesh whose security page calls the connection end-to-end encrypted: the Personal plan is $0 for up to 6 users, and the FAQ says that plan is not for commercial use. Read Proton VPN for Business when you want a per-user plan with a 14-day trial rather than a free VPN. NordVPN’s pricing page is paid plans with a 30-day money-back guarantee, and it shows more than one introductory price, so this table does not pick one. These are different products. This is not a ranking. The NordVPN visit link on this page is an affiliate link.",
    lede:
      "The other rows are the VPN products already in this directory. NordVPN stays in the table so the reference product sits next to them. Every cell is from a page opened on 19 December 2026. The directory rows keep their own verified dates.",
    columns: ["What those pages say it is", "Free offer or trial", "Encryption wording on the pages read", "Price shown"],
    rows: [
      {
        toolId: "mullvad",
        cells: [
          "A VPN account at one flat monthly rate, on up to 5 devices. The footer names Mullvad VPN AB, Box 53049, 400 14 Gothenburg, Sweden.",
          "The pricing FAQ asks “Why no free plan?” and says they do not offer one.",
          "The pricing page does not claim end-to-end encryption.",
          "€5 per month, including VAT, the same rate for 1 month, 1 year, or longer. The page also prints equivalents in other currencies. This cell uses the euro figure. There is a 14-day money-back guarantee, except for cash.",
        ],
      },
      {
        toolId: "nordvpn",
        cells: [
          "The features page calls it an all-in-one app with a VPN, and it also names antivirus, Meshnet, and cloud storage. The footer says © 2026 Nord Security.",
          "The pricing and features pages describe paid plans and a 30-day money-back guarantee. They do not describe a renewing free VPN plan.",
          "On the features page, cloud storage is the line that says “protect them with end-to-end encryption.” The VPN sections on that page say “secure encryption” and “next-generation encryption,” and they do not call the VPN tunnel end-to-end.",
          "The pricing page shows more than one plan and more than one term, with different introductory monthly figures at the same time. No single figure is copied here. The features page says one account covers up to 10 devices, and names servers across 225+ locations. 30-day money-back guarantee.",
        ],
      },
      {
        toolId: "proton-vpn",
        cells: [
          "A business VPN. The pricing footer names Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Geneva, Switzerland.",
          "Each listed plan says “Try free for 14 days.” The page does not describe a renewing free tier.",
          "The FAQ says a business VPN “creates a secure, encrypted connection” and “acts as a private tunnel.” That page does not call the VPN connection end-to-end. A later answer mentions end-to-end encrypted email as part of upgrading to Workspace, which is a different product on the same page.",
          "VPN Essentials is $6.99 per user per month, minimum 2 users, billed at $167.76 for 2 users. VPN Professional is shown as $9.99 per user per month and, separately, billed at $719.64 for 2 users. Those two Professional figures do not match one 12-month multiplication, so this table does not treat Professional as a single price.",
        ],
      },
      {
        toolId: "tailscale",
        cells: [
          "The pricing page is for connecting devices, servers, or software. Personal is described for individuals. The security page says Tailscale is built on WireGuard. The security page copyright names Tailscale Inc.",
          "Personal is $0 and “free indefinitely,” for up to 6 users. The FAQ says the Personal plan is free forever for non-commercial use, and that a custom domain is treated as business use and enrolled in a trial instead.",
          "The security page says: “Tailscale is built on top of WireGuard®, a modern VPN that provides end-to-end encryption between devices. Tailscale cannot read your traffic.”",
          "Standard is $8 per user per month. Premium is $18 per user per month. Enterprise is custom.",
        ],
      },
    ],
    notes: [
      "Checked December 2026. The pages in the source list were opened on 19 December 2026.",
      "NordVPN’s visit link is the affiliate URL already in the site config. The other visit links are the vendors’ own sites. Alphabetical order does not change.",
      "A consumer Proton VPN page was not opened for this table. The Proton row is the business pricing page linked below.",
    ],
    sources: [
      { label: "Mullvad pricing", href: "https://mullvad.net/en/pricing" },
      { label: "NordVPN features", href: "https://nordvpn.com/features/" },
      { label: "NordVPN pricing", href: "https://nordvpn.com/pricing/" },
      { label: "Proton VPN for Business pricing", href: "https://proton.me/business/vpn/pricing" },
      { label: "Tailscale pricing", href: "https://tailscale.com/pricing" },
      { label: "Tailscale security", href: "https://tailscale.com/security" },
    ],
    related: [
      { href: href("/mullvad-vs-proton-vpn"), label: "Mullvad vs Proton VPN, from the directory rows" },
      { href: href("/categories/vpns"), label: "VPN category" },
      { href: href("/affiliate-disclosure"), label: "Affiliate disclosure" },
    ],
  },
  {
    slug: "element-vs-mattermost",
    layout: "pair",
    title: hostTitle("Element vs Mattermost"),
    h1: "Element vs Mattermost",
    description:
      "Element and Mattermost compared from their pricing pages, read on 19 December 2026. One page claims end-to-end encryption by default and a free community edition. The other lists self-hosted paid plans and does not claim end-to-end encryption.",
    verdict:
      "Read Element when you need a page that says the platform is end-to-end encrypted by default and that names a free self-hosted community edition: Community is free of charge for 1–100 users, and the same page says the community homeserver is not for production. Read Mattermost when you need self-hosted collaboration and the pricing page’s Professional, Enterprise, and Enterprise Advanced plans: that page does not list a dollar price and does not claim end-to-end encryption. This is not a ranking.",
    lede:
      "Both pages were opened on 19 December 2026. The directory still has older verified dates on these two rows. This table does not replace those rows. Slack is not in the dataset, so this page does not describe Slack.",
    leftId: "element",
    rightId: "mattermost",
    rows: [
      {
        label: "Free offer",
        left: "Community is free of charge, self-hosted, for non-professional deployments and evaluations, listed as 1–100 users. The community edition homeserver is described as not for use in production environments.",
        right:
          "The pricing page lists Professional, Enterprise, and Enterprise Advanced. It does not list a free plan. Professional is up to 250 users.",
      },
      {
        label: "End-to-end encryption",
        left: "The page says the entire platform is end-to-end encrypted by default, and that configuration can enable non-encrypted rooms. It says only people in the conversation can decrypt messages and data, including voice and video.",
        right: "The pricing page does not claim end-to-end encryption.",
      },
      {
        label: "Where it runs",
        left: "Community is self-hosted. Sovereign is described as air-gapped and “priced per deployment.”",
        right:
          "Self-hosted on your own infrastructure is included in Professional, Enterprise, and Enterprise Advanced. The FAQ says Mattermost Cloud Enterprise is a single-tenant service hosted by Mattermost, Inc., and that customers inquire about it.",
      },
      {
        label: "Price shown",
        left: "Community: free of charge. Enterprise: “priced per seat/month,” with no figure on the page.",
        right:
          "No dollar figure. The FAQ says licenses are prepaid annual subscriptions sold by seat. Each server needs its own license.",
      },
      {
        label: "Open source, as the page states",
        left: "Community is “open source under AGPL” and the “official FOSS distribution from Element.” The copyright line names Element Creations Ltd.",
        right: "Not stated on the pricing page opened for this table.",
      },
    ],
    notes: [
      "Checked December 2026. Both pricing pages were opened on 19 December 2026.",
      "The Mattermost directory row was verified on 2026-11-26 and records a free Team Edition from docs checked then. This table uses only the pricing page, which does not list that edition. This page does not change the directory row.",
      "Neither visit link is an affiliate link.",
    ],
    sources: [
      { label: "Element pricing", href: "https://element.io/pricing" },
      { label: "Mattermost pricing", href: "https://mattermost.com/pricing/" },
    ],
    related: [
      { href: href("/best-free-privacy-focused-slack-alternatives"), label: "Best free privacy-focused Slack alternatives" },
      { href: href("/mattermost-vs-rocket-chat"), label: "Mattermost vs Rocket.Chat, from the directory rows" },
      { href: href("/self-hosted-slack-alternatives"), label: "Self-hosted Slack alternatives in the directory" },
      { href: href("/slack-alternatives-privacy"), label: "Slack alternatives, on the fields this directory records" },
    ],
  },
];

const seen = new Set<string>();
for (const page of answers) {
  if (seen.has(page.slug)) throw new Error(`Duplicate answer page ${page.slug}`);
  seen.add(page.slug);
  if (!page.verdict.trim()) throw new Error(`${page.slug} needs a verdict`);
  if (!page.sources.length) throw new Error(`${page.slug} needs sources`);
  if (page.layout === "list") {
    if (page.rows.length < 3) throw new Error(`${page.slug} needs at least 3 rows`);
    for (const row of page.rows) {
      requireTool(row.toolId);
      if (row.cells.length !== page.columns.length) throw new Error(`${page.slug} row ${row.toolId} column count`);
    }
  } else {
    requireTool(page.leftId);
    requireTool(page.rightId);
    if (page.leftId === page.rightId) throw new Error(`${page.slug} compares a tool with itself`);
    if (page.rows.length < 3) throw new Error(`${page.slug} needs at least 3 rows`);
  }
}

export function answerBySlug(slug: string): Answer {
  const page = answers.find((item) => item.slug === slug);
  if (!page) throw new Error(`No answer page with slug “${slug}”.`);
  return page;
}

export function toolsOnAnswer(page: Answer) {
  if (page.layout === "list") return page.rows.map((row) => requireTool(row.toolId));
  return [requireTool(page.leftId), requireTool(page.rightId)];
}
