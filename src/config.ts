/**
 * Site settings the owner edits. Tool facts live in src/data/tools.json, not here.
 *
 * Affiliate links: add a tracking URL under affiliateLinks, keyed by the tool id.
 * Leave a tool out of this map to keep linking to its official site.
 * Do not put tracking URLs in tools.json. The affiliate_url field there is only
 * the vendor's public program page, when one was found.
 */

export const siteName = "PrivateAsync";

/** Keep this in sync with `site` in astro.config.mjs. No trailing slash. */
export const siteUrl = "https://async.helmhubtools.com";

export const contactUrl = "https://mokrooussov.gumroad.com";

/** Owner’s X profile. Used in the footer and as twitter:site / twitter:creator. */
export const ownerXUrl = "https://x.com/Mokroousso49370";
export const ownerXHandle = "@Mokroousso49370";

/** Front door for this family of sites. Linked from the brand block. */
export const helmHubUrl = "https://helmhubtools.com/";

/**
 * Other sites from the same publisher. One line each, checked against the live page.
 * HelmHub, DataHelm, and StatusHelm were added on 19 December 2026 from those homepages.
 */
export const familySites = [
  {
    name: "HelmHub",
    href: helmHubUrl,
    description: "Free tools, directories, and guides, all in one place.",
  },
  {
    name: "UtilityHelm",
    href: "https://utility.helmhubtools.com/",
    description: "Free browser tools, including a password generator, a breach check, and an email authentication checker.",
  },
  {
    name: "DataHelm",
    href: "https://data.helmhubtools.com/",
    description: "Free browser tools for data, plus plain-language guides to scraping and pipelines.",
  },
  {
    name: "StatusHelm",
    href: "https://status.helmhubtools.com/",
    description: "Free website checks, and a plain-language directory of monitoring and hosting.",
  },
  {
    name: "IndexHelm",
    href: "https://index.helmhubtools.com/",
    description: "AI software discovery for open-source models, search, and tools you can run yourself.",
  },
  {
    name: "AI Model & Tool Review Hub",
    href: "https://ai.helmhubtools.com/",
    description: "Practical AI model comparisons and API cost math for freelancers and small teams.",
  },
  {
    name: "RecordHelm",
    href: "https://record.helmhubtools.com/",
    description: "Email and DNS tools, checked against vendor pages.",
  },
  {
    name: "Hollyberry Letters",
    href: "https://hollyberryletters.com/",
    description: "Personalized letters from Santa.",
  },
] as const;

/**
 * Paid full dataset on Gumroad. Leave this as an empty string to hide the button.
 * Example: "https://mokrooussov.gumroad.com/l/privateasync"
 */
export const GUMROAD_DATASET_URL = "";

/**
 * Tracking URLs this site is paid for. Key is the tool id from tools.json.
 * Example:
 *   cap: "https://example.com/your-affiliate-link",
 */
export const affiliateLinks: Record<string, string | null> = {
  geekbot: "https://geekbot.com/?via=4087a9",
  startmail: "https://www.startmail.com/partner/?ref=owmxmtz",
  "infomaniak-kchat": "https://www.infomaniak.com/en/ksuite?utm_term=6b0b221c8db88",
  nordvpn: "https://go.nordvpn.net/aff_c?offer_id=15&aff_id=162936&url_id=902",
  // Slots for tools added in the 2026-12-05 expansion. Empty means no affiliate button.
  bitwarden: null,
  "1password": null,
  "proton-pass": null,
  keepassxc: null,
  psono: null,
  mullvad: null,
  "proton-vpn": null,
  tailscale: null,
  openproject: null,
  vikunja: null,
  plane: null,
  taiga: null,
  affine: null,
  appflowy: null,
  outline: null,
  bookstack: null,
  "wiki-js": null,
  meetily: null,
  meet2notes: null,
  backchannel: null,
  "cal-com": null,
  "cal-diy": null,
  easyappointments: null,
  rallly: null,
  documenso: null,
  docuseal: null,
  opensign: null,
  skribble: null,
  youtrust: null,
};

/** Shown next to affiliate links. The footer points to the full disclosure page. */
export const affiliateDisclosure =
  "Some links are affiliate links: if you sign up, PrivateAsync may earn a commission at no extra cost to you.";

/**
 * Tool ids included in the free CSV sample (about 10 rows).
 * The sample is rebuilt by `npm run build`.
 */
export const SAMPLE_TOOL_IDS = [
  "signal",
  "wire",
  "mattermost",
  "zulip",
  "cap",
  "loom",
  "geekbot",
  "jitsi-meet",
  "proton-mail-business",
  "sync-com",
];
