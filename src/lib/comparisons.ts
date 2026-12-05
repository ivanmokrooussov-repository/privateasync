import { categories } from "./categories";
import { href } from "./paths";
import type { ColumnId, Tool } from "./types";
import { byName, tools } from "./tools";

export interface Comparison {
  slug: string;
  path: string;
  title: string;
  h1: string;
  description: string;
  paragraphs: string[];
  bullets?: string[];
  toolIds?: string[];
  select?: (tool: Tool) => boolean;
  columns: ColumnId[];
  pair?: [string, string];
  showE2eeGuide?: boolean;
  related: string[];
}

const chatCategoryNames = new Set(
  ["e2ee-team-chat", "self-hosted-open-source-chat", "threaded-discussion"]
    .map((slug) => categories.find((category) => category.slug === slug)?.name)
    .filter((name): name is string => Boolean(name)),
);

const chatOnly = new Set(
  ["e2ee-team-chat", "self-hosted-open-source-chat"]
    .map((slug) => categories.find((category) => category.slug === slug)?.name)
    .filter((name): name is string => Boolean(name)),
);

const standard: ColumnId[] = [
  "name",
  "price",
  "free",
  "e2ee",
  "oss",
  "host",
  "jurisdiction",
  "verified",
];

const withCategory: ColumnId[] = [
  "name",
  "category",
  "price",
  "free",
  "e2ee",
  "oss",
  "host",
  "jurisdiction",
  "verified",
];

const withCompliance: ColumnId[] = [
  "name",
  "price",
  "free",
  "e2ee",
  "oss",
  "host",
  "jurisdiction",
  "compliance",
  "verified",
];

export const comparisons: Comparison[] = [
  {
    slug: "slack-alternatives-privacy",
    path: href("/slack-alternatives-privacy"),
    title: "Slack alternatives on privacy fields | PrivateAsync",
    h1: "Slack alternatives, compared on the fields we verified",
    description:
      "Alphabetical comparison of team chat tools on price, free tier, end-to-end encryption claims, open source, self-hosting, and jurisdiction.",
    paragraphs: [
      "This page is for someone comparing team chat when privacy is part of the decision: the price the vendor showed, whether a free tier is recorded, whether the vendor claims end-to-end encryption, whether the project is open source, whether self-hosting is offered, and which jurisdiction note we stored.",
      "The rows are every tool in the two chat categories in this directory: E2EE team chat, and self-hosted / open-source chat. Slack is not in the dataset, so this page does not describe Slack’s encryption or its admin tools. The order is alphabetical by name.",
      "Read “No claim” as “the pages we checked did not claim end-to-end encryption.” It is not a lab result, and it is not a statement that a particular person can read a message. The price cell is the vendor’s text, including where a number was not on the page. Sources are on each tool page.",
    ],
    toolIds: [
      "wire",
      "threema-work",
      "element",
      "signal",
      "aws-wickr",
      "stackfield",
      "simplex-chat",
      "mattermost",
      "rocket-chat",
      "nextcloud-talk",
      "stoat",
      "campfire",
      "infomaniak-kchat",
    ],
    columns: [
      "name",
      "category",
      "price",
      "free",
      "e2ee",
      "oss",
      "host",
      "jurisdiction",
      "compliance",
      "verified",
    ],
    related: [
      "end-to-end-encrypted-team-chat",
      "self-hosted-slack-alternatives",
      "free-open-source-slack-alternatives",
      "can-your-boss-read-your-slack-messages",
    ],
  },
  {
    slug: "end-to-end-encrypted-team-chat",
    path: href("/end-to-end-encrypted-team-chat"),
    title: "Team chat whose vendors claim end-to-end encryption | PrivateAsync",
    h1: "End-to-end encrypted team chat, as claimed by the vendor",
    description:
      "The E2EE team chat category: each vendor’s pages claimed end-to-end encryption. Price, free tier, self-hosting, and jurisdiction are shown as recorded.",
    paragraphs: [
      "These rows are the whole E2EE team chat category. On the verified date, each vendor’s pages claimed end-to-end encryption. This directory did not audit the cryptography. What is covered — texts, files, calls, which clients — is only as specific as the source linked from the tool page.",
      "A shared “yes” on encryption does not make the other columns the same. Use the free-tier and price cells for whether a free plan is recorded and what the vendor actually printed. Use the jurisdiction cell for the note we stored, including when that note names a company and says the country was not stated.",
      "Signal’s dataset description records no admin console. That is a product shape, not a ranking. Tools with no affiliate program stay in this table in alphabetical order with the others.",
    ],
    toolIds: ["wire", "threema-work", "element", "signal", "aws-wickr", "stackfield", "simplex-chat"],
    columns: withCompliance,
    related: ["slack-alternatives-privacy", "can-your-boss-read-your-slack-messages", "self-hosted-slack-alternatives"],
  },
  {
    slug: "self-hosted-slack-alternatives",
    path: href("/self-hosted-slack-alternatives"),
    title: "Self-hosted Slack alternatives | PrivateAsync",
    h1: "Self-hosted Slack alternatives in this directory",
    description:
      "Mattermost, Rocket.Chat, Nextcloud Talk, Zulip, Stoat, Campfire, and Element, with the self-host and encryption fields recorded from vendor pages.",
    paragraphs: [
      "This page lists seven tools recorded as self-hostable that people look up as Slack alternatives: Mattermost, Rocket.Chat, Nextcloud Talk, Zulip, Stoat (formerly Revolt), Campfire (ONCE), and Element. Zulip is in threaded discussion. Element is in E2EE team chat. The other five are in self-hosted / open-source chat.",
      "Self-hosting is not the same field as end-to-end encryption. The groups under the introduction are counted from these rows. “No claim” means the pages checked did not claim end-to-end encryption. “Optional” means the vendor described it as optional.",
      "A self-hosted edition is not automatically a price of zero. Several price cells record a free self-hosted option and a separate paid hosted or supported plan. The cell is the vendor’s wording.",
    ],
    toolIds: ["mattermost", "rocket-chat", "nextcloud-talk", "zulip", "stoat", "campfire", "element"],
    columns: [
      "name",
      "category",
      "price",
      "free",
      "e2ee",
      "oss",
      "host",
      "jurisdiction",
      "compliance",
      "verified",
    ],
    related: ["slack-alternatives-privacy", "free-open-source-slack-alternatives", "async-first-team-chat"],
  },
  {
    slug: "free-open-source-slack-alternatives",
    path: href("/free-open-source-slack-alternatives"),
    title: "Open-source Slack alternatives | PrivateAsync",
    h1: "Open-source Slack alternatives, with the free-tier field we recorded",
    description:
      "Open-source tools in the chat and threaded-discussion categories, with repository links on each tool page and the free-tier value recorded beside the price.",
    paragraphs: [
      "The table is every tool in E2EE team chat, self-hosted / open-source chat, and threaded discussion whose open-source field is “yes”. Video, email, and file-sharing tools are left off, including open-source ones, because this page is about Slack alternatives.",
      "Open source and a free tier are different fields. A project can be open source and still record a paid hosted plan, a user cap, or a trial instead of a free tier. The price cell is where those limits were written down. Repository links are on the tool page.",
      "Every row is open source recorded as yes, because that is the rule for this page. Other columns can still say not stated or unknown. Tools whose open-source field is not stated are on the category pages instead.",
    ],
    select: (tool) => chatCategoryNames.has(tool.category) && tool.open_source === "yes",
    columns: [
      "name",
      "category",
      "price",
      "free",
      "e2ee",
      "oss",
      "host",
      "jurisdiction",
      "compliance",
      "verified",
    ],
    related: ["slack-alternatives-privacy", "self-hosted-slack-alternatives", "async-first-team-chat"],
  },
  {
    slug: "loom-alternatives",
    path: href("/loom-alternatives"),
    title: "Loom alternatives: price and encryption claims | PrivateAsync",
    h1: "Loom alternatives in this directory",
    description:
      "Async video tools, including Loom, compared on the price shown, the free tier, open source, self-hosting, and whether the vendor claims end-to-end encryption.",
    paragraphs: [
      "The rows are the whole Async video messaging category, Loom included, so the reference product sits in the same table as the alternatives. Compared fields are the price as shown, the free tier, open source, self-hosting, jurisdiction, and whether the vendor claims end-to-end encryption.",
      "Do not treat this category as a list of end-to-end encrypted video tools. The encryption groups below are counted from the rows. “No claim” means the official pages we checked did not claim end-to-end encryption. That is not, by itself, a finding about who inside a company can open a recording.",
      "Where a price cell says a figure was not captured, that is because it was not in the page we could read. Those cells stay incomplete instead of being filled in.",
    ],
    toolIds: ["loom", "cap", "tella", "zight", "screenpal", "claap", "vidyard", "supercut"],
    columns: withCompliance,
    related: ["geekbot-alternatives", "async-first-team-chat"],
  },
  {
    slug: "geekbot-alternatives",
    path: href("/geekbot-alternatives"),
    title: "Geekbot alternatives for async standups | PrivateAsync",
    h1: "Geekbot alternatives for async standups",
    description:
      "Async standup tools, Geekbot included, with the price shown, free tier, platforms the vendor named, and whether open source or self-hosting was stated.",
    paragraphs: [
      "The rows are the whole Async standups & check-ins category, Geekbot included. The useful columns for this search are the price as shown, the free-tier field, the platforms the vendor named, and whether open source or self-hosting was stated.",
      "None of these product pages need to be described as end-to-end encrypted unless the row says so. The encryption group below is counted from the dataset. Platform cells are only what the vendor listed. “Unknown” means the pages we checked did not list platforms.",
      "A free tier can still have a user cap or a credit limit. That limit is in the price text, not in a separate score.",
    ],
    toolIds: ["geekbot", "dailybot", "standuply", "steady", "standup-alice", "asincly", "morgenruf"],
    columns: ["name", "price", "free", "e2ee", "oss", "host", "platforms", "jurisdiction", "verified"],
    related: ["async-first-team-chat", "loom-alternatives"],
  },
  {
    slug: "zoom-alternatives-end-to-end-encrypted",
    path: href("/zoom-alternatives-end-to-end-encrypted"),
    title: "Zoom alternatives and the encryption claim | PrivateAsync",
    h1: "Private video meetings, and which vendors claim end-to-end encryption",
    description:
      "Eight meeting tools from the dataset, with the end-to-end encryption field shown per vendor. Not every row is a yes. Zoom itself is not in the dataset.",
    paragraphs: [
      "People search for a private or end-to-end encrypted alternative to Zoom. This page lists Proton Meet, Jitsi Meet, Element Call, Wire, Whereby, Brave Talk, BigBlueButton, and Galène. Wire is filed under team chat and is included because its listing covers calls. The others are in Private video meetings.",
      "The page URL matches that search. The encryption column does not. Read the groups below before treating the list as “all end-to-end encrypted.” “Optional” means the vendor described end-to-end encryption as optional. “No claim” means the pages we checked did not claim it.",
      "Zoom is not in the dataset. This page does not describe Zoom’s encryption. Order is alphabetical.",
    ],
    toolIds: [
      "proton-meet",
      "jitsi-meet",
      "element-call",
      "wire",
      "whereby",
      "brave-talk",
      "bigbluebutton",
      "galene",
    ],
    columns: [
      "name",
      "category",
      "price",
      "free",
      "e2ee",
      "oss",
      "host",
      "jurisdiction",
      "compliance",
      "verified",
    ],
    related: ["end-to-end-encrypted-team-chat", "slack-alternatives-privacy"],
  },
  {
    slug: "async-first-team-chat",
    path: href("/async-first-team-chat"),
    title: "Async team chat: Twist, Zulip, and the others | PrivateAsync",
    h1: "Async-first team chat and threaded discussion",
    description:
      "Twist, Zulip, Discourse, Flarum, and Basecamp compared on price, free tier, open source, self-hosting, and encryption claims. Includes a field-by-field look at Twist and Zulip.",
    paragraphs: [
      "These five tools are the Threaded discussion & forums category. They are grouped together because the product is organized around threads or topics rather than a live channel. This page does not score which one is “more async.” It lines up the fields we verified.",
      "Twist and Zulip are the pair people compare. The two cards below are only the recorded fields, so the differences that are actually in the dataset are visible. Neither card is placed first as a recommendation. The wider table keeps Discourse, Flarum, and Basecamp in the same view.",
    ],
    toolIds: ["twist", "zulip", "discourse", "flarum", "basecamp"],
    columns: standard,
    pair: ["twist", "zulip"],
    related: ["free-open-source-slack-alternatives", "self-hosted-slack-alternatives", "geekbot-alternatives"],
  },
  {
    slug: "encrypted-email-for-business",
    path: href("/encrypted-email-for-business"),
    title: "Encrypted email for business, as stated by the vendor | PrivateAsync",
    h1: "Encrypted email for teams and small businesses",
    description:
      "Five business email tools compared on the price shown, free tier, and what the vendor says about end-to-end encryption, plus the jurisdiction note we recorded.",
    paragraphs: [
      "The rows are the Encrypted email for teams category. The page is for comparing business email on the price as shown, the free tier, and what the vendor says about end-to-end encryption, plus the jurisdiction text we recorded.",
      "The category name is broader than the encryption column. Some vendors state end-to-end encryption, some state that it is optional, and for one tool the field was not found. The groups below are counted from the rows. We did not test whether every message in a mailbox is end-to-end encrypted.",
      "Jurisdiction notes are copied from the vendor pages, including limits inside the note (for example, servers named while the headquarters country was not stated). The cell shows that full note.",
    ],
    toolIds: ["proton-mail-business", "tuta", "mailfence", "startmail", "hushmail"],
    columns: withCompliance,
    related: ["secure-file-sharing-for-teams"],
  },
  {
    slug: "secure-file-sharing-for-teams",
    path: href("/secure-file-sharing-for-teams"),
    title: "Secure file sharing for teams | PrivateAsync",
    h1: "Secure file sharing for teams, with the encryption claim on the page",
    description:
      "Seven file-sharing tools compared on price, free tier, end-to-end encryption claims, open source, self-hosting, and jurisdiction, as recorded from vendor pages.",
    paragraphs: [
      "The rows are the Secure file sharing category. Compared fields are the price as shown, the free tier, the end-to-end encryption claim, open source, self-hosting, and jurisdiction.",
      "“Vendor states end-to-end encryption” and “vendor states that it is optional” are different rows. The groups below count them. A missing price was left unknown when the page we fetched did not show one.",
      "Open source and self-hosting are separate yes / not stated values. A tool can claim end-to-end encryption without publishing a repository, and a self-hosted tool can describe encryption as optional.",
    ],
    toolIds: ["tresorit", "proton-drive", "sync-com", "filen", "internxt", "nextcloud-hub", "cryptpad"],
    columns: withCompliance,
    related: ["encrypted-email-for-business", "dropbox-alternatives", "proton-drive-vs-tresorit"],
  },
  {
    slug: "can-your-boss-read-your-slack-messages",
    path: href("/guides/can-your-boss-read-your-slack-messages"),
    title: "Can your boss read your Slack messages? | PrivateAsync",
    h1: "Can your boss read your Slack or Teams messages?",
    description:
      "This directory cannot answer for Slack or Teams, because they are not in the dataset. It does show the end-to-end encryption field for the team-chat tools that were checked.",
    paragraphs: [
      "This directory cannot say whether your boss can read Slack or Microsoft Teams messages. Slack and Teams are not in the verified dataset, so this page does not describe their encryption, their admin export, or their retention tools.",
      "What it can show is the end-to-end encryption field for the team-chat tools we did check, taken from each vendor’s own pages. People ask the question because “encrypted” is used for more than one setup. Encryption of the connection, or of data on a disk, can be true while the provider can still open messages. This dataset records an end-to-end encryption claim only when the vendor’s pages make that claim. We do not treat a different kind of encryption as a “yes,” and we do not test the cryptography.",
      "A “yes” is not a promise that every file, call, bot, or backup is covered. The source link on the tool page is the page we used. A “no claim” is not proof that an employer can read a message. It means we will not describe the product as end-to-end encrypted, because the vendor pages we checked did not say that.",
      "If the decision is whether an administrator can read a workspace, look for a vendor page about admin export, compliance archives, or key management, and use the sources on the tool. This directory does not add that as a separate tested field. The table is every tool in the two chat categories, alphabetical, with the encryption value recorded.",
    ],
    showE2eeGuide: true,
    select: (tool) => chatOnly.has(tool.category),
    columns: ["name", "category", "e2ee", "price", "free", "oss", "host", "verified"],
    related: ["end-to-end-encrypted-team-chat", "slack-alternatives-privacy"],
  },
  {
    slug: "mattermost-vs-rocket-chat",
    path: href("/mattermost-vs-rocket-chat"),
    title: "Mattermost vs Rocket.Chat | PrivateAsync",
    h1: "Mattermost and Rocket.Chat, on the fields we recorded",
    description:
      "Mattermost and Rocket.Chat side by side: price text, free tier, encryption claim, open source, self-hosting, and jurisdiction.",
    paragraphs: [
      "Both tools are in the self-hosted / open-source chat category. This page lines up the recorded fields. It does not say which one is more private.",
      "The price cells are the vendor’s wording from the verified date on each row. Where a figure was not a single per-seat number, it stays in that wording.",
    ],
    toolIds: ["mattermost", "rocket-chat"],
    columns: withCompliance,
    pair: ["mattermost", "rocket-chat"],
    related: ["self-hosted-slack-alternatives", "slack-alternatives-privacy"],
  },
  {
    slug: "dropbox-alternatives",
    path: href("/dropbox-alternatives"),
    title: "Private alternatives to Dropbox | PrivateAsync",
    h1: "Private alternatives to Dropbox, from this directory",
    description:
      "File storage and sharing tools in this directory, compared on price, free tier, encryption claims, open source, self-hosting, and jurisdiction. Dropbox is not in the dataset.",
    paragraphs: [
      "Dropbox is not in the dataset, so this page does not describe Dropbox’s encryption or where it stores files. The rows are the Secure file sharing category.",
      "“Vendor states end-to-end encryption” and “optional” are different values. The groups under the introduction count them. A self-hosted tool is not automatically end-to-end encrypted.",
    ],
    toolIds: ["tresorit", "proton-drive", "sync-com", "filen", "internxt", "nextcloud-hub", "cryptpad"],
    columns: withCompliance,
    related: ["secure-file-sharing-for-teams", "proton-drive-vs-tresorit", "google-workspace-alternatives"],
  },
  {
    slug: "proton-drive-vs-tresorit",
    path: href("/proton-drive-vs-tresorit"),
    title: "Proton Drive vs Tresorit | PrivateAsync",
    h1: "Proton Drive and Tresorit, on the fields we recorded",
    description:
      "Proton Drive and Tresorit side by side: the price shown, free tier, encryption claim, open source, self-hosting, and jurisdiction.",
    paragraphs: [
      "Both are in Secure file sharing. The cards and the table use the same rows as the rest of the directory. Neither card is placed first as a recommendation.",
    ],
    toolIds: ["proton-drive", "tresorit"],
    columns: withCompliance,
    pair: ["proton-drive", "tresorit"],
    related: ["dropbox-alternatives", "secure-file-sharing-for-teams"],
  },
  {
    slug: "proton-mail-vs-tuta",
    path: href("/proton-mail-vs-tuta"),
    title: "Proton Mail vs Tuta | PrivateAsync",
    h1: "Proton Mail and Tuta, on the fields we recorded",
    description:
      "Proton Mail for business and Tuta Mail side by side: price text, free tier, encryption claim, open source, and jurisdiction.",
    paragraphs: [
      "Both are in Encrypted email for teams. The page does not test whether every message is end-to-end encrypted. It shows the claim recorded from each vendor’s pages, with the verified date.",
    ],
    toolIds: ["proton-mail-business", "tuta"],
    columns: withCompliance,
    pair: ["proton-mail-business", "tuta"],
    related: ["encrypted-email-for-business", "google-workspace-alternatives"],
  },
  {
    slug: "google-workspace-alternatives",
    path: href("/google-workspace-alternatives"),
    title: "Private alternatives to Google Workspace | PrivateAsync",
    h1: "Private alternatives to Google Workspace, from this directory",
    description:
      "Email, files, docs, meetings, and a password manager from the verified dataset. Google Workspace is not in the dataset, and this is not one product that replaces it.",
    paragraphs: [
      "Google Workspace is not in the dataset, so this page does not describe Gmail, Drive, Docs, or Meet. The table pulls tools that cover pieces people replace: encrypted email, encrypted files, docs and wikis, private meetings, and Proton Pass.",
      "A tool in the table is not a full Workspace replacement. The category column says which piece it is. Order is alphabetical, not a suggested bundle. For a bundle with a cost, use the stack builder, which only adds numbers that are stored as prices.",
    ],
    toolIds: [
      "proton-mail-business",
      "tuta",
      "startmail",
      "mailfence",
      "proton-drive",
      "tresorit",
      "nextcloud-hub",
      "cryptpad",
      "affine",
      "appflowy",
      "outline",
      "bookstack",
      "wiki-js",
      "proton-meet",
      "jitsi-meet",
      "proton-pass",
    ],
    columns: withCategory,
    related: ["encrypted-email-for-business", "dropbox-alternatives", "notion-alternatives", "proton-mail-vs-tuta"],
  },
  {
    slug: "lastpass-alternatives",
    path: href("/lastpass-alternatives"),
    title: "Private alternatives to LastPass | PrivateAsync",
    h1: "Private alternatives to LastPass, from this directory",
    description:
      "Password managers in this directory, with the price shown, free tier, encryption wording, open source, and jurisdiction. LastPass is not in the dataset.",
    paragraphs: [
      "LastPass is not in the dataset, so this page does not describe LastPass. The rows are the Password managers category.",
      "“No claim” under end-to-end encryption means the pages we checked did not use that phrase. KeePassXC and Psono still describe encryption; the note is on each tool page. A free tier can stop at a user cap. That cap is in the price text.",
    ],
    toolIds: ["bitwarden", "1password", "proton-pass", "keepassxc", "psono"],
    columns: withCompliance,
    related: ["bitwarden-vs-1password", "proton-pass-vs-bitwarden"],
  },
  {
    slug: "bitwarden-vs-1password",
    path: href("/bitwarden-vs-1password"),
    title: "Bitwarden vs 1Password | PrivateAsync",
    h1: "Bitwarden and 1Password, on the fields we recorded",
    description:
      "Bitwarden Teams at $4 per user per month and 1Password Business at $8.99 per user per month, plus encryption, open source, self-hosting, and jurisdiction, each dated.",
    paragraphs: [
      "Both vendors state end-to-end encryption on the pages linked from the tool rows. Bitwarden is recorded as open source and as self-hostable on the Enterprise plan. 1Password’s pages checked do not state open source or self-hosting.",
      "The per-seat figures in the stack builder are Teams at USD 4 for Bitwarden and Business at USD 8.99 for 1Password. 1Password’s Teams Starter Pack is a flat price and is not that USD 8.99 figure. Neither card is a recommendation.",
    ],
    toolIds: ["bitwarden", "1password"],
    columns: withCompliance,
    pair: ["bitwarden", "1password"],
    related: ["lastpass-alternatives", "proton-pass-vs-bitwarden"],
  },
  {
    slug: "proton-pass-vs-bitwarden",
    path: href("/proton-pass-vs-bitwarden"),
    title: "Proton Pass vs Bitwarden | PrivateAsync",
    h1: "Proton Pass and Bitwarden, on the fields we recorded",
    description:
      "Proton Pass and Bitwarden side by side: business prices, free tiers, encryption claims, and the jurisdiction note.",
    paragraphs: [
      "Proton Pass Essentials is recorded at $1.99 per user per month, with Pass Basic free for 3 to 10 users. Bitwarden Teams is recorded at $4.00 per user per month, with a free personal account. The stack builder applies those rules, including the free range, instead of inventing a blended price.",
      "Proton’s company address on the pricing page is Geneva. Bitwarden’s about page says Santa Barbara, California. Data residency is a separate note on each tool page.",
    ],
    toolIds: ["proton-pass", "bitwarden"],
    columns: withCompliance,
    pair: ["proton-pass", "bitwarden"],
    related: ["bitwarden-vs-1password", "lastpass-alternatives"],
  },
  {
    slug: "mullvad-vs-proton-vpn",
    path: href("/mullvad-vs-proton-vpn"),
    title: "Mullvad vs Proton VPN | PrivateAsync",
    h1: "Mullvad VPN and Proton VPN, on the fields we recorded",
    description:
      "Mullvad’s flat €5 account and Proton VPN Essentials at $6.99 per user per month, with the encryption wording and jurisdiction each vendor stated.",
    paragraphs: [
      "These are different price shapes. Mullvad is €5 per month for one account, up to 5 devices, not a per-seat team plan. Proton VPN Essentials is $6.99 per user per month with a minimum of 2 users. The stack builder does not convert euros to dollars.",
      "Neither row is recorded as end-to-end encryption. Tailscale, in the same category, is recorded as “yes” because its security page uses that phrase. It is not in this pair.",
    ],
    toolIds: ["mullvad", "proton-vpn"],
    columns: standard,
    pair: ["mullvad", "proton-vpn"],
    related: ["proton-pass-vs-bitwarden"],
  },
  {
    slug: "openproject-vs-vikunja",
    path: href("/openproject-vs-vikunja"),
    title: "OpenProject vs Vikunja | PrivateAsync",
    h1: "OpenProject and Vikunja, on the fields we recorded",
    description:
      "Two open-source project tools. OpenProject’s paid cloud price is a calculator. Vikunja Cloud Organization is €5 per user.",
    paragraphs: [
      "Both are recorded as open source and self-hostable, and both have a free self-hosted or community edition. OpenProject’s pricing page offers EU or US hosting on the paid calculator. Vikunja’s site says the hosted service is in the EU.",
      "No per-seat number is stored for OpenProject’s cloud, because the page did not print one without a user count. Vikunja’s estimate uses the printed €5 per user, not the yearly €50 figure divided by 12.",
    ],
    toolIds: ["openproject", "vikunja"],
    columns: standard,
    pair: ["openproject", "vikunja"],
    related: ["notion-alternatives"],
  },
  {
    slug: "notion-alternatives",
    path: href("/notion-alternatives"),
    title: "Private alternatives to Notion | PrivateAsync",
    h1: "Private alternatives to Notion, from this directory",
    description:
      "Docs and wiki tools in this directory, plus CryptPad, compared on price, free tier, open source, self-hosting, and jurisdiction. Notion is not in the dataset.",
    paragraphs: [
      "Notion is not in the dataset, so this page does not describe Notion. The rows are the Docs & wikis category, plus CryptPad from Secure file sharing because its row is an encrypted docs workspace.",
      "Open source is not “yes” for every row. Outline’s pricing page links a GitHub repository and does not state that the product is open source, so the column stays “not stated.” AFFiNE’s pricing page calls the editor MIT open source and the backend source-available.",
    ],
    toolIds: ["affine", "appflowy", "outline", "bookstack", "wiki-js", "cryptpad"],
    columns: withCategory,
    related: ["affine-vs-appflowy", "outline-vs-bookstack", "google-workspace-alternatives"],
  },
  {
    slug: "affine-vs-appflowy",
    path: href("/affine-vs-appflowy"),
    title: "AFFiNE vs AppFlowy | PrivateAsync",
    h1: "AFFiNE and AppFlowy, on the fields we recorded",
    description:
      "AFFiNE Team at $10 per seat per month and AppFlowy Pro at $12 per member per month billed annually, with the license wording each site used.",
    paragraphs: [
      "Both have a free personal or self-hosted path and a paid per-seat cloud price. The estimates use AFFiNE’s printed Team price of $10 and AppFlowy’s printed annual Pro price of $12. AFFiNE’s Pro plan is shown as two different monthly numbers on the same page, so it is not used.",
      "AppFlowy’s pricing page schema.org block says foundingLocation Singapore. AFFiNE’s pricing page does not name a country.",
    ],
    toolIds: ["affine", "appflowy"],
    columns: standard,
    pair: ["affine", "appflowy"],
    related: ["notion-alternatives", "outline-vs-bookstack"],
  },
  {
    slug: "outline-vs-bookstack",
    path: href("/outline-vs-bookstack"),
    title: "Outline vs BookStack | PrivateAsync",
    h1: "Outline and BookStack, on the fields we recorded",
    description:
      "Outline’s cloud seats and BookStack’s free self-hosted wiki, with open source and jurisdiction as recorded.",
    paragraphs: [
      "BookStack is free to install, MIT-licensed, and self-hosted. Outline’s cloud Standard plan is $3 per user per month billed monthly, or $30 per user yearly, and the on-premises Community Edition is $0 with limited features. Outline is not recorded as open source, because the pricing page did not say that.",
    ],
    toolIds: ["outline", "bookstack"],
    columns: standard,
    pair: ["outline", "bookstack"],
    related: ["notion-alternatives", "affine-vs-appflowy"],
  },
  {
    slug: "private-meeting-notes",
    path: href("/private-meeting-notes"),
    title: "Private meeting notes and recording | PrivateAsync",
    h1: "Meeting notes tools whose pages say the recording stays with you",
    description:
      "Meetily, Meet2Notes, and Backchannel: local or self-hosted meeting notes, with the price and license each project stated.",
    paragraphs: [
      "This is the Meeting notes & recording category. Each homepage says recordings are local or that you host the app. This site did not test that claim.",
      "Meetily Pro is recorded at $10 per user per month billed annually. A $4.50 promotional banner on that page said it ended on 4 December, which is before the check date, so it is not the estimate. Meet2Notes and Backchannel show no seat price.",
    ],
    toolIds: ["meetily", "meet2notes", "backchannel"],
    columns: standard,
    related: ["loom-alternatives"],
  },
  {
    slug: "calendly-alternatives",
    path: href("/calendly-alternatives"),
    title: "Private alternatives to Calendly | PrivateAsync",
    h1: "Private alternatives to Calendly, from this directory",
    description:
      "Scheduling tools in this directory: Cal.com, Cal.diy, Easy!Appointments, and Rallly. Calendly is not in the dataset.",
    paragraphs: [
      "Calendly is not in the dataset, so this page does not describe it. Cal.com’s blog of 14 April 2026 says the hosted product moved to closed source. Cal.diy is the MIT-licensed edition, and Cal.com’s own docs say it is for personal, non-production use.",
      "Prices are different shapes. Cal.com Teams is $12 per user per month billed yearly, after a free plan for one user. Rallly Pro is $6 per seat per month billed yearly, with a free Hobby plan. Easy!Appointments is free to self-host, or €20 per month for the hosted plan, not per seat.",
    ],
    toolIds: ["cal-com", "cal-diy", "easyappointments", "rallly"],
    columns: standard,
    related: ["cal-com-vs-rallly"],
  },
  {
    slug: "cal-com-vs-rallly",
    path: href("/cal-com-vs-rallly"),
    title: "Cal.com vs Rallly | PrivateAsync",
    h1: "Cal.com and Rallly, on the fields we recorded",
    description:
      "Cal.com Teams at $12 per user per month and Rallly Pro at $6 per seat per month, both billed yearly, plus the free plan and the open-source field.",
    paragraphs: [
      "They are different products. Cal.com is booking links. Rallly is a meeting poll. Both record a free plan and a paid per-seat price. Rallly is recorded as open source and self-hostable. Cal.com is recorded as closed source, from the company’s April 2026 post. Cal.diy is a separate row.",
      "Cal.com’s Organizations plan states US and EU hosting. That sentence is not on the free or Teams plan in the pricing table. Rallly’s pages checked do not name a data region.",
    ],
    toolIds: ["cal-com", "rallly"],
    columns: standard,
    pair: ["cal-com", "rallly"],
    related: ["calendly-alternatives"],
  },
  {
    slug: "docusign-alternatives",
    path: href("/docusign-alternatives"),
    title: "Private alternatives to DocuSign | PrivateAsync",
    h1: "Private alternatives to DocuSign, from this directory",
    description:
      "E-signature tools in this directory, with price, free tier, open source, self-hosting, and where the vendor said data is hosted. DocuSign is not in the dataset.",
    paragraphs: [
      "DocuSign is not in the dataset, so this page does not describe it. The rows are the E-signature category.",
      "Open source and a Swiss or European hosting note are separate facts. Skribble’s homepage says data is hosted in Switzerland and does not say the product is open source. Documenso’s Community Edition is AGPL and self-hosted. Youtrust, formerly Yousign, says it is headquartered in France and hosts data in Europe.",
    ],
    toolIds: ["documenso", "docuseal", "opensign", "skribble", "youtrust"],
    columns: withCompliance,
    related: ["documenso-vs-docuseal"],
  },
  {
    slug: "documenso-vs-docuseal",
    path: href("/documenso-vs-docuseal"),
    title: "Documenso vs DocuSeal | PrivateAsync",
    h1: "Documenso and DocuSeal, on the fields we recorded",
    description:
      "Two open-source signing tools. Documenso Teams is $40 per month for five users. DocuSeal Pro is $20 per user per month.",
    paragraphs: [
      "Both record a free cloud tier and a self-hosted edition, and both are recorded as open source. DocuSeal’s footer address is Chicago, and the site names a GDPR EU cloud. Documenso’s pricing footer names Documenso, Inc. and does not name a country or a cloud region.",
      "The estimates use those two price shapes as printed. They are not converted into one per-seat number that the page did not show.",
    ],
    toolIds: ["documenso", "docuseal"],
    columns: standard,
    pair: ["documenso", "docuseal"],
    related: ["docusign-alternatives"],
  },
];

export function comparisonBySlug(slug: string): Comparison {
  const page = comparisons.find((item) => item.slug === slug);
  if (!page) throw new Error(`No comparison page with slug “${slug}”.`);
  return page;
}

export function toolsForComparison(page: Comparison): Tool[] {
  if (page.toolIds && page.select) {
    throw new Error(`Comparison “${page.slug}” should set tool ids or a rule, not both.`);
  }
  let list: Tool[];
  if (page.toolIds) {
    const seen = new Set<string>();
    list = page.toolIds.map((id) => {
      if (seen.has(id)) throw new Error(`Comparison “${page.slug}” lists “${id}” twice.`);
      seen.add(id);
      const tool = tools.find((item) => item.id === id);
      if (!tool) {
        throw new Error(
          `src/lib/comparisons.ts: “${page.h1}” lists “${id}”, which is not a tool id in tools.json.`,
        );
      }
      return tool;
    });
  } else if (page.select) {
    list = tools.filter(page.select);
    if (list.length === 0) throw new Error(`Comparison “${page.slug}” matched no tools.`);
  } else {
    throw new Error(`Comparison “${page.slug}” has no tools.`);
  }
  return list.slice().sort(byName);
}

export function comparisonsForTool(tool: Tool): Comparison[] {
  return comparisons.filter((page) => {
    if (page.toolIds) return page.toolIds.includes(tool.id);
    return page.select?.(tool) ?? false;
  });
}

export const rootComparisons = comparisons.filter((page) => !page.path.startsWith("/guides/"));
